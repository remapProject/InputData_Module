import ApexCharts from "apexcharts";
import {
  getAllClusters,
  getAllNameScoreClusters,
  getCopy,
} from "@/modules/utils.js";
import { ListNameScores } from "@/variables/clusters.js";
import {
  chartOptionsClusterCategory,
  chartOptionsClusterScoreCategory,
  colorsCluster,
  optionsChartClusters,
} from "@/variables/chartOptions.js";
import { getCategories, getCategoriesCluster } from "@/modules/utilsCharts.js";
import {
  getSeriesClusters,
  getSeriesScoreClusters,
  getSeriesScores,
} from "@/modules/SeriesCharts.js";
const list_name_Clusters = getAllClusters();
export async function generateChart(options) {
  let chartDiv = document.createElement("div");
  chartDiv.id = options.title.text.trim();
  const containerChart = document.querySelector("#chart");
  containerChart.appendChild(chartDiv);
  const chart = new ApexCharts(chartDiv, options);
  return chart.render().then(async () => {
    const { imgURI } = await chart.dataURI();
    return imgURI == "data:," ? "" : imgURI;
  });
}

export async function generateChartsCategory() {
  let list_img_chart = [];
  let response, response2;
  let list_score = getAllNameScoreClusters();
  for (let i = 0; i < list_score.length; i++) {
    let optionsclusterScoreCategory = getOptionsClusterScoreCategory(ListNameScores[i]);
    optionsclusterScoreCategory.series = getSeriesScores(ListNameScores[i]);
    response = await Promise.all([generateChart(optionsclusterScoreCategory)]);
    list_img_chart.push(...response);
  }
  for (let i = 0; i < list_name_Clusters.length; i++) {
    let nameCluster = list_name_Clusters[i];
    let optionsScoreClusterCategory = getOptionsScoreClusters(nameCluster);

    optionsScoreClusterCategory.series = getSeriesScoreClusters(nameCluster);
    optionsScoreClusterCategory.dataLabels.enabled = true;

    response2 = await Promise.all([generateChart(optionsScoreClusterCategory)]);
    list_img_chart.push(...response2);
  }
  return list_img_chart;
}

export async function generateChartsCluster() {
  let list_img_chart = [];
  let response;
  let namesClusters = getAllClusters();
  for (let i = 0; i < namesClusters.length; i++) {
    let nameCluster = namesClusters[i];
    let optionscluster = getOptionsClusters(nameCluster);
    optionscluster.series = getSeriesClusters(nameCluster);
    optionscluster.title.text = nameCluster;
    response = await Promise.all([generateChart(optionscluster)]);
    list_img_chart.push(...response);
  }
  return list_img_chart;
}

export function getOptionsClusterCategory(nameTitle) {
  let options = getCopy(chartOptionsClusterCategory.value);
  options.xaxis.categories = getAllClusters();
  options.xaxis.labels = {
    formatter: function (val) {
      return val + "%";
    },
  };
  options.title.text = nameTitle;
  return options;
}
export function getOptionsClusterScoreCategory(nameTitle) {
  let options = getCopy(chartOptionsClusterScoreCategory.value);
  // options.xaxis.labels = {
  //   formatter: function (val) {
  //     return val + "%";
  //   },
  // };
  options.title.text = nameTitle;
  return options;
}

export function getOptionsScoreClusters(nameCluster) {
  let options = getCopy(chartOptionsClusterCategory.value);
  options.xaxis.categories = getAllNameScoreClusters();
  // options.xaxis.labels = {
  //   formatter: function (val) {
  //     return val + "%";
  //   },
  // };
  options.plotOptions.bar = { ...options.plotOptions.bar};
  options.title.text = nameCluster + "  - Scores";
  options.legend = { show: false };

  return options;
}


export function getOptionsClusters(namecluster) {
  let options = getCopy(optionsChartClusters.value);
  options.xaxis.categories = getCategoriesCluster();
  options.plotOptions.bar = { ...options.plotOptions.bar };
  /*
  options.colors = options.xaxis.categories.map((category, i) => {
    if (i < 2) return colorsCluster[0];
    else if (i < 6) return colorsCluster[1];
    else if (i < 10) return colorsCluster[2];
    else return colorsCluster[3];
  });*/
  options.stroke = {
    show: false,
  }
  options.legend = { show: false };
  options.xaxis.labels = {
    formatter: function (val) {
      return val + "%";
    },
  };
  options.dataLabels = {
    enabled: true,
    formatter: function (val) {
      return val + "%";
    },
  };
  return options;
}

/** No se usa **/
export function getOptionsStepClusters(step) {
  options.xaxis.categories = getCategories(step);
  options.xaxis.labels = {
    formatter: function (val) {
      return val + "%";
    },
  };
  return options;
}
