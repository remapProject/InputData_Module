<script setup>
import {currentCollection,selectedCollection} from "@/variables/store";
import { useRouter } from "vue-router";
import { useValuesStore } from "@/stores/ValuesStore";

const router = useRouter();
const valuesStore = useValuesStore();


const navigateToHome = () => {
  currentCollection.value = null;
  selectedCollection.value = null;
  valuesStore.resetValues();
  router.push({ name: "Welcome" });
};

</script>

<template>
  <header class="header_form">
    <div class="logo" @click="navigateToHome">
      <img alt="Vue logo" class="logo" src="@/assets/logoRemap.png" width="145" height="45" />
      <img alt="Vue logo" class="logo" src="@/assets/logo-528.png" width="145" height="45" />
    </div>
  </header>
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
