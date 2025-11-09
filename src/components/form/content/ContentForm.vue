<script setup>
import {computed, ref, watch, onMounted, toRaw, nextTick} from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ContentCluster from "@/components/form/content/ContentCluster.vue";
import AlertInfo from "@/components/utils/AlertInfo.vue";

import { values, currentCollection, shared } from '@/variables/store.js'
import {getCopy, getKey} from "../../../modules/utils.js";
import {checkClusterValues, checkQuestionsStepValues} from "../../../modules/ValuesValue.js";
import { update } from '@/services/collectionService';
import { useAuthStore } from '@/stores/authStore';
import { ListNameClusters, ListCodeClusters } from "@/variables/clusters.js";
import { useValuesStore } from '@/stores/ValuesStore.js';
import { useSaveValuesStore } from '@/stores/SaveValuesStore';
import { useDataStore } from '@/stores/useDataStore';
const authStore = useAuthStore();
const valuesStore = useValuesStore();
const dataStore = useDataStore();
const saveValuesStore = useSaveValuesStore();
const route = useRoute();
const router = useRouter();
const active_cluster = ref(ListNameClusters[0]);

// Estado para el alert de cluster sin completar
const showClusterWarning = ref(false);
const warningClusterName = ref('');

const resetClusterActive=()=>{
  active_cluster.value=ListNameClusters[0];
}

// Función para verificar si el cluster necesita completar Step 1
const checkClusterNeedsStep1 = (clusterName, currentStep) => {
  if (currentStep === 'Relevance') return false; // Ya está en Step 1
  
  // Verificar si el cluster tiene valores en Step 1 (Relevance)
  const clusterData = valuesStore.list_tables_clusters[clusterName];
  if (!clusterData) return true;
  
  // Verificar si el cluster tiene algún valor > 0 en la primera columna (Relevance) de cualquier colección
  const hasRelevanceData = clusterData.table.some(row => {
    if (!row[0]) return false;
    // Verificar todas las colecciones en esta celda
    return Object.values(row[0]).some(value => value && value > 0);
  });
  
  return !hasRelevanceData;
};

// Handler para botón "Go to Step 1"
const goToStep1 = () => {
  const currentQuery = router.currentRoute.value.query;
  
  // Navigate to Relevance first
  router.push({ 
    name: 'Relevance', 
    query: currentQuery
  }).then(() => {
    showClusterWarning.value = false;
    
    nextTick(() => {
      active_cluster.value = warningClusterName.value;
    });
  }).catch(error => {
    console.error('Error navigating to Step 1:', error);
    // Keep the warning open if navigation failed
  });
};

const handleClickCluster=(i)=>{
  const newClusterName = ListNameClusters[i];
  active_cluster.value = newClusterName;
  
  // Verificar si el cluster necesita completar Step 1
  if (checkClusterNeedsStep1(newClusterName, route.name)) {
    warningClusterName.value = newClusterName;
    showClusterWarning.value = true;
  }
}
// const processing=(tokenStep,data)=>{
//   // console.log('Cluster: -----', data);
//   // console.log('Values: -----', values.value);
//   let nameStep=getKey(data)[0]
//   let nameCluster=getKey(data[nameStep])[0];
//   let tokenCluster=checkClusterValues(nameStep, nameCluster);
//   let copy=getCopy(data)
//   if(tokenStep && !tokenCluster){
//     values.value[nameStep]={...getCopy(values.value[nameStep]), ...copy[nameStep]};
//     // values.value={...getCopy(values.value), ...copy}
//   }else if(tokenCluster){
//     values.value[nameStep][nameCluster]=copy[nameStep][nameCluster];
//   }
// }

const checkDisableEdit = () => {
  if (!shared.value) return false;
  if (shared.value.mode == "read" && authStore.user.uid != shared.value.owner) return true;
  return false;
};

const setCluster= async (nameCluster)=> {
  // let tokenStep=checkQuestionsStepValues(getKey(data));
  // if(!tokenStep) {
  //   values.value={...getCopy(values.value),...getCopy(data)};
  // }else{
  //   processing(tokenStep,data);
  // }
  if(authStore.isLoggedIn && !checkDisableEdit()){
    let nameCollection = dataStore.getInfoCollection(currentCollection.value).name;
    valuesStore.calculateValuesAutomaticForReport();
    saveValuesStore.convertDateFromMatrix(toRaw(valuesStore.list_tables_clusters), nameCollection);
    if(Object.keys(saveValuesStore.list_collections[nameCollection]).length>0) await update(currentCollection.value,saveValuesStore.list_collections[nameCollection]);
  }
}
watch(()=>route.name, (newRouteName, oldRouteName) => {
  if(newRouteName == 'Results'){
    resetClusterActive();
  } else {
    // Solo verificar si no venimos de una navegación automática del botón "Go to Step 1"
    // y si realmente cambió la ruta (no es la carga inicial)
    if (oldRouteName && newRouteName !== 'Relevance' && checkClusterNeedsStep1(active_cluster.value, newRouteName)) {
      warningClusterName.value = active_cluster.value;
      showClusterWarning.value = true;
    }
  }
}, {immediate: false})

const disabledTabs = computed(() => {
  return ListNameClusters.map((cluster) => {
    if (route.name === 'Relevance') {
      return false;
    } else {
      return values.value.Relevance && !values.value.Relevance[cluster];
    }
  });
});

</script>

<template>
  <v-card class="nav_cluster" v-if="route.name != 'Results'">
    <v-tabs center-active active-class="tab_active" class="form-tabs">
      <v-tab @click="handleClickCluster(index)" v-for="(cluster, index) in ListNameClusters" class="tab" :key="index" color="white" 
        :disabled="disabledTabs[index]">{{ cluster }}
      </v-tab>
    </v-tabs>
  </v-card>
  <ContentCluster @updateCluster="setCluster" :activeCluster="active_cluster"></ContentCluster>
  
  <!-- Alert para cluster sin completar Step 1 -->
  <AlertInfo 
    v-if="showClusterWarning"
    :showAlert="showClusterWarning"
    type="Information"
    title="Cluster Not Started"
    :message="`The cluster '${warningClusterName}' has not been started in Step 1 (Relevance for MSP). You need to complete Step 1 before proceeding to other steps.`"
    :showActionButton="true"
    actionButtonText="Go to Step 1"
    actionButtonColor="var(--color-btn-dark-blue)"
    @close="showClusterWarning = false"
    @action="goToStep1"
  />
</template>

<style scoped>
.nav_cluster{
  margin: 1.5% 0%;
}
.tab[aria-selected="true"] {
  background-color: var(--color-btn-dark-blue);
}
.tab {
  text-transform: initial !important;
  background: #ddd;
  border-radius: 10px 10px 0px 0px !important;
  margin: 0.5px;
}
</style>