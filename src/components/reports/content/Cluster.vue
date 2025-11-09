<script setup>
import { ref } from 'vue';
import { getAllClusters } from "@/modules/utils.js";
import DashboardCluster from "@/components/reports/content/cluster/DashboardCluster.vue";

const activePanel = ref([]);
const listClusters = getAllClusters(); 

</script>

<template>
  <div>
    <p class="ml-9 mt-8 w-75">
      This page shows the assessment metrics of the Input Data assessment for the individual data 
      cluster that are part of the MSP Data Framework (MSPdF). Thus, the following graphs are each 
      specific for the different MSPdF data clusters (Marine and coastal environments, Marine and 
      coastal conservation and designated sites, Oceanographic characteristics and climate, Coastal 
      Land Use & Planning, Maritime Activities and Planning, Socio-economic information, Governance 
      information).
      <br/>
      For each cluster, the first graph shows the summarized results per analyses category and the 
      second graph details the results for each of the assessed inquiry. 
    </p>
  <v-expansion-panels class="panels panels_report" v-model="activePanel">
    <v-expansion-panel v-for="(cluster, index) in listClusters" :key="index" :value="cluster" class="panel_block panel_report" style="border-radius: 10px;"
    >
      <template #title>
        <div class="title_block">
          <h3 class="title">{{ cluster }}</h3>
          <v-divider></v-divider>
        </div>
      </template>
      <v-expansion-panel-text>
        <div class="content_block">
          <v-container class="item_activity">
            <DashboardCluster :activeCluster="cluster" />
          </v-container>
        </div>
      </v-expansion-panel-text>
      <v-spacer></v-spacer>
    </v-expansion-panel>
  </v-expansion-panels>
  </div>
</template>

<style scoped>
</style>