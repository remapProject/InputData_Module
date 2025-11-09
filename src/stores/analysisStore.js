import { usetableCluster } from "@/composables/tableCluster";
import { getAllByAnalysis } from "@/services/collectionService";
import { clusters, ListCodeClusters,ListCodeQuestions, ListNameClusters, ListNameScores, topicsRouteQuestions } from "@/variables/clusters";
import { defineStore } from "pinia";
import { useValuesStore } from "@/stores/ValuesStore";
import { useConvertTable } from "@/composables/convertTable";
const valuesStore = useValuesStore();
const { convertToNewStructureFromMoreCollectionDataOldStructure} = useConvertTable();
export const useAnalysisStore = defineStore("analysisStore", {
  state: () => ({
    list_name_collections_analysis: [],
    list_tables_clusters_collections_analysis: {},
    list_checked_clusters_collections_analysis:[]
  }),
  actions: {
    async initializeAnalysis(owner, analysis) {
      valuesStore.resetValues();
      let list_all_collections = await getAllByAnalysis(analysis, owner);
      if (list_all_collections.length) {
        const list_old_structure =[];
        const list_new_structure = [];
        list_all_collections.forEach((collection) => {
          if( Object.keys(collection.data).length > 0 && Object.keys(collection.data)[0].includes("Cluster")) {
            list_new_structure.push(collection);
          }else{
            list_old_structure.push({[collection.name]:collection.data});
          }
        });
        this.list_name_collections_analysis=list_all_collections.map((c) => c.name);
        if(list_old_structure.length>0){
          const converted= convertToNewStructureFromMoreCollectionDataOldStructure(list_old_structure)
          valuesStore.addMatrizCollections(converted)
        }
        if(list_new_structure.length>0)  valuesStore.addAllCollections(unionCollections(list_new_structure));
      }
    },
  }, 
});

function unionCollections(list_all_collections){
  const result = {};
  const firstCollection = list_all_collections[0].data;
  const indexCollectionNames = Object.keys(list_all_collections);
  let n_questions=ListCodeQuestions.length;
  Object.keys(firstCollection).forEach(clusterName => {
    result[clusterName] = {};
    const list_activities = Object.keys(firstCollection[clusterName]);
    list_activities.forEach(activity => {
      // Suponemos que todas las colecciones tienen el mismo número de preguntas por actividad
      result[clusterName][activity] = [];
      for (let i = 0; i < n_questions; i++) {
        const obj = {};
        indexCollectionNames.forEach((NcolName, idx) => {
          const value = list_all_collections[idx].data[clusterName][activity][i];
          obj[list_all_collections[idx].name] = value;
        });
        result[clusterName][activity].push(obj);
      }
    });
  });

  return result;
}