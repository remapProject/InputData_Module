<script setup>
import { ref, watch, onMounted } from "vue";
import { selectedCollection } from "@/variables/store";
import {
  saveSharedLink,
  shareEditItem,
  sendInvitationLink,
} from "@/services/sharedService";
import { useAuthStore } from "@/stores/authStore";
import { getAnalysisById } from "@/services/analysisService";
import { useRoute } from "vue-router";
import { useDataStore } from "@/stores/useDataStore";
import { useToast } from "vue-toastification";
const authStore = useAuthStore();

const props = defineProps({
  modelValue: Boolean,
});

const emit = defineEmits(["update:modelValue"]);

const dialog = ref(props.modelValue);
const toast = useToast();
const route = useRoute();
const shareMode = ref("edit");
const shareType = ref("analysis");
const dataStore = useDataStore();
const shareLink = ref("");
const isGeneratingLink = ref(false);
const userNotFound = ref(false);
const analysisName = ref("");
const hash = ref("");
const isCopied = ref(false);
const copyLoading = ref(false);
const selectedAnalysis = ref(false);
const emailForEdit = ref("");
const selectedAnalysisName = ref("");

watch(
  () => props.modelValue,
  (newValue) => {
    dialog.value = newValue;
  }
);

watch(emailForEdit, () => {
  userNotFound.value = false;
});

watch(dialog, (newValue) => {
  checkIfSelectedAnalysis();
  emit("update:modelValue", newValue);
  if (newValue) {
    updateShareLink();
  }
});

const generateHash = async (userId, analysisId, shareMode) => {
  const data = `${userId}|${analysisId}|${shareMode}`;
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const hashBuffer = await crypto.subtle.digest("SHA-256", dataBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
};

const updateShareLink = async () => {
  if (
    route.query.shared ||
    (shareMode.value === "edit" && shareType.value === "analysis")
  )
    return;

  if (authStore.isLoggedIn) {
    isGeneratingLink.value = true;
    try {
      let analysisId = dataStore.selectedHeaderAnalysis;
      if (analysisId.owner) analysisId = analysisId.value;
      if (!analysisId || (analysisId.name && !analysisId.owner)) return;
      const analysis = await getAnalysisById(analysisId, authStore.user.uid);
      analysisName.value = analysis.name;
      hash.value = await generateHash(
        authStore.user.uid,
        analysisId,
        shareMode.value
      );
      shareLink.value = `${
        import.meta.env.VITE_APP_URL
      }/inputdata/form?analysis=${analysisId}&shared=${hash.value}`;
    } catch (error) {
      shareLink.value = "Error generating link";
    } finally {
      isGeneratingLink.value = false;
    }
  }
};

const copyLink = async () => {
  try {
    copyLoading.value = true;
    if (checkIfSelectedAnalysis()) return;
    await saveSharedLink({
      owner: authStore.user.uid,
      hash: hash.value,
      analysisId: dataStore.selectedHeaderAnalysis,
      mode: shareMode.value,
    });
    navigator.clipboard.writeText(shareLink.value);
    isCopied.value = true;
    setTimeout(() => {
      isCopied.value = false;
    }, 20000);
  } catch (error) {
    console.error("Error copying link:", error);
  } finally {
    copyLoading.value = false;
  }
};

const checkIfSelectedAnalysis = async () => {
  const analysisId = dataStore.selectedHeaderAnalysis || "";
  if (analysisId) {
    try {
      const analysis = await getAnalysisById(analysisId, authStore.user.uid);
      selectedAnalysis.value = true;
      selectedAnalysisName.value = analysis.name;
    } catch (error) {
      console.error("Error fetching analysis:", error);
      selectedAnalysis.value = false;
      selectedAnalysisName.value = "";
    }
  } else {
    selectedAnalysis.value = false;
    selectedAnalysisName.value = "";
  }
};

const sendLink = async () => {
  try {
    await sendInvitationLink(emailForEdit.value);
    dialog.value = false;
    toast.success("Invitation link sent successfully!", {
      timeout: 3000,
    });
  } catch (error) {
    toast.error(
      `Error sending invitation link: ${
        error.response?.data?.message || "Unknown error"
      }`,
      {
        timeout: 5000,
      }
    );
  }
};

const shareItem = async () => {
  let analysisId = "";
  if (
    dataStore.selectedHeaderAnalysis &&
    dataStore.selectedHeaderAnalysis.owner
  ) {
    analysisId = dataStore.selectedHeaderAnalysis.value;
  } else {
    if (!dataStore.selectedHeaderAnalysis.name) {
      analysisId = dataStore.selectedHeaderAnalysis;
    }
  }
  const data = {
    shareType: shareType.value,
    email: emailForEdit.value,
    itemId:
      shareType.value === "analysis" ? analysisId : selectedCollection.value,
  };

  try {
    await shareEditItem(data);
    dataStore.fetchAnalysesAndCollections(authStore.user.uid);
    dialog.value = false;
    toast.success("Item shared successfully!", {
      timeout: 3000,
    });
  } catch (error) {
    if (error.status === 410) {
      userNotFound.value = true;
    }
    toast.error(
      `Error sharing item: ${error.response.data.message || "Unknown error"}`,
      {
        timeout: 5000,
      }
    );
  }
};

watch(shareMode, updateShareLink);
onMounted(updateShareLink, checkIfSelectedAnalysis);
</script>

<template>
  <div class="modal modal_2" v-show="dialog">
    <div class="modal-content">
      <v-btn
        @click="dialog = false"
        class="close"
        density="comfortable"
        icon="$close"
        variant="plain"
      ></v-btn>
      <div class="content_alert">
        <h2 id="title_alert_welcome">
          Share
          {{ shareType === "analysis" ? "analysis" : "collection" }}
        </h2>
        <p>Select what do you want to sahre:</p>
        <v-radio-group v-model="shareType">
          <v-radio label="Analysis" value="analysis"></v-radio>
          <v-radio label="Collection" value="collection"></v-radio>
        </v-radio-group>
        <p v-if="shareType === 'analysis'">Select the share mode:</p>
        <v-radio-group v-if="shareType === 'analysis'" v-model="shareMode">
          <v-radio label="Read mode" value="read"></v-radio>
          <v-radio label="Edit mode" value="edit"></v-radio>
        </v-radio-group>
        <p v-if="selectedAnalysisName && shareType === 'analysis'">
          Sharing analysis: <strong>{{ selectedAnalysisName }}</strong>
        </p>
        <div
          class="link_container"
          v-if="shareType === 'analysis' && shareMode === 'read'"
        >
          <v-btn
            class="copy_btn"
            @click="copyLink"
            :disabled="isGeneratingLink || copyLoading || !selectedAnalysis"
          >
            <template v-if="!selectedAnalysis"> No analysis selected </template>
            <template v-else-if="isGeneratingLink">
              <v-progress-circular indeterminate color="white" size="20" />
              Generating link...
            </template>
            <template
              v-else-if="!isGeneratingLink && !isCopied && !copyLoading"
            >
              Copy link
            </template>
            <template v-else-if="copyLoading">
              <v-progress-circular indeterminate color="white" size="20" />
              Copying link...
            </template>
            <template v-else-if="isCopied"> Copied! </template>
          </v-btn>
        </div>
        <div
          v-if="shareMode === 'edit' || shareType === 'collection'"
          class="email-input"
        >
          <p>Enter the email of the user to share with:</p>
          <v-text-field
            v-model="emailForEdit"
            label="Email"
            type="email"
          ></v-text-field>
          <v-btn
            class="share-btn"
            @click.native="shareItem"
            :disabled="
              !emailForEdit || (!selectedAnalysis && shareType === 'analysis')
            "
            ><template v-if="!selectedAnalysis && shareType === 'analysis'">
              No analysis selected
            </template>
            <template v-else> Share </template></v-btn
          >

          <div v-if="userNotFound" class="invite-message">
            <p class="mt-4">
              The user you're trying to invite doesn't have an account in the
              application. You can send them an invitation by clicking the
              button below to invite them to join.
            </p>
            <v-btn class="mt-4" @click="sendLink">Send Invitation</v-btn>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

#title_alert_welcome {
  margin: 2.5% auto;
  width: 100%;
  text-align: center;
}
.content_alert {
  margin: 2.5% auto;
  width: 80%;
}
#btn_alert_start {
  margin: 5% 30% auto;
  width: 40%;
}
.close:hover,
.close:focus {
  color: black;
  text-decoration: none;
  cursor: pointer;
}
.link_container {
  display: flex;
  align-items: center;
  gap: 10px;
}
.copy_btn {
  text-transform: capitalize;
  width: 100%;
  text-align: center;
  background-color: #d76b42;
  color: white;
}

.email-input {
  margin-top: 20px;
  width: 100%;
}

.share-btn {
  margin-top: 10px;
  background-color: #d76b42;
  color: white;
}
</style>
