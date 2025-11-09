<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import { AUTH_API_URL } from "@/config/api";
import { useAuthStore } from "@/stores/authStore";
import { useTutorialStore } from "@/stores/tutorialStore";
import { useDataStore } from "@/stores/useDataStore";

const loading = ref(true);
const authStore = useAuthStore();
const dataStore = useDataStore();
const error = ref(null);
const tutorialStore = useTutorialStore();
const email = localStorage.getItem("emailForSignIn");

onMounted(async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");
  if (!token) {
    error.value = "Invalid link.";
    loading.value = false;
    return;
  }
  try {
    const response = await axios.get(`${AUTH_API_URL}/confirm?token=${token}`);
    const user = response.data.user;
    const now = new Date();
    const expirationTime = now.getTime() + 7 * 24 * 60 * 60 * 1000; // 7 días en milisegundos
    const authData = {
      token: response.data.token,
      expiresAt: expirationTime,
    };
    window.localStorage.setItem("authToken", JSON.stringify(authData));
    const userParsed = {
      email: user.email,
      uid: user.id,
    };
    await authStore.setUser(userParsed);
    await dataStore.fetchAnalysesAndCollections(user.id);
    if (dataStore.collections.length === 0) {
      tutorialStore.startTutorial();
    }
  } catch (err) {
    error.value = "Error to login: " + err.message;
  } finally {
    window.localStorage.removeItem("emailForSignIn");
    loading.value = false;
  }
});
</script>

<template>
  <div class="confirm-container">
    <v-progress-circular
      v-if="loading"
      indeterminate
      color="#D76B42"
      size="100"
    />
    <p v-else-if="error">{{ error }}</p>
    <div class="confirm-content" v-else>
      <p>¡You have logged in successfully!</p>
      <router-link
        class="link-back btn btn_padding btn_weight btn_start"
        to="/"
        append-icon="mdi-arrow-left"
      >
        Go to the main page
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.confirm-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 20px;
}
.confirm-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}
.link-back {
  background-color: var(--color-btn-dark-blue);
  width: 280px;
  text-decoration: none;
  text-align: center;
}
</style>
