<script setup>
import {ref, watch} from 'vue';
import Steps from "@/components/form/steps/Steps.vue";
import Header from "@/components/header/Header.vue";
import { useRouter } from "vue-router";
import AlertHelp from "@/components/help/AlertHelp.vue";
import LegendForm from "@/components/form/LegendForm.vue";
import {clusters, ListNameClusters, ListQuestions} from "@/variables/clusters.js";
import NewCollectionModal from "@/components/form/NewCollectionModal.vue";
import { selectedCollection } from "@/variables/store";
import { useLoadingStore } from '@/stores/loadingStore';
import { useScrollCategoryStore } from '@/stores/scrollCategoryStore';
import AlertInfo from '../utils/AlertInfo.vue';
import { useTutorialStore } from '@/stores/tutorialStore';

const loadingStore = useLoadingStore();
const scrollCategoryStore = useScrollCategoryStore();
const message_values=`In each input, you can respond with a range 
of values from 0 to 3. If you have a value equal to or less than 1, 
the remaining inputs for that parameter will automatically be set 
to 0, which is indicated with * to notify you of this.`;

const showAlert =ref(false);
const router=useRouter();
const steps = ref([
  { number: 1, name: 'Relevance for MSP', route:'Relevance', status: 'active' },
  { number: 2, name: 'FAIR',  route:'Fair', status: 'pending' },
  { number: 3, name: 'Spatial and temporal coverage & resolution', route:'Resolution and temporal', status: 'pending' },
  { number: 4, name: 'SDQF',  route:'SDQF',status: 'pending' },
  { number: 5, name: 'Results', route:'Results', status: 'pending' }
]);
const list_questions=ref([...ListQuestions.Relevance])
const showModal = ref(false);

const show = () =>{
  showModal.value=true;
}

const hideModal = () => {
  showModal.value = false;
};

const handleClick = (name) => {
  const currentQuery = router.currentRoute.value.query;
  router.push({ name: name, query: currentQuery });
}
const handleClickStep=(step)=>{
  let stepIndex;
  if (step && step.name !== undefined) {
    // Find step by name when clicking on specific step
    stepIndex = steps.value.findIndex((item) => item.name === step.name);
  } else {
    // For "Next Category" button, find next step based on current route
    const currentRouteName = router.currentRoute.value.name;
    const currentStepIndex = steps.value.findIndex((item) => item.route === currentRouteName);
    stepIndex = currentStepIndex + 1;
  }
  
  // Validate step index
  if (stepIndex < 0 || stepIndex >= steps.value.length) {
    return;
  }
  
  // Check if we're already on this step/route
  const targetRoute = steps.value[stepIndex].route;
  if (router.currentRoute.value.name === targetRoute) {
    return; // Already on this route, no need to navigate
  }
  
  loadingStore.setLoading(true);
  
  // Navigate to the step - let the watch handle the state updates
  handleClick(targetRoute);
}
const checkStepNow=()=>{
  return (steps.value.findIndex((item)=>item.name == 'Results' && item.status=='active') != -1)? false: true;
}
const checkPageReports=()=>{
  // return
  return true
};
const handleClickHelp=()=>{
  showAlert.value=!showAlert.value
}
const handleCloseHelp=()=>{
  showAlert.value=false
}
watch(()=>router.currentRoute.value.name, (newRouteName) => {
  loadingStore.setLoading(true);
  
  // Find the step that corresponds to the current route
  const stepIndex = steps.value.findIndex(step => step.route === newRouteName);
  
  if (stepIndex !== -1) {
    // Check if this step is already active
    const currentActiveIndex = steps.value.findIndex(step => step.status === 'active');
    
    if (currentActiveIndex !== stepIndex) {
      // Update steps: set current active to pending, then set new one to active
      if (currentActiveIndex !== -1) {
        steps.value[currentActiveIndex].status = 'pending';
      }
      steps.value[stepIndex].status = 'active';
      
      // Update questions list  
      list_questions.value = ListQuestions[newRouteName] || [];
      
      // Scroll to top when step changes
      scrollCategoryStore.scrollToTop();
    }
  }
  
  loadingStore.setLoading(false);
}, {immediate: true})

const showAlertClose=ref(true);
const handleCloseAlert=()=>{
  showAlertClose.value=false;
}
</script>
<template>
  <div>
    <Header></Header>
    <template v-if="selectedCollection">
        <Steps :steps="steps" @contentName="handleClickStep"></Steps>
        <router-view></router-view>
        <v-btn v-if="checkStepNow() && checkPageReports()" @click="handleClickStep" 
          class="ma-2 text-none btn btn_weight" id="btn_next" base-color="var(--color-btn-dark-blue)" 
          append-icon="mdi-arrow-right">
            Next Category
        </v-btn>
        <v-btn v-if="checkPageReports()" @click="handleClickHelp" class="ma-1" id="btn_help" color="#D76B42" icon="mdi-help"></v-btn>
        <AlertHelp :showAlert="showAlert" @close-alert="handleCloseHelp"></AlertHelp>
        <LegendForm  v-if="checkStepNow() && checkPageReports()" ></LegendForm>
    </template>
    <div class="not_found" v-else>
      <div>
        <span>Not available collection in this analysis</span>
      </div>
      <button @click="show" class="text-none btn btn_padding btn_weight btn-new-collection" append-icon="mdi-arrow-right">Create collection</button>
    </div>
 </div>
  <NewCollectionModal :showModal="showModal" @hide-modal="hideModal"/>
  <AlertInfo v-if="router.currentRoute.value.name !=='Results' && !useTutorialStore().tutorial" :title="'Information'" :message="message_values" :showAlert="showAlertClose" @close="handleCloseAlert"></AlertInfo>
</template>

<style scoped>
#btn_next{
  position: fixed;
  z-index: 1;
  padding-inline: 2.5%;
  bottom: 1%;
  right: 1%;
}
#btn_help{
  position: absolute;
  right: 1%;
  top: 110px;
}
.not_found{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  height: calc(100vh - 60px);
}
.btn-new-collection{
  background-color: var(--color-btn-dark-blue);
  color: white;
}
</style>