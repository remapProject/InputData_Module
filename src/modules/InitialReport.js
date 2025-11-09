import { ref } from "vue";
import {
  getOutputValues,
  initialOutputValuesCluster,
} from "@/modules/OutputValue.js";
import { setFilterTransformValues } from "@/modules/TransformValues.js";
import { setScoreGlobal } from "@/modules/ScoreGlobal.js";
import { setCountRow } from "@/modules/countRow.js";
import {
  setSeriesCategory,
  setSeriesClusters,
  setSeriesScoreCategory,
  setSeriesScoreClusters,
} from "@/modules/SeriesCharts.js";
import { useAuthStore } from "@/stores/authStore.js";
import { setValuesAll } from "@/modules/ValuesValue.js";
import { shared } from "@/variables/store";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useLoadingStore } from "@/stores/loadingStore";

const authStore = useAuthStore();
const analysisStore = useAnalysisStore();
const loadingStore= useLoadingStore()
export async function initReport(n, analysis) {
  //console.log("initReport");
  //console.log(n);
  let owner = authStore.user.uid;
  if (shared && shared.value) {
    owner = shared.value.owner;
  }
  // await setValuesAll(owner, analysis);
  
  await analysisStore.initializeAnalysis(owner, analysis);
  initReportValues();
  initReportChart();
  loadingStore.setLoading(false);
}

function initReportValues() {
  getOutputValues();
  // initialOutputValuesCluster();
  setFilterTransformValues();
  setScoreGlobal();
  setCountRow();
}

function initReportChart() {
  setSeriesScoreCategory();
  setSeriesClusters();
  setSeriesScoreClusters();
}
