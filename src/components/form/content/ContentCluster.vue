<script setup>
import { clusters, ListAllQuestions, ListAllActivity, ListAutomaticQuestions, ListQuestions, topicsRouteQuestions, ListCodeClusters, ListClusterActivity } from "@/variables/clusters.js";
import { onMounted, onUnmounted, ref, watch, computed, toRaw, nextTick } from "vue";
import { useRoute } from "vue-router";
import Results from "@/components/form/content/Results.vue";
import {getReusable, getCompleteness } from "@/rules/rules.js";
import {checkStepValues,getValuesClusterValues} from "@/modules/ValuesValue.js";
import { currentCollection, inputValues } from "@/variables/store.js";
import { btn_info_ask } from "../../../variables/helps.js";
import { useInputFocusLegend } from "@/stores/legendFocusStore.js";
import { shared } from "@/variables/store.js";
import { useAuthStore } from "@/stores/authStore";
import { useValuesStore } from "@/stores/ValuesStore.js";
import { useLoadingStore } from "@/stores/loadingStore.js";
import { useScrollCategoryStore } from "@/stores/scrollCategoryStore";
const props = defineProps({
  activeCluster: String,
});
const emit = defineEmits(["updateCluster"]);

const loadingStore = useLoadingStore();
const legendInput = useInputFocusLegend();
const valuesStore= useValuesStore();
const scrollCategoryStore = useScrollCategoryStore();
const authStore = useAuthStore();

const route = useRoute();

const codeCluster=ref('Cluster-1')
const table=computed(()=>{
  if(valuesStore.list_tables_clusters[props.activeCluster]){
    return valuesStore.list_tables_clusters[props.activeCluster].table;
  }
  return [];
});
const nameCollection=computed(()=>{
  if(valuesStore.list_tables_clusters[props.activeCluster]){
    return valuesStore.list_tables_clusters[props.activeCluster].nameCollection.find((item) => item !== currentCollection.value);
  }
  return '';
});

const resetScrollRef = ref(null);
const tokenInit = ref(false);
const windowWidth = ref(window.innerWidth);

const isDevelopment = computed(() => {
  return (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  );
});

const fillAllInputs = (value) => {
  if (!isDevelopment.value) return;
  valuesStore.initializeCollectionDevelop(nameCollection.value, value);
};

const checkDisable = (iActivity, iQuestion) => {
  if (checkDisableEdit()) return true;
  if(iQuestion === 0 && route.name==='Relevance') return false;
  return valuesStore.getFilterRelevanceByActivity(props.activeCluster, iActivity, nameCollection.value, route.name);
};

const checkDisableEdit = () => {
  if (!shared.value) return false;
  if (shared.value.mode == "read" && authStore.user.uid != shared.value.owner)
    return true;
  return false;
};

// const getTitleBlock = () => clusters[props.active].map((item) => item.title);

const checkInput = (indexColumn, step) => {
  if (step === "Fair" && indexColumn === 3) return false;
  if (step === "SDQF" && indexColumn === 0) return false;
  return true;
};

const calculateMean = () => {
  if (route.name !== topicsRouteQuestions[1] && route.name !== topicsRouteQuestions[2]) return;
  let tablecluster=toRaw(valuesStore.list_tables_clusters[props.activeCluster].table);
  for (let i = 0; i < tablecluster.length; i++) {
    // for (let j = 0; j < tablecluster[i].length; j++) {
      if (route.name === topicsRouteQuestions[1]) {
        getReusable(valuesStore, props.activeCluster,i, nameCollection.value);
        // inputValues.value[route.name][props.active][block.title][activity][
        //   ListQuestions[route.name][3]
        // ] = res;
      } else if (route.name === topicsRouteQuestions[2]) {
        getCompleteness(valuesStore,props.activeCluster,i, nameCollection.value);
        // inputValues.value[route.name][props.active][block.title][activity][
        //   ListQuestions[route.name][0]
        // ] = res;
      }
    // }
  }
};

const saveClusterBD = () => {
  emit("updateCluster", props.activeCluster);
};

const updateWindowWidth = () => {
  windowWidth.value = window.innerWidth;
};

const getColumnSize = () => {
  return route.name !== "Relevance" && route.name !== "SDQF"
    ? windowWidth.value < 1440
      ? ""
      : "2.5"
    : windowWidth.value < 1440
    ? ""
    : "2";
};

const getColumnsSizeLabel = () => {
  return route.name !== "Relevance" && route.name !== "SDQF"
    ? windowWidth.value < 1440
      ? ""
      : "3"
    : windowWidth.value < 1440
    ? ""
    : "4";
};
const getIndexCheck = (step) =>{
  if(step === topicsRouteQuestions[0]) return 12;  // Relevance for MSP - Don't know/Check later
  else if(step === topicsRouteQuestions[1]) return 13;  // FAIR - Don't know/Check later  
  else if(step === topicsRouteQuestions[2]) return 14;  // Spatial and temporal coverage & resolution - Don't know/Check later
  else return 15;  // SDQF - Don't know/Check later
}
const getIndexActivity = (activity) => {
  let i= ListClusterActivity[codeCluster.value].findIndex((item) => item === activity);
  return i;
};
const onFocus = (e, nameQuestion, number) => {
  if (e) {
    legendInput.setFocusedInput(nameQuestion);
    onChange(number);
  }
};
const onChange = (number) => {
  legendInput.setInputValue(number);
};
const changeCheck = (e, iActivity, index) => {
  console.log("changeCheck", e, iActivity, index);
  table.value[iActivity][index][nameCollection.value]=e.target.checked;
 
};
const onlyInteger = (e) => {
  const input=e.target;
  const selectionStart = input.selectionStart
  const selectionEnd = input.selectionEnd
  const nextValue =
    input.value.substring(0, selectionStart) +
    (e.data ?? "") +
    input.value.substring(selectionEnd)
  if (nextValue === "") return
  if(!/^[0-3]$/.test(nextValue))  e.preventDefault();
};
onMounted(() => {
  window.addEventListener("resize", updateWindowWidth);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateWindowWidth);
});

watch(
  [() => route.name, () => props.activeCluster], () => {
    if (tokenInit.value ) {
          saveClusterBD()
    }
    tokenInit.value = true;
    loadingStore.setLoading(false);
  },
{ immediate: true });

watch(table, calculateMean, { deep: true });

watch(resetScrollRef, (newRef) => {
  if (newRef) {
    scrollCategoryStore.setScrollRef(resetScrollRef.value);
  }
});

watch(()=>props.activeCluster, (newValue) => {
  if(newValue){
    codeCluster.value= Object.keys(ListCodeClusters.find((item) => Object.values(item)[0] === newValue))[0];
  }
});
</script>

<template>
  <Results v-if="route.name === 'Results'"></Results>
  <div v-else class="content_cluster">
    <v-row class="content_names" no-gutters>
      <v-col :cols="getColumnsSizeLabel()">
        <label class="pa-2 ma-2 label_name"></label>
      </v-col>
      <v-col
        v-for="(column, index) in ListQuestions[route.name]"
        :cols="getColumnSize()"
        class="cells_name_columns"
        :key="index"
      >
        <v-col class="names_activities">
          <label class="pa-2 ma-2 label_name">{{ column }}</label>

          <v-tooltip>
            <template v-slot:activator="{ props }">
              <v-icon
                color="grey"
                icon="mdi-information"
                v-bind="props"
              ></v-icon>
            </template>
            <div class="content_msg">
              <span v-for="e in btn_info_ask[column]" :key="e"
                >{{ e }}<br
              /></span>
            </div>
          </v-tooltip>
        </v-col>
        <h4 v-if=" ListAutomaticQuestions.includes(column)" class="automatic_field" >
          <pre>*</pre>
          Automatic calculation
        </h4>
      </v-col>
      <v-col :cols="getColumnSize()" class="cells_name_columns">
        <v-col class="names_activities">
          <label class="pa-2 ma-2 label_name">Don't know / Check later</label>

          <v-tooltip>
            <template v-slot:activator="{ props }">
              <v-icon
                color="grey"
                icon="mdi-information"
                v-bind="props"
              ></v-icon>
            </template>
            <div class="content_msg">
              <span>
                Mark this checkbox if you are unsure about your answer or need
                to review it later.
              </span>
            </div>
          </v-tooltip>
        </v-col>
      </v-col>
    </v-row>
    <div v-if="table.length>0" class="content_ask" ref="resetScrollRef">
      <template v-for="(block, index) in clusters[props.activeCluster]" :key="index">
        <v-row v-for="(activity, iRow) in block.activities" :key="iRow" class="content_names" style="width: 100%" no-gutters >
          <v-col :cols="getColumnsSizeLabel()" class="names_activities names">
            <h4 v-if="iRow === 0" class="title title_descriptor">
              {{ block.title }}
              {{ block.title.includes(activity) ? "" : " - " }}
            </h4>
            <label class="pa-2 ma-2 label_name">{{
              block.title.includes(activity) ? "" : activity
            }}</label>
            <!--              <v-icon color="grey" icon="mdi-information"></v-icon>-->
          </v-col>
          <v-col v-for="(column, j) in ListQuestions[route.name]" :key="j" :cols="getColumnSize()" class="cell_input_number"> 
            <v-number-input v-if="checkInput(j, route.name)"
              :reverse="false" class="selected" controlVariant="default"  inset :min="0" :max="3" :step="1"
              @beforeinput="onlyInteger"
              v-model="table[getIndexActivity(activity)][ListAllQuestions.indexOf(column)][nameCollection]"
              :disabled="checkDisable(getIndexActivity(activity), ListAllQuestions.indexOf(column))"
              @update:focused="
                (e) =>
                  onFocus( e, column, table[getIndexActivity(activity)][ListAllQuestions.indexOf(column)][nameCollection] )
              "
              @update:modelValue=" onChange(table[getIndexActivity(activity)][ListAllQuestions.indexOf(column)][nameCollection])"
              >
              <span v-if=" checkInput(j, route.name)&& j===0 &&
                      !checkDisable(getIndexActivity(activity), ListAllQuestions.indexOf(column)) && 
                      table[getIndexActivity(activity)][ListAllQuestions.indexOf(column)][nameCollection]<=1" class="asterisco_value">*</span>
            </v-number-input>
            <v-number-input v-else :reverse="false" class="selected disabled" controlVariant="default" inset hide-details
              v-model=" table[getIndexActivity(activity)][ListAllQuestions.indexOf(column)][nameCollection]"
              disabled
            >
            </v-number-input>

          </v-col>

          <v-col :cols="getColumnSize()" class="cell_checkbox">
            <v-checkbox 
              v-model="table[getIndexActivity(activity)][getIndexCheck(route.name)][nameCollection]"
              @change="(e)=>changeCheck(e,getIndexActivity(activity), getIndexCheck(route.name))"
              class="d-inline-flex" density="compact">
            </v-checkbox>
          </v-col>

        </v-row>
        <v-divider></v-divider>
      </template>
    </div>
    <div v-if="isDevelopment && !checkDisableEdit()" class="fill-buttons">
      <v-btn v-for="n in 4" :key="n" fab small color="#dd6d45" class="ma-2" @click="fillAllInputs(n - 1)" >
        {{ n - 1 }}
      </v-btn>
    </div>
  </div>
</template>

<style scoped>
.content_cluster {
  padding-left: 7.5%;
}
.names_activities {
  margin-top: 1.25%;
  text-align: end;
  display: flex;
  flex-direction: row;
  justify-content: center;
}
.names {
  justify-content: flex-end;
  padding: 0px 10px !important;
}
.label_name {
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  max-width: 80%;
  width: fit-content;
  display: inline-block;
  padding: 0 !important;
}
.selected {
  border-radius: 10px;
  width: 150px;
}
.content_block_scroll,
.content_ask {
  max-height: calc(100vh - 58vh);
  overflow-y: scroll;
}
.cells_name_columns {
  flex-direction: column;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.automatic_field {
  color: red;
  font-weight: normal;
  font-size: 12px;
  width: fit-content;
  display: flex;
  flex-direction: row;
}
.title_descriptor {
  margin-bottom: 3.5%;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
}
.cell_input_number {
  padding-left: 3% !important;
  padding-top: 1% !important;
}
.fill-buttons {
  position: fixed;
  top: 60px;
  right: 20px;
  display: flex;
  flex-direction: row;
  z-index: 1000;
}
.fill-buttons .v-btn {
  background-color: #000;
  color: #fff;
}
.cell_checkbox {
  padding-left: 3% !important;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.asterisco_value{
  color: red;
  font-weight: bold;
  font-size: 20px;
  position: absolute;
  margin-left: -10px;
  margin-top: 5px;
}
</style>
