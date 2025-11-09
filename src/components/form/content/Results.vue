<script setup>
import { ref, onMounted, watch, nextTick } from "vue";
import { shared } from "@/variables/store";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
import { deleteAnalysis } from "@/services/analysisService";
import NewAnalysisModal from "@/components/welcome/NewAnalysisModal.vue";
import DownloadAlert from "@/components/reports/DownloadAlert.vue";
import AlertInfo from "@/components/utils/AlertInfo.vue";

import imgDownload from "@/assets/download.png";
import imgReport from "@/assets/report_2.png";
import { useDataStore } from "@/stores/useDataStore";
import { useShepherd } from "vue-shepherd";
import { getSharedLink } from "@/services/sharedService";
import { useTutorialStore } from "@/stores/tutorialStore";
import alertInfoUnavailable from '@/components/utils/alertInfoUnavailable.vue';
import { useUnavailable } from "@/stores/unableFunctionStore";
import { useValuesStore } from "@/stores/ValuesStore";
import { getAllByAnalysis } from "@/services/collectionService";

const router = useRouter();

const route = useRoute();
const authStore = useAuthStore();
const dataStore = useDataStore();
const tutorialStore = useTutorialStore();
const unavailableStore =useUnavailable();

const dialog = ref(false);
const dialogNewAnalysis = ref(false);

const selectedAnalysis = ref(null);
const owner = authStore.user.uid;
const message_empty_collections=`There is no collection associated with this analysis. Please indicate which collections you want to include in the analysis before`;
const showAlertEmptyCollections=ref(false);
const showAlert=ref(false);
const mode=ref("");
const list_selected_collections=ref([]);
const fetchData = async () => {
  let ownerCheck = owner;
  if (route.query.shared) {
    const sharedLink = await getSharedLink(route.query.shared);
    shared.value = sharedLink;
    if (shared && shared.value) {
      selectedAnalysis.value = route.query.analysis;
      ownerCheck = shared.value.owner;
    }
  }
  await dataStore.fetchAnalysesAndCollections(ownerCheck);
  dialogNewAnalysis.value = false;
};

const analysisCreated = async () => {
  await fetchData();
  if (tutorialStore.tutorial) {
    continueTour();
  }
};
const checkTutorial = () => {
  if (tutorialStore.tutorial) {
    startTour();
  }
};

const continueTour = () => {
  const tour = useShepherd({
    useModalOverlay: true,
    defaultStepOptions: {
      classes: "custom-step",
      cancelIcon: { enabled: true },
    },
  });
  tour.on("cancel", () => {
    tutorialStore.finishTutorial();
  });

  tour.addStep({
    id: "step1",
    attachTo: { element: ".results-actions-shepherd", on: "bottom" },
    text: "After selecting the collections, you can proceed to the analysis report page or download the analysis in various formats.",
    buttons: [{ text: "Next", action: tour.complete }],
  });

  tutorialStore.nextStep();
  tour.start();
};
const startTour = () => {
  const tour = useShepherd({
    useModalOverlay: true,
    defaultStepOptions: {
      classes: "custom-step",
      cancelIcon: { enabled: true },
    },
  });
  tour.on("cancel", () => {
    tutorialStore.finishTutorial();
  });

  tour.addStep({
    id: "step1",
    attachTo: { element: ".btn-analysis", on: "bottom" },
    text: "Click here to create a new analysis. A modal will open, similar to the one for creating collections, guiding you through the analysis creation process.",
    buttons: [{ text: "Next", action: tour.next }],
  });
  tour.addStep({
    id: "step2",
    attachTo: { element: ".list-select-analyses", on: "bottom" },
    text: "Select the analysis you just created to proceed.",
    buttons: [{ text: "Next", action: tour.next }],
  });
    tour.addStep({
    id: "step1",
    attachTo: { element: ".collections-shepherd", on: "bottom" },
    text: "Select one or more collections you’ve created to include in the analysis.",
    buttons: [{ text: "Next", action: tour.complete }],
  });
  tutorialStore.nextStep();
  tour.start();
};

const canBeShared = () => {
  return !shared.value ? true : shared.value?.owner == authStore.user.uid;
};

const generateReport = async () => {
  if (!showAlertEmptyCollections.value){
    router.push({
      name: "Category",
      query: { analysis: selectedAnalysis.value._id },
    });
  }else{
    mode.value=" Report"  
    showAlert.value=true;
  }
};

const openDownloadDialog = () =>{   
  if (!showAlertEmptyCollections.value){
    dialog.value = true;
  }else{
    mode.value = " Downloading";
    showAlert.value=true;
  }
};

const closeDownloadDialog = () => {
  dialog.value = false;
};

const addNewAnalysis = () => {
  dialogNewAnalysis.value = true;
};

const deleteSelectedAnalysis = async () => {
  if (selectedAnalysis.value) {
    try {
      await deleteAnalysis(selectedAnalysis.value);
      selectedAnalysis.value = null;
      fetchData();
    } catch (error) {
      console.error("Failed deleting the analysis:", error);
    }
  }
};

const toggleCollectionAssociation = async (collection) => {
  if (selectedAnalysis.value) {
    await dataStore.toggleCollectionAssociation(
      collection,
      (selectedAnalysis.value._id)?selectedAnalysis.value._id:selectedAnalysis.value
    );
    await dataStore.fetchAnalysesAndCollections(owner);
  }
};

const checkIfAssociated = (collection) => {
  return collection.analysisIds.includes((selectedAnalysis.value && selectedAnalysis.value._id !=null)?selectedAnalysis.value._id:selectedAnalysis.value);
};
const checkEmptyAnalysis=async ()=>{
  if (selectedAnalysis.value && dataStore.selectedAnalysis && authStore.user.uid){
    let owner = authStore.user.uid;
    const collections = await getAllByAnalysis(
      dataStore.selectedAnalysis,
      owner
    );
    if(!collections.length){
      showAlertEmptyCollections.value=true;
    }
  }
};
const handleCloseAlert = () => {
  showAlert.value = false;
  closeDownloadDialog();
};

watch(selectedAnalysis, (newAnalysis) => {
  if(newAnalysis)dataStore.updateSelectedAnalysis(newAnalysis._id);
  if (tutorialStore.tutorial && newAnalysis !=null && dataStore.analyses.find(a=>a._id===newAnalysis._id)) {
    continueTour();
  }
  
  if(!newAnalysis || newAnalysis===null){
    checkEmptyAnalysis();
    list_selected_collections.value=[];
  }
  if(newAnalysis && dataStore.analyses.find(a=>a._id===newAnalysis._id)){
    mode.value="Select Analysis and Collections before";
    showAlertEmptyCollections.value=false;
    showAlert.value=false;
    getSetListSelectedCollections();
  }
});
watch(()=>tutorialStore.tutorial, (newVal) => {
  if (newVal) {
    startTour();
  }
});
onMounted(() => {
  fetchData();
  checkTutorial();
  const valuesStore = useValuesStore();
  valuesStore.calculateValuesAutomaticForReport();
  if(route.query.analysis){
    const dataStore = useDataStore();
    selectedAnalysis.value = dataStore.analyses.find(a=>a._id===route.query.analysis) || null;
  }
});
watch(()=>list_selected_collections.value,  (newVal, oldVal) => {
  if(selectedAnalysis.value!=null && newVal.length===0){
    mode.value = " selecting collections";
    showAlertEmptyCollections.value=true;
    showAlert.value=true;
  }else{
    showAlertEmptyCollections.value=false;
    showAlert.value=false;
  }
  if(newVal.length >4){
    nextTick(() => list_selected_collections.value.pop());
  }
  newVal.forEach(item => {
    if(!checkIfAssociated(item.value)){
      toggleCollectionAssociation(item.value);
    }
  });
  oldVal.forEach(item => {
    if(!newVal.includes(item) && checkIfAssociated(item.value)){
      toggleCollectionAssociation(item.value);
    }
  });

});
const getListCollections = () => {
  return dataStore.collections.map((collection) => {
    return { value: collection, collab: collection.collaborators, 
      disabled: collection.analysisIds.length >= 4 && !collection.analysisIds.includes(dataStore.selectedAnalysis)};
  });
};
const getSetListSelectedCollections = () => {
  if(selectedAnalysis.value !=null && dataStore.selectedAnalysis){
    const  res = dataStore.collections.filter(collection => collection.analysisIds.includes(selectedAnalysis.value._id)).map(collection => ({
      value: collection,
      collab: collection.collaborators,
      disabled:
        collection.analysisIds.length >= 4 &&
        !collection.analysisIds.includes(dataStore.selectedAnalysis?._id)
    }));
      console.log("list_selected_collections", res);
      list_selected_collections.value = res;
  }else{
    list_selected_collections.value=[];
  }
};
</script>

<template>
  <div class="results-page">
    <div class="results-header">
      <!--<v-alert id="alertInfo" closable icon="$info" tile="Notice" type="info"
      text="We apologize for the inconvenience. Our system is currently undergoing maintenance to improve your experience. 
      In the next version you could edit the collections. If you want to save or edit your collections, you can do it in the download section. For downloading, it is
      necessary create an analysis and select the collections you want to include.
      "
    ></v-alert>-->

      <v-btn v-if="canBeShared() && !dataStore.analyses.includes(selectedAnalysis)" class="btn-analysis" @click="addNewAnalysis">
        <v-icon>mdi-plus</v-icon> Create Analysis
      </v-btn>
      <v-btn v-if="canBeShared() && dataStore.analyses.includes(selectedAnalysis)" class="btn-analysis" color="red" @click="deleteSelectedAnalysis" >
        <v-icon>mdi-delete</v-icon> Delete Analysis
      </v-btn>
      <v-combobox v-model="selectedAnalysis" :disabled="!canBeShared()" 
        :items="dataStore.analyses" item-title="name" item-value="_id" 
        label="Find Analysis" class="list-select-analyses"  density="comfortable">
      </v-combobox>
                <v-combobox v-model="list_selected_collections" :items="getListCollections()"  :disabled="!canBeShared() || selectedAnalysis === null || !selectedAnalysis" class="input_collections"  density="comfortable"
            label="Find collection for including in the analysis" hint="Maximum of 4 collections" 
            multiple persistent-hint
            item-title="value.name" item-disabled="disabled" item-value="_id"
          >
            <template v-slot:selection="data">
              <v-chip :key="data.value" v-bind="data.attrs" :disabled="!canBeShared()" :model-value="data.selected" size="small" 
                @click:close="data.parent.selectItem(data.item)" :color="checkIfAssociated(data.item.raw.value) ? 'secondary' : 'grey'"
              >
                <template v-slot:prepend>
                  <v-icon v-if="data.item.collab" icon="mdi-account-group" size="x-small" class="mr-1 collaborators-icon" ></v-icon>
                </template>
                {{ data.item.raw.value.name }}
              </v-chip>
            </template>
          </v-combobox>
    <!-- <div class="collections-shepherd">
      <div class="collections"> -->
        <!-- <h3>Collections</h3>
        <p class="my-2">
          Select the collections you want to include in the analysis.
        </p> -->
        <!-- <div class="collection-list">
        </div> -->
      <!-- </div>
    </div> -->
  </div>

    <div class="results-actions-shepherd">
      <div class="results-actions">
        <v-card class="mx-auto card" max-width="450">
          <v-img class="align-end text-white" height="200" :src="imgReport" cover />
          <v-card-text class="card_desc">
            <div>
              You can find your report in different ways. It shows charts and
              dashboards about data.
            </div>
          </v-card-text>
          <template v-slot:actions>
            <v-btn @click="generateReport" class="text-none btn btn_padding btn_results" base-color="var(--color-btn-dark-blue)" variant="flat" >
              See Reports
            </v-btn>
          </template>
        </v-card>
        <v-card class="mx-auto card" max-width="450">
          <v-img class="align-end text-white" height="200" :src="imgDownload" cover />
          <v-card-text class="card_desc">
            <div>You can save your report on file now.</div>
          </v-card-text>
          <template v-slot:actions>
            <v-btn @click="openDownloadDialog" append-icon="mdi-tray-arrow-down" class="text-none btn btn_padding btn_results" base-color="var(--color-orange)" variant="flat" >
              Download
            </v-btn>
          </template>
        </v-card>
      </div>
    </div>

    <NewAnalysisModal :showModal="dialogNewAnalysis" @analysis-created="analysisCreated" @hide-modal="dialogNewAnalysis = false" />

    <DownloadAlert v-if="dialog" @close="closeDownloadDialog" />
    <alertInfoUnavailable v-if="unavailableStore.active"></alertInfoUnavailable>
    <AlertInfo v-if="showAlertEmptyCollections && showAlert" :showAlert="showAlert" :title="'Information for '" :message="message_empty_collections + mode +'.'" @close="handleCloseAlert" :mode="mode"/>

    <div id="chart"></div>
  </div>
</template>

<style scoped>
#alertInfo {
  position: absolute;
  top: 30%;
  left: 15%;
  width: 70%;
  z-index: 1000;
  font-size: 16px;
  background: #d76b42 !important;
  font-weight: 600;
}
.results-page {
  display: flex;
  flex-direction: column;
  gap: 1.5 rem;
  margin: 2rem;
}

.results-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.results-actions {
  margin-top: 2rem;
  margin-bottom: 2rem;
  display: flex;
  gap: 1rem;
}

.card {
  border-radius: 5px;
  height: 335px;
  width: 50%;
}

.action-buttons {
  display: flex;
  gap: 8px;
  align-items: center;
}
.btn-analysis {
  margin-top: -1rem;
  color:white;
  background-color: var(--color-orange);
  text-transform: initial;
  font-weight: 600;
}

.btn-icon {
  margin-left: 8px;
}

.card_desc {
  height: 70px;
}

.btn_results {
  margin-bottom: 10px;
}

.new-analysis {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}

.collections {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 1.5rem;
}

.collection-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.collection-chip {
  cursor: pointer;
}
.input_collections{
  width: 700px;
}
.list-select-analyses{
  max-width: 550px !important;
}
</style>
