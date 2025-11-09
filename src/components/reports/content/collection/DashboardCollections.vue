<script setup>
import { ref, computed } from "vue";
import { listValues } from "@/variables/store.js";
import {
  getValuesItem1,
  getValuesItem2,
} from "@/modules/listValues/utilsListValues.js";
import { useDataStore } from "@/stores/useDataStore";
import { useRoute } from "vue-router";

const props = defineProps({
  activeList: String,
  mode: Boolean,
});

const search = ref("");
const route = useRoute();
const dataStore = useDataStore();
const expandedPanels = ref([]);

const templateItem = {
  name: "",
  "Highly/Moderately relevant and used with MSP process": false,
  "Relevant data set with adequate transparency (high FAIR score)": false,
  "Relevant data set and with an adequate spatial coverage for MSP": false,
  "Relevant data set and with an adequate spatial resolution for MSP": false,
  "Relevant data set and fulfilling monitoring & evaluation requirements with adequate temporal coverage": false,
  "Relevant data set with sufficient curacy and consistency": false,
};

const templateItem2 = {
  name: "",
  "Relevant for MSP, but not used, as not available": false,
  "Relevant for MSP, not used, but available": false,
  "Relevant for MSP, but not findable": true,
  "Relevant for MSP, but not available": true,
  "Relevant for MSP, but not interoperable": true,
  "Relevant for MSP, but not adequate spatial coverage ": true,
  "Relevant for MSP, but not adequate spatial resolution": true,
  "Relevant for MSP, but not adequate temporal coverage": true,
  "Relevant for MSP, but not adequate temporal resolution": true,
  "Relevant for MSP, but inadequate accuracy": true,
  "Relevant for MSP, but inadequate consistency": true,
  "Relevant for MSP not fulfilling monitoring requirements (temporal coverage, availability, transparency and quality)": true,
};

const generateItems = () => {
  const resultCollections = [];
  const resultGeneral = [];
  const resultGeneralKeys = new Set();

  const filteredCollections = dataStore.collections.filter(
    (collection) =>
      collection.analysisIds &&
      collection.analysisIds.includes(route.query.analysis)
  );

  filteredCollections.forEach((collection) => {
    const collectionItems = [];

    Object.keys(listValues.value).forEach((keyParameter) => {
      let values =
        props.activeList === "List 1"
          ? getValuesItem1(keyParameter, collection.name)
          : getValuesItem2(keyParameter, collection.name);

      collectionItems.push({
        name: keyParameter,
        ...values,
      });

      if (!resultGeneralKeys.has(keyParameter)) {
        resultGeneralKeys.add(keyParameter);
        resultGeneral.push({
          name: keyParameter,
          ...values,
        });
      }
    });

    resultCollections.push({
      collectionName: collection.name,
      items: collectionItems,
    });
  });

  return { resultCollections, resultGeneral };
};

const generateHeaders = () => {
  let data = props.activeList == "List 1" ? templateItem : templateItem2;
  if (data.length === 0) return [];
  return Object.keys(data).map((key) => ({
    text: key,
    value: key,
  }));
};
const headers = computed(() => generateHeaders());

const activeItemsData = computed(() => generateItems());
const activeItems = computed(() => activeItemsData.value.resultCollections);
const activeItemsWithoutCollections = computed(
  () => activeItemsData.value.resultGeneral
);

const getItemIcon = (items, itemName, headerValue) => {
  const itemCol = items.find((i) => i.name === itemName);
  return itemCol && itemCol[headerValue]
    ? "mdi-check-circle"
    : "mdi-close-circle";
};

const getItemColor = (items, itemName, headerValue) => {
  const itemCol = items.find((i) => i.name === itemName);
  return itemCol && itemCol[headerValue] ? "green" : "red";
};

const openAndScrollToSection = (index, sectionId) => {
  if (!expandedPanels.value.includes(index)) {
    expandedPanels.value.push(index);
  }
  const sectionElement = document.getElementById(`section-${sectionId}`);

  if (sectionElement) {
    sectionElement.scrollIntoView({
      behavior: "smooth",
    });
  }
};
</script>

<template>
  <p class="description_list" v-if="props.activeList == 'List 1'">
    These report pages collect the assessment metrics used to provide the
    evaluation results for the MSP data and area for which you have filled in
    the previous forms organized by 4 Categories and 7 Data Framework
    Clusters.<br />
    Following are presented the different assessment lists for each Cluster’s
    datasets that are relevant for the MSP process and have the specific
    characteristics:
  </p>
  <p class="description_list" v-else>
    These report pages collect the assessment metrics used to provide the
    evaluation results for the MSP data and area for which you have filled in
    the previous forms organized by 4 Categories and 7 Data Framework
    Clusters.<br />
    Following are presented the different assessment lists for each Cluster’s
    datasets that are relevant for the MSP process and have the specific
    characteristics:
  </p>
  <div class="index-container" v-if="props.mode">
    <h3>Table of contents</h3>
    <ul>
      <li
        v-for="(header, index) in headers.slice(1)"
        :key="index"
        class="index-item"
      >
        <a
          href="javascript:void(0)"
          @click="openAndScrollToSection(index, header.value)"
        >
          {{ header.text }}
        </a>
      </li>
    </ul>
  </div>
  <v-card v-if="!props.mode" flat>
    <v-card-title class="d-flex align-right pe-2 mb-5">
      <v-spacer class="w-75"></v-spacer>
      <v-text-field
        v-model="search"
        density="compact"
        label="Search"
        prepend-inner-icon="mdi-magnify"
        variant="solo-filled"
        flat
        hide-details
        single-line
        class="w-25"
      ></v-text-field>
    </v-card-title>
    <v-divider></v-divider>
    <v-data-table
      v-model:search="search"
      :items="activeItemsWithoutCollections"
      :header="headers"
      height="600px"
      fixed-header
      fixed-footer
    >
      <template v-slot:headers="{ columns, isSorted, getSortIcon, toggleSort }">
        <tr class="header_tr">
          <template v-for="column in columns" :key="column.key">
            <td>
              <span
                class="mr-2 cursor-pointer"
                @click="() => toggleSort(column)"
              >
                {{ column.title }}
              </span>
              <v-icon
                class="btn_info_table"
                color="grey"
                icon="mdi-information"
              ></v-icon>
              <template v-if="isSorted(column)">
                <v-icon :icon="getSortIcon(column)"></v-icon>
              </template>
            </td>
          </template>
        </tr>
      </template>
      <template v-slot:item.name="{ item }">
        <div class="nameParameter">{{ item.name }}</div>
      </template>
      <template
        v-for="header in headers.slice(1)"
        v-slot:[`item.${header.value}`]="{ item }"
      >
      <div class="d-flex flex-wrap justify-center">
        <div v-for="collection in activeItems">
          <v-icon
            :icon="getItemIcon(collection.items, item.name, header.value)"
            size="small"
            :color="getItemColor(collection.items, item.name, header.value)"
            v-tooltip="collection.collectionName"
          >
            <!--              {{ item[header.value] ? '' : 'Out' }}-->
          </v-icon>
        </div>
      </div>
      </template>
    </v-data-table>
  </v-card>

  <v-expansion-panels
    v-else
    class="panels panels_report"
    v-model="expandedPanels"
    multiple
  >
    <v-expansion-panel
      v-for="(name_list, i) in headers.slice(1)"
      :key="i"
      class="panel_block panel_report"
      :id="`section-${name_list.value}`"
      style="
        border-top-left-radius: 10px !important;
        border-top-right-radius: 10px !important;
        border-bottom-left-radius: 10px !important;
        border-bottom-right-radius: 10px !important;
      "
    >
      <template #title>
        <div class="title_block">
          <h3 class="title">{{ name_list.text }}</h3>
          <v-divider></v-divider>
        </div>
      </template>
      <v-expansion-panel-text>
        <div class="content_block">
          <v-container class="item_activity">
            <template
              :key="`collection-${collection.collectionName}`"
              v-for="collection in activeItems"
            >
              <div
                v-if="collection.items.some((item) => item[name_list.value])"
                class="collection_block"
              >
                <h4 class="collection-title">
                  {{ collection.collectionName }}
                </h4>
                <v-divider class="collection_divider"></v-divider>
                <ul>
                  <template v-for="(item, i) in collection.items"
                    ><li v-if="item[name_list.value]">
                      {{ item.name }}
                    </li></template
                  >
                </ul>
              </div>
            </template>
          </v-container>
        </div>
      </v-expansion-panel-text>
      <v-spacer></v-spacer>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<style scoped>
.nameParameter {
  font-weight: bold;
}

.btn_info_table {
  float: right;
}

.header_tr {
  background-color: white;
}
.description_list {
  width: 90%;
  margin: 1.5% 2.5% auto;
}

.index-container {
  background-color: #f9f9f9;
  margin-top: 20px;
  padding: 10px;
  border: 1px solid #ddd;
  margin-bottom: 15px;
  border-radius: 10px;
}

.index-container ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.index-container ul li {
  margin: 5px 0;
}

.index-container ul li a {
  color: #007bff;
  text-decoration: none;
  cursor: pointer;
}

.index-container ul li a:hover {
  text-decoration: underline;
}

.collection_block {
  margin-bottom: 20px;
  padding: 16px;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.collection_title {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.collection_divider {
  margin: 8px 0;
  border-top: 1px solid #ccc;
}

ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}

li {
  margin-bottom: 8px;
  font-size: 16px;
  color: #555;
}

li:last-child {
  margin-bottom: 0;
}
</style>
