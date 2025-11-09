import { ListCodeSteps, ListCodeClusters, ListCodeQuestions, ListCodeActivities, ListNameClusters, ListNameScores, ListQuestions, ListAllActivity, ListClusterActivity, topicsRouteQuestions } from "@/variables/clusters";
import { defineStore } from "pinia";

export const useSaveValuesStore = defineStore("saveValuesStore", {
  state: () => ({
    // list_name_collections: [],
    list_collections: {},
    list_checked_clusters:[]
  }),
  actions: {
    initializeCollection(nameCollection) {
      if(!this.list_collections[nameCollection]) this.list_collections[nameCollection] = {};
      for(let j= 0; j<ListCodeClusters.length; j++){
        const cluster = Object.keys(ListCodeClusters[j])[0];
        if(!this.list_collections[nameCollection][cluster])this.list_collections[nameCollection][cluster]={};
        const list_activities_cluster = ListClusterActivity[cluster].filter(e => ListAllActivity.includes(e));
        const list_code_activities = list_activities_cluster.map(e => ListCodeActivities.find(a => Object.values(a)[0] === e));

        for (let p = 0; p < list_code_activities.length; p++) {
          const activity = Object.keys(list_code_activities[p])[0];
          if(!this.list_collections[nameCollection][cluster][activity])this.list_collections[nameCollection][cluster][activity]=[];
          for(let k= 0; k<ListCodeQuestions.length; k++){
            this.list_collections[nameCollection][cluster][activity].push(0);
          }

          //Aquí 4 check para cada collection
          for(let i = 13; i < topicsRouteQuestions.length; i++){
            if(!this.list_collections[nameCollection][cluster][activity][i]) this.list_collections[nameCollection][cluster][activity][i]=false;
          }
        }
      }
    },
    convertDateFromMatrix(list_tables, nameCollection){
      if(!this.list_collections[nameCollection]) this.list_collections[nameCollection] = {};
      Object.keys(list_tables).forEach((nameCluster, j)=>{
      // for(let j= 0; j<Object.keys(list_tables).length; j++){
      //   const nameCluster = list_tables[j].name;
        const codeCluster = Object.keys(ListCodeClusters.find((cluster)=> Object.values(cluster)[0]===nameCluster))[0];
        if(!this.list_collections[nameCollection][codeCluster])this.list_collections[nameCollection][codeCluster]={};

        const list_activities_cluster = ListClusterActivity[codeCluster].filter(e => ListAllActivity.includes(e));
        const list_code_activities = list_activities_cluster.map(e => ListCodeActivities.find(a => Object.values(a)[0] === e));

        for (let i = 0; i < list_code_activities.length; i++) {
          const codeAactivity = Object.keys(list_code_activities[i])[0];
          this.list_collections[nameCollection][codeCluster][codeAactivity]=[];
          for(let q= 0; q<ListCodeQuestions.length; q++){
            let value =list_tables[nameCluster].table[i][q][nameCollection]||0;
            this.list_collections[nameCollection][codeCluster][codeAactivity].push(value);
          }
          //Aquí 4 check para cada collection
          for(let k = 13; k < (topicsRouteQuestions.length+13); k++){
            let value = list_tables[nameCluster].table[i][k][nameCollection] || false;
            this.list_collections[nameCollection][codeCluster][codeAactivity].push(value);
          }
        }
      })
    },
    setValue(value) {
      this.selectedValue = value;
    },
    getCollection(nameCollection) {
     return this.list_collections[nameCollection];
    },
    getListNameCollections() {
      return this.list_name_collections;
    }
  },
});
