<script setup>
import { onBeforeMount, getCurrentInstance, onMounted, watch } from "vue";
import NavReport from "@/components/reports/NavReport.vue";
import HeaderReport from "@/components/header/HeaderReport.vue";
import { useRoute, useRouter } from "vue-router";
import { countRow, outputValues, scoreGlobal, transformValues, values} from "@/variables/store.js";
import { getKey } from "@/modules/utils.js";
import { initReport } from "@/modules/InitialReport.js";
import { seriesCluster, seriesScoreCategory, seriesScoreCluster } from "@/variables/chartOptions.js";
import { useTutorialStore } from "@/stores/tutorialStore";
import { useShepherd } from "vue-shepherd";
import { useValuesStore } from "@/stores/ValuesStore";
import { useLoadingStore } from "@/stores/loadingStore";
const valuesStore = useValuesStore();
const instance = getCurrentInstance();
const route = useRoute();
const loadingStore = useLoadingStore()
onBeforeMount(() => {
  if (Object.keys(valuesStore.list_tables_clusters).length == 0 && getKey(values.value).length == 0) {
    const currentQuery = router.currentRoute.value.query;
    router.push({ name: "Relevance", query: currentQuery });
  } else {
    loadingStore.setLoading(true);
    initReport(instance.type.__name, route.query.analysis);
  }
});
watch
const router = useRouter();
const tutorialStore = useTutorialStore();

const checkTutorial = () => {
  if (tutorialStore.tutorial) {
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

  tour.on("complete", () => {
    tutorialStore.finishTutorial();
  });

  tour.addStep({
    id: "step1",
    attachTo: { element: ".navbar", on: "right" },
    text: "In this section, you can view the report in three different classifications: by category, by cluster, and by assessment. Additionally, you'll find various tools to modify, share, and download the analysis, among other options.",
    buttons: [{ text: "Next", action: tour.complete }],
  });

  tour.start();
};

const handleActiveSection = (value) => {
  const currentQuery = router.currentRoute.value.query;
  if (value === "Welcome") {
    router.push({ name: value });
  } else if (Object.keys(valuesStore.list_tables_clusters).length == 0&& !getKey(values.value).length) {
    router.push({ name: "Relevance", query: currentQuery });
  } else {
    router.push({ name: value, query: currentQuery });
  }
};

onMounted(checkTutorial);
//console.log("output", outputValues.value);
//console.log("values", values.value);
//console.log("output", transformValues.value);
//console.log("score", scoreGlobal.value);
//console.log("output", countRow.value);
//console.log("----------------category viejja se eliminará gráfoca");
//console.log("score", seriesScoreCategory.value);
//console.log("cluster", seriesCluster.value);
//console.log("cluster", seriesScoreCluster.value);
</script>

<template>
  <HeaderReport></HeaderReport>
  <v-layout class="nav_block">
    <NavReport @updateActiveSection="handleActiveSection"></NavReport>
    <router-view class="contenido"></router-view>
  </v-layout>
  <div id="chart"></div>
</template>

<style scoped>
.nav_block {
  flex: 1;
  height: calc(100vh - 60px);
}
.contenido {
  height: calc(100vh - 60px);
  overflow-y: scroll;
  width: 100%;
}
</style>
