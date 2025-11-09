<script setup>
import { ref, watch, computed } from "vue";
import { useRoute } from "vue-router";
import { create } from "@/services/collectionService";
import { clusters, ListQuestions } from "@/variables/clusters";
import { useCollectionEvent } from "@/composables/useCollectionEvent";
import { useAuthStore } from "@/stores/authStore";
import { shared } from "@/variables/store";
import FileUploader from "./FileUploader.vue";
import { processFile } from "@/services/collectionService";
import { useToast } from "vue-toastification";
import { useDataStore } from "@/stores/useDataStore";
import { useSaveValuesStore } from "@/stores/SaveValuesStore";
import { useValuesStore } from "@/stores/ValuesStore";
import AlertInfo from "../utils/AlertInfo.vue";

const message_trunc = `<strong class="underline_general">If there are decimal values in the data, they will be truncated, except for the automatic, Reusable, and Spatial values.</strong> (n
 Only values within <strong  class="underline_general">the range of 0 to 3</strong> are allowed. (n
If no value is provided, it will be considered as 0.`;

const props = defineProps({
  showModal: Boolean,
});

const emit = defineEmits(["hide-modal"]);

const cantidad = ref(1);
const toast = useToast();
const route = useRoute();
const textos = ref([]);
const nameFile = ref("");
const isLoading = ref(false);
const authStore = useAuthStore();
const dataStore = useDataStore();
const tab = ref(1);
const initialFile = ref(null);
const fileUploaderRef = ref(null);

const { emitCollectionCreated } = useCollectionEvent();
const saveValuesStore = useSaveValuesStore();
const valuesStore = useValuesStore();
const items = ref([""]);

const saveCollectionName = async () => {
  if (textos.value.length > 0 && textos.value[0]) {
    const name = textos.value[0];
    isLoading.value = true;
    const userId = authStore.isLoggedIn ? authStore.user.uid : null;
    // let data = {};
    valuesStore.initializeCollection([name]);
    saveValuesStore.initializeCollection(name);
    let data=saveValuesStore.getCollection(name)
    data.isDefault = false;
    data.owner =
      shared.value && shared.value.owner ? shared.value.owner : userId;
    if (
      dataStore.selectedHeaderAnalysis &&
      dataStore.selectedHeaderAnalysis.value &&
      dataStore.selectedHeaderAnalysis.value.name
    ) {
      data.analysisIds = [];
    } else {
      data.analysisIds = dataStore.selectedHeaderAnalysis?.value
        ? [dataStore.selectedHeaderAnalysis.value]
        : [];
    }
    data.name = name;

    if (userId) {
      try {
        const newCollection = await create(data);
        textos.value = [];
        emitCollectionCreated(newCollection);
        // emit("collectionCreated", newCollection);
        emit("hide-modal");
      } catch (error) {
        console.error("Error creating collection:", error);
      }
    }
    isLoading.value = false;
  }
};

const updateInputs = () => {
  const itemsCount = items.value.length;
  const newItemsCount = cantidad.value;

  if (newItemsCount > itemsCount) {
    // Agregar nuevos elementos al array items
    for (let i = itemsCount; i < newItemsCount; i++) {
      items.value.push("");
    }
  } else if (newItemsCount < itemsCount) {
    // Eliminar elementos del array items
    items.value.splice(newItemsCount);
  }
};

const navigateToNewPage = () => {
  saveCollectionName();
};

const uploadCollection = async () => {
  isLoading.value = true;
  try {
    const userId = getUserId();
    if (!initialFile.value || !userId) {
      return;
    }
    const collection = await prepareCollectionData(userId);
    const newCollection = await create(collection);
    if (newCollection.exists) {
      toast.error("The collection already exists");
    } else {
      emitCollectionCreated(newCollection);
    }
    closeModal();
  } catch (error) {
    console.error("Error uploading collection:", error);
  } finally {
    resetUploadState();
  }
};

const getUserId = () => {
  return authStore.isLoggedIn ? authStore.user.uid : null;
};

const prepareCollectionData = async (userId) => {
  const formData = new FormData();
  formData.append("file", initialFile.value);
  const response = await processFile(formData);
  const collection = response.data;
  collection.name = nameFile.value;
  collection.isDefault = false;
  collection.owner =
    shared.value && shared.value.owner ? shared.value.owner : userId;
  if (
    !dataStore.selectedHeaderAnalysis?.value &&
    !dataStore.selectedHeaderAnalysis?.value?.name
  ) {
    collection.analysisIds = [];
  } else {
    collection.analysisIds = [dataStore.selectedHeaderAnalysis?.value];
  }
  return collection;
};

const resetUploadState = () => {
  isLoading.value = false;
  initialFile.value = null;
  nameFile.value = "";
  fileUploaderRef.value?.removeFile();
};

const handleFileSelect = (file) => {
  initialFile.value = file;
  if (file?.name) {
    nameFile.value = file.name.split(".")[0];
  } else {
    nameFile.value = "";
  }
};

const closeModal = () => {
  resetUploadState();
  emit("hide-modal");
};
const showAlert = ref(true);
watch(tab, ()=>{
  showAlert.value=tab.value==2;
})
const handleCloseAlert = () => {
  showAlert.value = false;
};
watch(
  () => props.showModal,
  (newValue) => {
    if (!newValue) {
      cantidad.value = 1;
    }
  }
);
</script>

<template>
  <div class="modal modal_2" v-show="showModal">
    <div class="modal-content modal_content_2">
      <v-btn @click="$emit('hide-modal')" class="close" density="comfortable" icon="$close" variant="plain"></v-btn>
      <div class="content_alert">
        <v-tabs v-model="tab" align-tabs="center" color="#D76B42" :disabled="isLoading">
          <v-tab :value="1">New collection</v-tab>
          <v-tab :value="2">Upload collection</v-tab>
        </v-tabs>
        <div v-if="tab === 1" class="tab_content">
          <h2 id="title_alert_welcome">Name your collection</h2>
          <label for="cantidad"></label>
          <div v-for="index in cantidad" :key="index">
            <v-text-field v-model="textos[index - 1]" :label="'Name collection'" :disabled="isLoading" @keyup.enter="navigateToNewPage"></v-text-field>
          </div>
          <v-btn @click="navigateToNewPage" @keyup.enter="navigateToNewPage" id="btn_alert_start" class="text-none btn btn_padding btn_weight btn_start" base-color="#D76B42" append-icon="mdi-arrow-right" :disabled="isLoading">
            <template v-if="isLoading">
              <v-progress-circular indeterminate color="white" size="20" />
            </template>
            <template v-else> Start </template>
          </v-btn>
        </div>
        <div v-if="tab === 2" class="tab_content">
          <AlertInfo  :showAlert="showAlert" @close="handleCloseAlert" :title="'Note: Import data Excel '" :message="message_trunc" :type="'Warning'"></AlertInfo>
          <h2 id="title_alert_upload">Upload your collection</h2>
          <v-text-field
            v-if="initialFile"
            v-model="nameFile"
            :disabled="isLoading"
          ></v-text-field>
          <FileUploader
            ref="fileUploaderRef"
            :onFileSelect="handleFileSelect"
            :initialFile="initialFile"
            :maxFileSize="5"
            :disabled="isLoading"
          />
          <div class="btn_container">
            <v-btn @click="uploadCollection" id="btn_alert_upload" class="text-none btn btn_padding btn_weight btn_start" base-color="#D76B42" append-icon="mdi-arrow-right" :disabled="isLoading || !initialFile">
              <template v-if="isLoading">
                <v-progress-circular indeterminate color="white" size="20" />
              </template>
              <template v-else> Upload collection </template>
            </v-btn>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<style scoped>
.modal-content_2 {
  margin: 5% auto;
}

#title_alert_welcome,
#title_alert_upload {
  margin: 2.5% auto;
  width: 50%;
  text-align: center;
}

.content_alert {
  margin: 5% auto;
  width: 75%;
}

.tab_content {
  margin-top: 20px;
}

#btn_alert_start {
  margin: 5% 30% auto;
  width: 40%;
}

.btn_container {
  display: flex;
  margin: 5% auto;
  justify-content: center;
  width: 100%;
}

#btn_alert_upload {
  width: 200px;
}

.close:hover,
.close:focus {
  color: black;
  text-decoration: none;
  cursor: pointer;
}
</style>
