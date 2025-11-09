<script setup>
import { onBeforeMount, ref } from "vue";
import {
  getOptionsClusters,
  getOptionsScoreClusters,
} from "@/modules/Charts.js";
import {
  getSeriesClusters,
  getSeriesScoreClusters,
} from "@/modules/SeriesCharts.js";
import { scoreGlobal } from "@/variables/store";
import { getInverseNameSeries } from "@/modules/utilsCharts";

const props = defineProps({
  activeCluster: String,
});

const transformScoreGlobal = (scoreGlobal) => {
  const transformed = {};
  Object.keys(scoreGlobal).forEach((tab) => {
    transformed[tab] = {};
    Object.keys(scoreGlobal[tab]).forEach((cluster) => {
      transformed[tab][cluster] = [];

      Object.keys(scoreGlobal[tab][cluster]).forEach((descriptor) => {
        const descriptorData = scoreGlobal[tab][cluster][descriptor];

        Object.keys(descriptorData).forEach((category) => {
          transformed[tab][cluster].push({
            descriptor,
            category,
            value: descriptorData[category],
          });
        });
      });
    });
  });

  return transformed;
};

onBeforeMount(() => {
  transformedScoreGlobal.value = transformScoreGlobal(scoreGlobal.value);
});

const selectedTab = ref("Relevance");

const transformedScoreGlobal = ref({});
const width = { score: 450, rest: 550 };
const height = { score: 550, rest: 850 };

const getTabs = () => {
  return Object.keys(transformedScoreGlobal.value);
};

const getCategoriesForTabAndCluster = (tab) => {
  return (
    transformedScoreGlobal.value[tab]?.[
      getInverseNameSeries(props.activeCluster)
    ] || []
  );
};

const getCollectionsForTabAndCluster = (tab) => {
  const items =
    transformedScoreGlobal.value[tab]?.[
      getInverseNameSeries(props.activeCluster)
    ] || [];
  const collections = new Set();

  items.forEach((item) => {
    Object.keys(item.value).forEach((collection) =>
      collections.add(collection)
    );
  });

  return Array.from(collections);
};

const formatAsPercentage = (value) => {
  return `${(value * 100).toFixed(2)}%`;
};
</script>

<template>
  <v-row class="row_first">
    <v-container class="content_score">
      <v-row class="row sparkboxes">
        <v-col class="v-col-5">
          <div class="box shadow boxChartCluster">
            <apexchart :width="width.score" :height="height.rest" type="bar"
              :options="getOptionsScoreClusters(getInverseNameSeries(props.activeCluster))"
              :series="getSeriesScoreClusters(getInverseNameSeries(props.activeCluster))"
            ></apexchart>
          </div>
        </v-col>
      </v-row>
    </v-container>
    <v-container class="content_chart">
      <v-row class="row sparkboxes">
        <v-col class="v-col-5">
          <div class="box shadow boxChartCluster">
            <apexchart :height="height.rest" :width="width.score" ref="barChart" type="bar"
              :options="getOptionsClusters(props.activeCluster)"
              :series="getSeriesClusters(props.activeCluster)"
            />
          </div>
        </v-col>
      </v-row>
    </v-container>

    <div class="d-flex flex-column justify-center w-100">
      <v-tabs v-model="selectedTab" class="mt-4">
        <v-tab v-for="(tab, index) in getTabs()" :key="index">{{ tab }}</v-tab>
      </v-tabs>

      <v-tabs-window v-model="selectedTab">
        <v-tabs-window-item v-for="(tab, index) in getTabs()" :key="index">
          <v-card flat>
            <v-data-table
              :headers="[
                { title: 'Descriptor', align: 'start', key: 'descriptor' },
                { title: 'Category', key: 'category' },
                ...getCollectionsForTabAndCluster(tab).map((collection) => ({
                  title: collection,
                  key: collection,
                })),
              ]"
              :items="getCategoriesForTabAndCluster(tab)"
              item-key="category"
            >
              <template v-slot:item="props">
                <tr>
                  <td>{{ props.item.descriptor }}</td>
                  <td>{{ props.item.category }}</td>
                  <td
                    v-for="collection in getCollectionsForTabAndCluster(tab)"
                    :key="collection"
                  >
                    {{ formatAsPercentage(props.item.value[collection]) }}
                  </td>
                </tr>
              </template>
            </v-data-table>
          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </v-row>
</template>

<style scoped>
.content-area {
  max-width: 1280px;
  margin: 0 auto;
}
.row_first {
  display: flex;
}
.content_chart,
.content_score {
  width: 50%;
  margin: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.column {
  max-width: 50%;
  display: flex;
}
.box {
  background-color: white;
  padding: 0 20px 25px;
}
.shadow {
  box-shadow: 0 1px 15px rgba(69, 65, 78, 0.08);
}
.sparkboxes {
  align-items: center;
  align-content: center;
}
.sparkboxes .box {
  padding-top: 0;
  padding-bottom: 10px;
  /*text-shadow: 0 1px 1px #666;*/
  box-shadow: 0 1px 15px rgba(69, 65, 78, 0.08);
  position: relative;
  border-radius: 5px;
  width: fit-content;
}
.boxChartCluster {
  padding: 25px 25px 12.5px;
}
.box .details {
  color: #127583;
}
.sparkboxes .box .details {
  position: static;
  transform: scale(0.7) translate(-35px, 20px);
  margin: 0 0 5%;
  font-size: 16px;
  text-transform: initial;
  height: 70px;
  width: 225px;
}
.sparkboxes .box .details h1 {
  text-align: center;
  transform: translate(-22px, 20px);
}
.sparkboxes .box .details h3 {
  height: 75px;
}
.sparkboxes strong {
  position: relative;
  z-index: 3;
  top: -8px;
  color: #fff;
}
.sparkboxes .boxchart {
  border-image-slice: 1;
  background-color: white;
  width: 200px;
  height: 150px;
}
.sparkboxes .box2 {
  background-image: linear-gradient(135deg, #2afadf 10%, #4c83ff 100%);
}
.sparkboxes .box3 {
  background-image: linear-gradient(135deg, #ffd3a5 10%, #fd6585 100%);
}
.sparkboxes .box4 {
  background-image: linear-gradient(135deg, #ee9ae5 10%, #5961f9 100%);
}
#chart-type-select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  text-indent: 1px;
  text-overflow: "";
  width: 20px;
  height: 20px;
  border: none;
  background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="black" stroke-width="2" d="M2,7 L12,17 L22,7"/></svg>')
    no-repeat right center;
  background-color: transparent;
}
#defa {
  display: none;
}
</style>
