<script setup>
import { getCurrentInstance, onBeforeMount, ref } from "vue";
import {
  generateCollectionsPDF,
  generateGraphPDF,
  generateValuePDF,
} from "@/modules/download/downloadPdf.js";
import { countRow, scoreGlobal, shared, values } from "@/variables/store.js";
import { initReport } from "@/modules/InitialReport.js";
import { downloadReport, downloadReportPPT } from "@/services/reportService";
import { getAllByAnalysis } from "@/services/collectionService";
import { useAuthStore } from "@/stores/authStore";
import { useDataStore } from "@/stores/useDataStore";
import { generateChartsCategory, generateChartsCluster} from "@/modules/Charts";
import { useUnavailable } from "@/stores/unableFunctionStore";

const emit = defineEmits(["close"]);

const dataStore = useDataStore();
const authStore = useAuthStore();
const unavailableStore =useUnavailable();
const isLoading = ref(false);
const dialog = ref(true);
const instance = getCurrentInstance();
const typeDownload = {
  Parameters: ["excel"],
  Graph: ["ppt"],
  // "List Collections": ["pdf", , ""],
};

onBeforeMount(async () => {
  // if (dataStore.selectedAnalysis) {
  //   initReport(instance.type.__name, dataStore.selectedAnalysis);

});

const closeDialog = () => {
  dialog.value = false;
  emit("close");
};

const downloadFilePdf = (typeValue) => {
  isLoading.value = true;

  if (typeValue === "Parameters") {
    unavailableStore.setTitle('Data Collection to PDF')
    unavailableStore.setActive(true);
    // generateValuePDF(values.value);
  } else if (typeValue === "Graph") {
    unavailableStore.setTitle('Data Collection to PDF')
    unavailableStore.setActive(true);
    // generateGraphPDF(scoreGlobal.value, countRow.value);
  } else {
    unavailableStore.setTitle('Data Collection to PDF')
    unavailableStore.setActive(true);
    // generateCollectionsPDF();
  }
  isLoading.value = false;
  closeDialog();
};

const downloadFileExcel = async () => {
  if (!dataStore.selectedAnalysis || !authStore.user.uid) return;
  let owner = authStore.user.uid;
  if (shared && shared.value) {
    owner = shared.value.owner;
  }
  try {
    isLoading.value = true;
    const collections = await getAllByAnalysis(
      dataStore.selectedAnalysis,
      owner
    );
    if (!collections.length) return;
    await downloadReport(collections);
  } catch (error) {
    console.error("Error al descargar el archivo:", error);
  } finally {
    isLoading.value = false;
    closeDialog();
  }
};

const downloadFilePpt = async () => {
  try {
    const [imagesCategory, imagesCluster] = await Promise.all([
      generateChartsCategory(),
      generateChartsCluster(),
    ]);

    const allImages = [...imagesCategory, ...imagesCluster];

    await downloadReportPPT(allImages);
  } catch (error) {
    console.error("Error al descargar el archivo:", error);
  } finally {
    closeDialog();
  }
};

</script>

<template>
  <v-dialog v-model="dialog" max-width="700px">
    <v-card>
      <v-card-title><h3 id="title_dialog_download">Download</h3></v-card-title>
      <v-card-text>
        <v-row class="title_content_dialog"><h4 id="title_div">What format do you want to download?</h4></v-row>
        <v-container>
          <v-row v-for="([name, typeDownload], index) in Object.entries(
            typeDownload
          )" :key="index" align="start" no-gutters
          >
          <v-col class="name_type_download ma-2 pa-2">{{ name }}</v-col>
            <v-col v-for="type in typeDownload" :key="type" class="ma-2 pa-2">
              <v-btn v-if="type == 'pdf'" class="btn_pdf" @click="downloadFilePdf(name)" >Pdf</v-btn>
              <v-btn v-if="type == 'excel'" class="btn_excel" @click="downloadFileExcel(name)" >Excel</v-btn>
              <v-btn v-if="type == 'ppt'" class="btn_ppt" @click="downloadFilePpt(name)" >PPT</v-btn>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions class="actions">
        <v-btn v-if="isLoading" class="btn_pdf" :disabled="isLoading">
          <v-progress-circular indeterminate color="white" size="20" />
        </v-btn>
        <v-btn class="btn_close_dialog" color="grey" @click="closeDialog" icon="$clear" variant="plain"></v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
#title_dialog_download {
  font-weight: 600;
}
.title_content_dialog {
  display: flex;
  justify-content: center;
}
#title_div {
  width: fit-content;
  font-weight: 500;
}
.name_type_download {
  width: fit-content;
}
.actions {
  display: contents;
  /*justify-content: center !important;*/
}
.btn_excel,
.btn_pdf,
.btn_csv,
.btn_ppt {
  background-color: var(--color-orange);
  color: white !important;
  text-transform: initial;
}
.btn_excel {
  background-color: #05525c !important;
}
.btn_csv {
  background-color: #ba4b30 !important;
}
.btn_ppt {
  background-color: #023139 !important;
}
</style>
