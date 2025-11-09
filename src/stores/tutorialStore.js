import { defineStore } from "pinia";
import { ref } from "vue";

export const useTutorialStore = defineStore("tutorial", () => {
  const tutorial = ref(false);
  const step = ref(1);

  const startTutorial = () => {
    tutorial.value = true;
  };

  const finishTutorial = () => {
    tutorial.value = false;
  };

  const nextStep = () => {
    step.value += 1;
  };

  return { tutorial, step, startTutorial, finishTutorial, nextStep };
});
