<script setup>
import { useRoute } from "vue-router";
import { onBeforeMount, ref } from 'vue';
import { nameAllTopics, ListNameScores } from "@/variables/clusters.js";
import {
  getSeriesScoreClusters,
  getSeriesScores,
  setSeriesCategory,
  setSeriesScoreCategory
} from "@/modules/SeriesCharts.js";
import { getOptionsClusterScoreCategory, getOptionsScoreClusters} from "@/modules/Charts.js";
import {getNamesScore} from "@/modules/countRow.js";
import {getAllClusters} from "@/modules/utils.js";
import { getInverseNameSeries } from "@/modules/utilsCharts";

const route = useRoute();
const activePanel = ref([]);

const height=ref({heightChar:525, rest:550});
const width=ref({widthCharScore:425, score:450});
const namesScore=getNamesScore();
onBeforeMount(() => {
  if (namesScore.length !== 0) {
    setSeriesCategory();
    setSeriesScoreCategory();
  }
});
</script>

<template>

  <div class="content_category">
    <p class="ml-9 mt-8 w-75">
      This page shows the assessment metrics for each of the MSPdF data clusters and data topics. 
      <br/>
      Thus, you will find independent graphs for each of the assessment categories (Relevance & application, 
      FAIR transparency, Spatial & temporal coverage, and SDQF). Each of these bar graphs presents the results  
      for the 7 MSPdF data clusters (Marine and coastal environments, Marine and coastal conservation and 
      designated sites, Oceanographic characteristics and climate, Coastal Land Use & Planning, Maritime 
      Activities and Planning, Socio-economic information, Governance information).
      <br/>
      The resulting  percentage represents the proportion of data topics  positively assessed within  data 
      topics flagged as Relevant
    </p>
    <div  class="block_step" v-for="(step, i) in nameAllTopics" :key="i">
        <div class="title_block">
          <h3 class="title">{{ step }}</h3>
          <v-divider></v-divider>
        </div>
        <div>
          <v-container class="item_activity">
            <v-row no-gutters>
              <v-col>
              <apexchart :width="width.widthCharScore" :height="height.heightChar" type="bar" :options="getOptionsClusterScoreCategory(ListNameScores[i])" :series="getSeriesScores(ListNameScores[i])"></apexchart>
              </v-col>
            </v-row>
          </v-container>
        </div>
      <v-spacer></v-spacer>
    </div>
    <v-divider></v-divider>
    <div class="block_step" v-for="(nameCluster) in getAllClusters()" :key="nameCluster">
      <v-container class="item_activity">
        <v-row  no-gutters>
          <v-col>
            <apexchart :width="width.score" :height="height.rest" type="bar" :options="getOptionsScoreClusters(nameCluster)" :series="getSeriesScoreClusters(getInverseNameSeries(nameCluster))"></apexchart>
          </v-col>
        </v-row>
      </v-container>

    </div>
  </div>
</template>

<style scoped>
.content_category{
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
}
.block_step{
  margin: 2.5% auto;
  padding:1.5%;
}
</style>