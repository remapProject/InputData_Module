<script setup>
import { ref, computed, onMounted, watch, nextTick } from "vue";
import { useToast } from "vue-toastification";
import { useAuthStore } from "@/stores/authStore";
import { useLoadingStore } from "@/stores/loadingStore";
import { useTutorialStore } from "@/stores/tutorialStore";
import { AUTH_API_URL } from "@/config/api";
import axios from "axios";
import {
  getAll,
  deleteById,
  duplicateCollectionById,
} from "@/services/collectionService";
import NewCollectionModal from "../form/NewCollectionModal.vue";
import { useShepherd } from "vue-shepherd";
import { useValuesStore } from "@/stores/ValuesStore";
import { useCollectionEvent } from "@/composables/useCollectionEvent";
import AlertInfo from "../utils/AlertInfo.vue";
import ButtonTutorial from "../utils/ButtonTutorial.vue";
import router from "@/router";


const description_content=`
  This module is prepared to develop an exploratory analysis of the
  data considered for the development of the Maritime Spatial Plans
  (MSPs). Through an auto-assessment approach, it evaluates the data
  employed, identifies gaps or missing datasets, highlights areas
  where updates are needed, and examines how the quality and
  completeness of the input data might influence the MSP. The results
  serve as a valuable resource for the ongoing monitoring and
  evaluation of operational MSPs, ensuring proper evaluation of input
  data required for this phase.\n 
  Before starting with auto assessment we suggest to read:`;
const msp="Maritime Spatial Planning data Framework, pillar of the ReMAP project and Input Data Module";
const module_concept="MSP input data analytics, concept of the Input Data Module";
const suggest_tutorials=`
  After receiving the requested answers, it provides information on
  which data has been used, what data is missing, and which one should
  be applied in monitoring, assessment and in the next MSP cycle.
  \n
  If you are interested in undertaking this auto-assessment for a
  specific MSP plan or for your available input data, we suggest that
  you follow the available tutorials`;
const message_save=`This tool uses a temporary storage system to make it easier for users to enter their 
data and retrieve it later. The (n<strong>stored data will be automatically deleted <strong class="underline_alert">one month</strong> after its creation.</strong> 
Before deletion, the system will send you an email notification.(n Therefore, it is <strong>recommended to download 
your data in Excel format to ensure you have a backup copy </strong> and can re-upload it if needed.(n
Additionally, one of the tool’s features allows you to share your data with colleagues for analysis.`;

const email = ref("");
const toast = useToast();
const loading = ref(false);
const collections = ref([]);
const searchQuery = ref("");
const showModal = ref(false);
const selectedCollectionId = ref(null);
const showDeleteModal = ref(false);
const selectedCollection = ref(null);
const newCollectionName = ref("");
const showDuplicateModal = ref(false);
const listCollections = ref(null);
const showAlert = ref(sessionStorage.getItem('alertClosed') !== 'true');

const authStore = useAuthStore();
const tutorialStore = useTutorialStore();
const loadingStore = useLoadingStore();
const valuesStore= useValuesStore();
const { collectionCreated } = useCollectionEvent();

function handleCloseAlert() {
  showAlert.value = false;
  sessionStorage.setItem('alertClosed', 'true');
}
// Colecciones filtradas por búsqueda
const filteredCollections = computed(() =>
  collections.value.filter((collection) =>
    collection.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
);
const openDuplicateModal = (collection) => {
  selectedCollection.value = collection;
  newCollectionName.value = collection.name; // Nombre prellenado
  showDuplicateModal.value = true;
};

const closeDuplicateModal = () => {
  showDuplicateModal.value = false;
  selectedCollection.value = null;
  newCollectionName.value = "";
};

const openDeleteModal = (id) => {
  selectedCollectionId.value = id;
  showDeleteModal.value = true;
};

const hideDeleteModal = () => {
  showDeleteModal.value = false;
};

const show = () => {
  showModal.value = true;
};

const hideModal = () => {
  showModal.value = false;
};

const fetchCollections = async () => {
  if (authStore.isLoggedIn) {
    loadingStore.setLoading(true);
    try {
      const userId = authStore.user.uid;
      collections.value = await getAll(userId);
    } catch (error) {
      console.error("Error to get the analyses:", error);
      toast.error("Error to get the analyses.");
    } finally {
      loadingStore.setLoading(false);
    }
  }
};

// Elimina la colección
const deleteCollection = async () => {
  if (!selectedCollectionId.value) return;
  loadingStore.setLoading(true);
  try {
    await deleteById(selectedCollectionId.value);
    collections.value = collections.value.filter(
      (collection) => collection._id !== selectedCollectionId.value
    );
    toast.success("Collection deleted successfully!", {
      timeout: 3000,
      position: "top-right",
    });
    hideDeleteModal();
  } catch (error) {
    console.error("Error deleting collection:", error);
    toast.error("Failed to delete the collection.", {
      timeout: 3000,
      position: "top-right",
    });
  } finally {
    loadingStore.setLoading(false);
  }
};

const duplicateCollection = async () => {
  if (
    !selectedCollection.value ||
    !newCollectionName.value ||
    !authStore.user.uid
  )
    return;

  loadingStore.setLoading(true);
  try {
    const duplicated = await duplicateCollectionById(
      selectedCollection.value._id,
      newCollectionName.value,
      authStore.user.uid
    );
    collections.value.push(duplicated);
    toast.success("Collection duplicated successfully!", {
      timeout: 3000,
      position: "top-right",
    });
    closeDuplicateModal();
  } catch (error) {
    console.error("Error duplicating collection:", error);
    toast.error("Failed to duplicate the collection.", {
      timeout: 3000,
      position: "top-right",
    });
  } finally {
    loadingStore.setLoading(false);
  }
};

// Obtener el enlace según los análisis asociados
const getCollectionLink = (collection) => {
  return collection.analysisIds && collection.analysisIds.length > 0
    ? `/form?analysis=${collection.analysisIds[0]}`
    : "/form/";
};

// Seleccionar colección y almacenarla en localStorage
const selectCollection = (collection) => {
  localStorage.setItem("selectedCollection", collection._id);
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
    classes: "custom-class",
    attachTo: { element: "", on: "bottom" },
    text: "Welcome to ReMap, in this tutorial, we will explore the platform step by step so you can learn how to use all its functionalities.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step2",
    attachTo: { element: "#searchQuery", on: "bottom" },
    text: "Here you can search for specific collections by their names.",
    buttons: [{ text: "Next", action: tour.next }],
  });

  tour.addStep({
    id: "step3",
    attachTo: { element: ".btn-new-analysis", on: "top" },
    text: "Click here to create your first collection. It will guide you through the process of setting up a new collection.",
    buttons: [{ text: "Next", action: tour.complete }],
  });

  tour.start();
};

const continueTutorial = () => {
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
    id: "step4",
    attachTo: { element: ".list-analyses-container", on: "bottom" },
    text: "These are your collections. Click on any collection to access its details and perform actions.",
    buttons: [{ text: "Next", action: tour.next, classes: "btn-secondary" }],
    classes: "custom-step",
  });

  tour.addStep({
    id: "step5",
    attachTo: { element: ".duplicate-button", on: "left" },
    text: "Click here to duplicate a collection. You will be prompted to enter a new name for the duplicate.",
    buttons: [{ text: "Next", action: tour.next, classes: "btn-secondary" }],
    classes: "custom-step",
  });

  tour.addStep({
    id: "step6",
    attachTo: { element: ".delete-button", on: "left" },
    text: "Click here to delete a collection. Be cautious, as this action cannot be undone.",
    buttons: [
      { text: "Finish", action: tour.complete, classes: "btn-secondary" },
    ],
    classes: "custom-step",
  });

  tour.start();
};

const checkTutorial = () => {
  if (tutorialStore.tutorial) {
    startTour();
  }
};

onMounted(async () => {
  if (authStore.isLoggedIn) {
    await fetchCollections();
  }
  checkTutorial();
  valuesStore.resetValues();
});

const login = async () => {
  loading.value = true;

  const url = `${import.meta.env.VITE_APP_URL}/inputdata/confirm`;

  try {
    const response = await axios.post(`${AUTH_API_URL}/send-magic-link`, {
      email: email.value,
      url,
    });
    localStorage.setItem("emailForSignIn", email.value);
    toast.success("A login link has been sent to your email address.", {
      timeout: 5000,
    });
  } catch (error) {
    console.error("Error al enviar el magic link:", error);
    toast.error("Error to send the link. Please try again.", {
      timeout: 5000,
    });
  } finally {
    loading.value = false;
    email.value = "";
  }
};

const handleCollectionCreated = async (newCollection) => {
  hideModal();
  if (newCollection.exists) {
    toast.warning("The collection already exists");
  } else {
    toast.success("The collection has been created successfully");
    collections.value.push(newCollection);
    await nextTick(() => {
      if (listCollections.value) {
        listCollections.value.scrollTop = listCollections.value.scrollHeight
      }
    })
    if(collections.value.length === 0){
      continueTutorial();
    }
  }
  
};
watch(collectionCreated, (newCollection) => {
  if (newCollection) {
    handleCollectionCreated(newCollection);
    selectCollection(newCollection);
    let link=getCollectionLink(newCollection);
    router.push(link);
  }
});
watch( ()=> tutorialStore.tutorial, (newVal) => {
  if (newVal) {
    checkTutorial();
  }
});

</script>
<template>
  <div class="welcome">
    <div class="img_welcome">
      <img alt="Vue logo" class="logo" src="../../assets/logoRemap.png" height="75"/>
      <img alt="Vue logo" class="logo" src="../../assets/logo-528.png" height="75"/>
      <h2 class="title">Welcome</h2>
        <div class="content">
          <p id="description_content">{{ description_content }}</p>
          <ul class="list_description">
            <li><a href="https://cinea.ec.europa.eu/publications/maritime-spatial-planning-data-framework-mspdf_en">{{msp}}
              </a></li>
            <li><a href="http://www.geoportal.ulpgc.es/remap/assets/files/input_data.pdf">{{module_concept}}
              </a></li>
          </ul>
          <ButtonTutorial></ButtonTutorial>
        </div>
    </div>
    <div :class="(authStore.isLoggedIn)?'container': 'box'">
      <div class="list-container" >
        <template v-if="authStore.isLoggedIn">
          <h2>List of collections</h2>
          <input type="text" v-model="searchQuery" id="searchQuery" placeholder="Search collections by name" class="search-input"/>
          <div class="list-analyses-container" ref="listCollections">
            <div v-if="!filteredCollections.length" class="no-analyses">
              No collections available.
            </div>
            <div
              class="list-analyses-item"
              v-for="collection in filteredCollections"
              :key="collection._id"
            >
              <v-icon
                v-if="collection.collaborators"
                icon="mdi-account-group"
                class="collaborators-icon"
                size="x-small"
              ></v-icon>
              <router-link
                :to="getCollectionLink(collection)"
                @click.native="selectCollection(collection)"
                class="collection-link"
              >
                <span>{{ collection.name }}</span>
              </router-link>

              <button
                class="duplicate-button"
                @click="openDuplicateModal(collection)"
              >
                <v-icon icon="mdi-content-duplicate" size="x-small"></v-icon>
              </button>

              <button
                class="delete-button"
                @click="openDeleteModal(collection._id)"
              >
                <v-icon icon="mdi-delete" size="x-small"></v-icon>
              </button>
            </div>
          </div>
          <v-btn @click="show" class="text-none btn btn_padding btn_weight btn-new-analysis" base-color="var(--color-btn-dark-blue)">
            <template v-if="collections.length === 0">
              Create your first collection
            </template>
            <template v-else> New Collection </template>
          </v-btn>
        </template>
        <p v-if="!authStore.isLoggedIn" class="subtitle">Login with your email</p>
        <form v-if="!authStore.isLoggedIn" class="login-form" @submit.prevent="login">
          <v-text-field v-model="email" label="Email" type="email" required ></v-text-field>
          <v-btn type="submit" class="text-none btn btn_padding btn_weight btn-login" base-color="#D76B42" append-icon="mdi-arrow-right" :disabled="loading" >
            <template v-if="loading">
              <v-progress-circular indeterminate color="white" size="20" />
            </template>
            <template v-else> Login </template>
          </v-btn>
        </form>
      </div>
    </div>
  </div>
  <NewCollectionModal :showModal="showModal" @hide-modal="hideModal"/>

  <!-- Modal de Confirmación -->
  <div class="modal_1 modal" v-show="showDeleteModal">
    <div class="modal-content  modal-content_1">
      <v-btn @click="hideDeleteModal" class="close" density="comfortable" icon="$close" variant="plain"></v-btn>
      <div class="content_alert">
        <h2 id="title_alert_welcome">Confirm Deletion</h2>
        <p>
          Are you sure you want to delete this collection? This action cannot be
          undone.
        </p>
        <div class="btn_container">
          <v-btn
            @click="deleteCollection"
            id="btn_alert_start"
            class="text-none btn btn_padding btn_weight btn_start"
            base-color="#D76B42"
            :disabled="loadingStore.isLoading"
          >
            <template v-if="loadingStore.isLoading">
              <v-progress-circular indeterminate color="white" size="20" />
            </template>
            <template v-else> Confirm </template>
          </v-btn>
          <v-btn
            @click="hideDeleteModal"
            id="btn_alert_cancel"
            class="text-none btn btn_padding btn_weight btn_cancel"
            base-color="#666"
          >
            Cancel
          </v-btn>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal de Duplicación -->
  <div class="modal modal_1" v-show="showDuplicateModal">
    <div class="modal-content modal-content_1">
      <v-btn @click="closeDuplicateModal" class="close" density="comfortable" icon="$close" variant="plain"></v-btn>
      <div class="content_alert">
        <h2>Duplicate Collection</h2>
        <p>Enter a new name for the duplicated collection:</p>
        <v-text-field
          class="mt-2"
          v-model="newCollectionName"
          label="New Collection Name"
          :disabled="loadingStore.isLoading"
        ></v-text-field>
        <div class="btn_container">
          <v-btn
            @click="duplicateCollection"
            class="btn_confirm"
            base-color="#D76B42"
            :disabled="loadingStore.isLoading || !newCollectionName"
          >
            <template v-if="loadingStore.isLoading">
              <v-progress-circular indeterminate color="white" size="20" />
            </template>
            <template v-else> Duplicate </template>
          </v-btn>
          <v-btn @click="closeDuplicateModal" class="btn_cancel">
            Cancel
          </v-btn>
        </div>
      </div>
    </div>
  </div>
  <AlertInfo v-if="showAlert" :showAlert="showAlert" :title="'- Storage System'" :message="message_save" @close="handleCloseAlert"></AlertInfo>
  
</template>

<style scoped>
.img_welcome,
.container {
  display: flex;
  flex-direction: column;
  align-content: center;
  align-items: center;
  justify-content: center;
  width: 50%;
}
.search-input {
  margin-bottom: 20px;
  padding: 10px;
  width: 75%;
  border: 1px solid #ccc;
  border-radius: 50px;
}

.welcome {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: stretch;
}
.welcome > * {
  width: 50%;
  height: 100vh;
  margin: 0%;
  padding: 2.5%;
}
.content {
  display: flex;
  flex-direction: column;
  align-content: center;
  align-items: center;
  justify-content: space-evenly;
  margin-bottom: 5vh;
  height: 50%;
  overflow-y: auto;
}
#description_content,
.description_content {
  text-align: justify;
  width: 80%;
}
.list_description {
  margin-left: 10%;
  width: 80%;
}
.title {
  text-align: center;
  width: 100%;
  margin-top:100px
}
.subtitle {
  text-align: center;
  width: 100%;
  font-weight: bold;
}
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
.box,
.list-container {
  background-color: white;
  width: 800px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.list-container {
  gap: 20px;
  width: 90%;
}
.login-form {
  margin-top: 20px;
  width: 100%;
  max-width: 500px;
  text-align: center;
}
.list-analyses-container {
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 10px;
  overflow-y: auto;
  overflow-x: hidden;
}
.list-analyses-item {
  width: 90%;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  background-color: white;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: auto;
}

.collection-link {
  border-radius: 12px;
  padding: 8px 16px;
  text-decoration: none;
  color: #000;
  flex: 1;
}

.delete-button {
  padding: 0px 8px;
  background: none;
  border: none;
  color: red;
  cursor: pointer;
  font-size: 18px;
}

.delete-button:hover {
  color: darkred;
}

.duplicate-button {
  padding: 0px 8px;
  color: blue;
  cursor: pointer;
}

.duplicate-button:hover {
  color: darkblue;
}
.list-analyses-item:hover {
  transform: scale(1.01);
}
.analysis-actions {
  display: flex;
}
.btn-login,
.btn-new-analysis {
  width: 50%;
}

/* Estilos del Modal */
.modal_1 {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.modal-content_1 {
  background-color: #fefefe;
  padding: 20px;
  border-radius: 10px;
  width: 400px;
  position: relative;

}
.modal-content_1 .close {
  position: absolute;
  top: 10px;
  right: 10px;
}
.content_alert h2 {
  text-align: center;
  margin-top:15px;
}

.btn_container {
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
}

#btn_alert_start {
  background-color: #d76b42;
  padding: 10px;
  color: white;
}

#btn_alert_cancel {
  background-color: #666;
  color: white;
}
.collaborators-icon {
  margin-left: 10px;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 15px;
  font-size: 14px;
  cursor: pointer;
}

.btn-secondary:hover {
  background-color: #5a6268;
}

.custom-step {
  background-color: #f8f9fa;
  color: #212529;
  border-radius: 8px;
  padding: 20px;
  font-family: Arial, sans-serif;
}
</style>
