<script setup>
import {values,currentCollection,inputValues,selectedCollection,shared} from "@/variables/store";
import { useShepherd } from "vue-shepherd";
import { ref, onMounted, watch, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import ShareCollectionDialog from "@/components/shareModal/ShareModal.vue";
import NewCollectionModal from "@/components/form/NewCollectionModal.vue";
import { getSharedLink } from "@/services/sharedService";
import { getCollectionsById } from "@/services/collectionService";
import { useCollectionEvent } from "@/composables/useCollectionEvent";
import { useAuthStore } from "@/stores/authStore";
import { useLoadingStore } from "@/stores/loadingStore";
import { useDataStore } from "@/stores/useDataStore";
import { useTutorialStore } from "@/stores/tutorialStore";
import { useValuesStore } from "@/stores/ValuesStore";
import { useConvertTable } from "@/composables/convertTable";
import ButtonTutorial from "@/components/utils/ButtonTutorial.vue";

const authStore = useAuthStore();
const loadingStore = useLoadingStore();
const dataStore = useDataStore();
const router = useRouter();
const route = useRoute();
const collections = ref([]);
const analyses = ref([]);
const selectedAnalysis = ref(null);
const tutorialStore = useTutorialStore();
const showShareDialog = ref(false);
const showModal = ref(false);
const { collectionCreated, resetCollectionCreated } = useCollectionEvent();
const valuesStore = useValuesStore();
const { convertToMatrizTableFromOneCollectionData } = useConvertTable();
onMounted(async () => {
  await fetchData();
  checkTutorial();
  watch(collectionCreated, async (newCollection) => {
    if (newCollection) {
      currentCollection.value = newCollection._id;
      await fetchData();
      resetCollectionCreated();
    }
  });
});

const checkTutorial = () => {
  if (tutorialStore.tutorial && tutorialStore.step === 1) {
    startTour();
  }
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
    attachTo: { element: ".Steps .container", on: "bottom" },
    text: "This section allows you to view and select the questions you need to answer.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step2",
    attachTo: { element: ".form-tabs", on: "top" },
    text: "Use these tabs to select different clusters.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step3",
    attachTo: { element: ".content_cluster", on: "top" },
    text: "Here is the selected cluster where you can interact with your data. You will find various blocks and activities configured for this step.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step4",
    attachTo: { element: ".names_activities", on: "right" },
    text: "This column displays the names of activities within each block. Please review them carefully.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step5",
    attachTo: { element: ".cell_input_number", on: "left" },
    text: "Use this section to input values for the activities. Some fields may include automatic calculations.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step6",
    attachTo: { element: ".btn_legend", on: "right" },
    text: "Click this button to open a modal that explains the meaning of the values you're entering'.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step7",
    attachTo: { element: "#btn_help", on: "left" },
    text: "Click here to open a modal with helpful information about the application.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step8",
    attachTo: { element: ".analysis-select", on: "bottom" },
    text: "This dropdown lets you select an analysis you’ve created. Since this is your first time, you won’t have any yet. The next steps will show you how to create one.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step9",
    attachTo: { element: ".collection-select", on: "bottom" },
    text: "Use this dropdown to select a collection you’ve created. The clusters in the selected collection will provide the data you’ll be working with.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step10",
    attachTo: { element: ".add-collection-button", on: "bottom" },
    text: "Click this button to create a new collection, similar to how you would do it on the main page.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step11",
    attachTo: { element: ".share-button", on: "bottom" },
    text: "Click this button to share the selected analysis or collection with other application users.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step12",
    attachTo: { element: ".Steps .container", on: "bottom" },
    text: "When ready, proceed to the results step to continue with the tutorial.",
    buttons: [{ text: "Finish", action: tour.complete }],
  });

  tour.start();
};

const filteredCollections = computed(() => {
  const analysisId = selectedAnalysis.value?.name
    ? selectedAnalysis.value._id
    : selectedAnalysis.value;
  return analysisId
    ? collections.value.filter((collection) =>
        collection.analysisIds?.includes(analysisId)
      )
    : collections.value;
});

const fetchDataWithoutSyncDataStore = async () => {
  if (!authStore.isLoggedIn) {
    await router.push({ name: "Welcome" });
    return;
  }

  loadingStore.setLoading(true);

  try {
    analyses.value = [
      { _id: null, name: "All analyses" },
      ...dataStore.analyses,
    ];
    const analysisId = route.query.analysis || null;
    selectedAnalysis.value =
      analyses.value.find((analysis) => analysis._id === analysisId) ||
      analyses.value[0];
    dataStore.updateSelectedHeaderAnalysis(analysisId);

    const allCollections = dataStore.collections;

    if (allCollections.length) {
      if (!currentCollection.value) {
        const storedCollection = localStorage.getItem("selectedCollection");
        if (storedCollection) {
          currentCollection.value = storedCollection;
          localStorage.removeItem("selectedCollection");
        } else {
          currentCollection.value =
            allCollections?.find((collection) => collection.isDefault)?._id ||
            allCollections[0]?._id;
        }
      }
      collections.value = allCollections;
      if (!selectedCollection.value)
        selectedCollection.value = currentCollection.value;

      await loadCollectionData(currentCollection.value);
    } else {
      inputValues.value = {};
      values.value = {};
      selectedCollection.value = null;
    }
  } catch (error) {
    console.error("Error fetching analyses:", error);
  } finally {
    loadingStore.setLoading(false);
  }
};

const fetchData = async () => {
  if (!authStore.isLoggedIn) {
    await router.push({ name: "Welcome" });
    return;
  }

  loadingStore.setLoading(true);

  try {
    let owner = authStore.user.uid;
    if (route.query.shared) {
      const sharedLink = await getSharedLink(route.query.shared);
      shared.value = sharedLink;
      if (shared && shared.value) {
        owner = shared.value.owner;
      }
    }

    await dataStore.fetchAnalysesAndCollections(owner);

    analyses.value = [
      { _id: null, name: "All analyses" },
      ...dataStore.analyses,
    ];
    const analysisId = route.query.analysis || null;
    selectedAnalysis.value = analyses.value.find((analysis) => analysis._id === analysisId) || analyses.value[0];

    dataStore.updateSelectedHeaderAnalysis(analysisId);

    const allCollections = dataStore.collections;

    if (allCollections.length) {
      if (!currentCollection.value) {
        const storedCollection = localStorage.getItem("selectedCollection");

        if (storedCollection) {
          currentCollection.value = storedCollection;
          localStorage.removeItem("selectedCollection");
        } else {
          currentCollection.value = allCollections?.find((collection) => collection.isDefault)?._id ||allCollections[0]?._id;
        }
      }
      collections.value = allCollections;
      selectedCollection.value = currentCollection.value;
      await loadCollectionData(currentCollection.value);
      // valuesStore.initializeCollection(currentCollection.value);

    } else {
      inputValues.value = {};
      values.value = {};
      selectedCollection.value = null;
    }
  } catch (error) {
    console.error("Error fetching analyses:", error);
  } finally {
    loadingStore.setLoading(false);
  }
};
const loadCollectionData = async (selectedCollection) => {
  try {
    if (authStore.isLoggedIn && selectedCollection) {
      loadingStore.setLoading(true);
      const collection = await getCollectionsById(selectedCollection);
      if (!collection) {
        console.error("Collection not found");
        return;
      }
      // values.value = collection.data;
      
      if (collection.data && Object.keys(collection.data).length > 0) {
        let converted_collection=convertToMatrizTableFromOneCollectionData(collection.data, collection.name)
        valuesStore.addCollection(converted_collection, collection.name);
        // valuesStore.convertToMatrizTableFromData(collection.data, collection.name);
        // setInputValues(collection.data[route.name]);
        currentCollection.value = selectedCollection;
      }
    }
  } catch (error) {
    console.error("Error loading collection data:", error);
  } finally {
    loadingStore.setLoading(false);
  }
};

watch(
  () => dataStore.collections.value,
  () => {
    fetchDataWithoutSyncDataStore();
  },
  { deep: true }
);

watch(
  () => dataStore.analyses.value,
  () => {
    fetchDataWithoutSyncDataStore();
  },
  { deep: true }
);

watch(selectedAnalysis, async (newValue) => {
  const collectionInAnalysis = filteredCollections.value.some(
    (obj) => obj._id === selectedCollection.value
  );
  if (!collectionInAnalysis) {
    selectedCollection.value =
      filteredCollections.value.length > 0
        ? filteredCollections.value[0]?._id
        : null;
  }

  dataStore.updateSelectedHeaderAnalysis(
    newValue ? newValue._id ?? newValue : null
  );
});

watch(dataStore.analyses, (newValue) => {
  fetchData();
});

watch(dataStore.collections, (newValue) => {
  fetchData();
});

watch(selectedCollection, async (newValue) => {
  if (newValue && newValue !== currentCollection.value) {
    currentCollection.value = selectedCollection.value;
    await loadCollectionData(newValue);
  }
});

watch(currentCollection, (newValue) => {
  selectedCollection.value = newValue;
});

const show = () => {
  showModal.value = true;
};

const hideModal = () => {
  showModal.value = false;
};

const openShareDialog = () => {
  showShareDialog.value = true;
};

const sharedRead = () => {
  return shared.value && shared.value.mode === "read";
};

const navigateToHome = () => {
  currentCollection.value = null;
  selectedCollection.value = null;
  inputValues.value = [];
  values.value = {};
  router.push({ name: "Welcome" });
};

const canBeShared = () => {
  return !shared.value ? true : shared.value?.owner == authStore.user.uid;
};
watch( ()=> tutorialStore.tutorial, (newVal) => {
  if (newVal && route.name !=="Results") {
    checkTutorial();
  }
});
</script>

<template>
  <header class="header_form">
    <div class="logo" @click="navigateToHome">
      <img alt="Vue logo" class="logo" src="@/assets/logoRemap.png" width="145" height="45" />
      <img alt="Vue logo" class="logo" src="@/assets/logo-528.png" width="145" height="45" />
    </div>
    <div class="nav-links">
      <!-- <v-select v-if="analyses.length > 0 && !route.path.includes('report')" v-model="selectedAnalysis" :items="analyses" 
        item-title="name" item-value="_id" label="Select analysis" dense outlined class="analysis-select" :disabled="sharedRead()"
      ></v-select> -->
      <v-select v-if="collections.length > 0 && !route.path.includes('report')" v-model="selectedCollection" :items="filteredCollections"
        item-title="name" item-value="_id" label="Current collection" dense outlined class="collection-select"
      >
        <template #selection="{ item }">
          <v-icon v-if="item.raw.collaborators" icon="mdi-account-group" size="x-small" class="ml-auto mr-1 collaborators-icon"></v-icon>
          <span>{{ item.raw.name }}</span>
        </template>
        <template #item="{ item, props }">
          <v-list-item v-bind="props">
            <template #title>
              <v-icon v-if="item.raw.collaborators" icon="mdi-account-group" size="x-small" class="ml-auto mr-1 collaborators-icon" ></v-icon>
              <span>{{ item.raw.name }}</span>
            </template>
          </v-list-item>
        </template>
      </v-select>
      <v-btn v-if="!route.path.includes('report') && canBeShared()" icon @click="show" size="small" class="add-collection-button" >
        <v-icon>mdi-plus</v-icon>
      </v-btn>
      <v-btn size="small" v-if="selectedCollection && canBeShared() && !route.path.includes('report')" icon class="share-button" @click="openShareDialog" >
        <v-icon>mdi-share-variant</v-icon>
      </v-btn>
      <ButtonTutorial></ButtonTutorial>
    </div>
    <ShareCollectionDialog v-model="showShareDialog" :collection-name="selectedCollection" />
  </header>
  <NewCollectionModal :showModal="showModal" @hide-modal="hideModal" />
</template>

<style scoped>
.header_form {
  width: 100%;
  border-bottom: 5px solid var(--color-header-border);
  height: var(--header-heigth);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
}

.logo {
  margin-top: 5px;
  cursor: pointer;
}

.analysis-select {
  width: 200px;
  margin-top: 20px;
}

.collection-select {
  width: 200px;
  margin-top: 20px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
