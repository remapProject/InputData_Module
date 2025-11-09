<script setup>
import { useTutorialStore } from '@/stores/tutorialStore';

const tutorialStore = useTutorialStore();

</script>
<template>
  <v-btn @click="tutorialStore.startTutorial()" class="text-none btn btn_padding btn_weight btn_start btn_tutorial" base-color="#D76B42" >
    Start Tutorial
  </v-btn>
</template>
<style>
.btn_tutorial {
  border-radius: 7.5px !important;
  background-color: var(--color-btn-dark-blue);
  color: white;
  padding-left: 60px !important;
  padding-right: 60px !important;
}
</style>