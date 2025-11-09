<script setup>
  import { computed, ref } from 'vue';

  const props=defineProps({
    showAlert:{
      type: Boolean,
      default: true
    },
    title:{
      type: String,
      default: 'Information'
    },
    message:{
      type: String,
      default: ''
    },
    type:{
      type: String,
      default: 'Information'  // 'Warning', 'Error', 'Success'
    },
    mode:{
      type: String,
      default: ''
    },
    showActionButton:{
      type: Boolean,
      default: false
    },
    actionButtonText:{
      type: String,
      default: 'Action'
    },
    actionButtonColor:{
      type: String,
      default: 'var(--color-btn-dark-blue)'
    }
  })
  const messageParts = computed(() => props.message.split('*'));
  const title = computed(() => (props.title.includes('Storage') ? 'Information ' + props.title : props.title));
  const emit = defineEmits(['close', 'action']);
</script>
<template>
  <div v-if="showAlert" class="alert-overlay"></div>
  <v-alert @click:close="emit('close')" :class="(props.type==='Information')?'alertInformation': 'alertWarning'" :icon="(type ==='Information')?'$info':'mdi-alert'" closable>
    <template v-slot:title ><h2 class="header_alert"> {{ title }} {{ props.mode }} </h2></template>
    <div class="content_alert">
      <span v-if="props.title.includes('Information')">
        <template v-for="(part, idx) in messageParts" :key="idx">
          {{ part }}
          <v-icon v-if="idx < messageParts.length - 1" class="highlight-asterisk" icon="mdi-asterisk" size="16" />
        </template>
      </span>
      <span v-else-if="props.title.includes('Storage')">
        <template v-for="(line, i) in props.message.split('(n')" :key="i">
          <span v-html="line"></span>
          <br/>
        </template>
      </span>
      <div v-else class="list_alert" v-for="(line, i) in props.message.split('(n')" :key="i">
        <v-icon icon="mdi-close-circle" color="#7e0101" size="20"></v-icon><span class="prueba" v-html="line"></span>
        <br/>
      </div>
      
      <!-- Botones de acción -->
      <div v-if="showActionButton" class="action-buttons">
        <v-btn @click="emit('action')" 
               :style="{ backgroundColor: actionButtonColor, color: 'white' }" 
               class="action-btn text-none ma-2">
          {{ actionButtonText }}
        </v-btn>
        <v-btn @click="emit('close')" 
               class="cancel-btn text-none ma-2" 
               variant="outlined" 
               color="grey">
          Cancel
        </v-btn>
      </div>
    </div>
  </v-alert>

</template>


<style>
.alert-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.3);
  z-index: 2001;
}
.alertInformation, .alertWarning{
  position: fixed !important;
  top: 38vh;
  left: 30%;
  z-index: 1000;
  width: 40vw; 
  color:white !important;
    z-index: 2002;
}
.alertInformation{
  background: var(--color-alert-info) !important;
}
.alertWarning{
  background: var(--color-alert-warning) !important;
}
.header_alert{
  margin-bottom:15px
}
.content_alert{
  padding-top: 15px;
}
.highlight-asterisk {
  color: red;
  font-weight: bold;
}
.underline_alert, .underline_general {
  text-decoration: underline;
  font-weight: bold;
  font-size:18px;

}
.underline_alert{
  color:#a5ff2e;
}
.list_alert{
  display: flex;
  align-items: center;
  flex-direction: row;
  gap: 10px;
}
.action-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid rgba(255,255,255,0.3);
}
.action-btn {
  min-width: 120px;
}
.cancel-btn {
  min-width: 120px;
}
</style>