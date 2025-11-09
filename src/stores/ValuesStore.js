import { usetableCluster } from "@/composables/tableCluster";
import { getCalculateFairReusable, getCalculateSDQFCompleteness } from "@/rules/rules";
import { clusters,ListClusterActivity, ListAllQuestions, ListCodeActivities, ListCodeClusters, ListNameClusters, ListNameScores, topicsRouteQuestions } from "@/variables/clusters";
import { defineStore } from "pinia";

export const useValuesStore = defineStore("valuesStore", {
  state: () => ({
    list_name_collections: [],
    list_tables_clusters: {},
    list_checked_clusters:[]
    
  }),
  actions: {
    initializeCollectionDevelop(ListNameCollections, numberValue) {
      if(ListNameCollections.length) {
        this.list_name_collections.push(...ListNameCollections);
      } else{
      this.list_name_collections.push(ListNameCollections);
      }
      for(let i= 0; i<ListNameClusters.length; i++){
        const { n_rows, getTableDev, getTableCheck } = usetableCluster(ListNameClusters[i]);
        if(!this.list_tables_clusters[ListNameClusters[i]]){
          this.list_tables_clusters[ListNameClusters[i]] = {
            name: ListNameClusters[i],
            n_rows: n_rows,
            table: getTableDev((Array.isArray(ListNameCollections))? ListNameCollections: [ListNameCollections], numberValue),
            scores: ListNameScores,
            id_user:'',
            nameCollection: ListNameCollections
          };
          this.list_checked_clusters.push({[ListNameClusters[i]]: getTableCheck((Array.isArray(ListNameCollections))? ListNameCollections: [ListNameCollections])});
        }else{
          this.list_tables_clusters[ListNameClusters[i]].table = getTableDev((Array.isArray(ListNameCollections))? ListNameCollections: [ListNameCollections], numberValue);
          this.list_checked_clusters.push({[ListNameClusters[i]]: getTableCheck((Array.isArray(ListNameCollections))? ListNameCollections: [ListNameCollections])});
          
        }
      }
    },
    initializeCollection(ListNameCollections) {
      if(ListNameCollections.length) {
        this.list_name_collections.push(...ListNameCollections);
      } else{
      this.list_name_collections.push(ListNameCollections);
      }
      this.initializeClusters(ListNameCollections);
    },
    initializeClusters(ListNameCollections){
      for(let i= 0; i<ListNameClusters.length; i++){
        const id_cluster = `cluster-${i+1}`
        const { n_rows, getTable, getTableCheck } = usetableCluster(ListNameClusters[i]);
        if(!this.list_tables_clusters[ListNameClusters[i]]){
          this.list_tables_clusters[ListNameClusters[i]] = {
            name: ListNameClusters[i],
            n_rows: n_rows,
            table: getTable(ListNameCollections),
            scores: ListNameScores,
            id_user:'',
            nameCollection: ListNameCollections
          };
          this.list_checked_clusters.push({[ListNameClusters[i]]: getTableCheck(ListNameCollections)});
        }
      }
    },
    convertToMatrizTableFromData(table,  nameCollection) {
      const temp_tables_clusters = { ...this.list_tables_clusters };
      if (!Object.keys(table).includes('Relevance')) {
         Object.entries(table).forEach(([index_cluster, list_activities], index) => {
          let nameCluster = Object.values(ListCodeClusters.find((cluster) => Object.keys(cluster)[0] === index_cluster))[0];
          const { n_rows, getTable } = usetableCluster(ListNameClusters[index]);
          let tableCluster;
          if (temp_tables_clusters[nameCluster]) {
            // Si existe, fusiona solo la colección nueva
            tableCluster = temp_tables_clusters[nameCluster].table;
            const activityKeys = Object.keys(list_activities);
            activityKeys.forEach((activityKey, i) => {
              const questionsList = list_activities[activityKey];
              const questionValues = Object.values(questionsList);
              for (let j = 0; j < questionValues.length; j++) {
                if (!tableCluster[i][j]) tableCluster[i][j] = {};
                tableCluster[i][j][nameCollection] = questionValues[j];
              }
            });
            if (!temp_tables_clusters[nameCluster].nameCollection.includes(nameCollection)) temp_tables_clusters[nameCluster].nameCollection.push(nameCollection);
          } else {
            // Si no existe, crea la estructura desde cero
            tableCluster = getTable(this.list_name_collections.length ? this.list_name_collections : [nameCollection]);
            temp_tables_clusters[nameCluster] = {
              name: nameCluster,
              nameCollection: this.list_name_collections.length ? this.list_name_collections : [nameCollection],
              table: tableCluster,
              n_rows: n_rows
            };
            // Rellena solo la colección actual
            const activityKeys = Object.keys(list_activities);
            activityKeys.forEach((activityKey, i) => {
              const questionsList = list_activities[activityKey];
              const questionValues = Object.values(questionsList);
              for (let j = 0; j < questionValues.length; j++) {
                if (!tableCluster[i][j]) tableCluster[i][j] = {};
                tableCluster[i][j][nameCollection] = questionValues[j];
              }
            });
          }
        });
      } else {
        Object.entries(table).forEach(([step, clustersObj]) => {
          Object.entries(clustersObj).forEach(([clusterName, blocksObj], indexCluster) => {
            let clusterKey = clusterName;
            if (!ListNameClusters.includes(clusterName)) clusterKey = ListNameClusters[indexCluster];
            const { n_rows, getTable } = usetableCluster(clusterKey);

            let tableCluster;
            if (temp_tables_clusters[clusterKey]) {
              tableCluster = temp_tables_clusters[clusterKey].table;
            } else {
              tableCluster = getTable(this.list_name_collections.length ? this.list_name_collections : [nameCollection]);
              temp_tables_clusters[clusterKey] = {
                name: clusterKey,
                nameCollection: this.list_name_collections.length ? this.list_name_collections : [nameCollection],
                table: tableCluster,
                n_rows: n_rows
              };
            }

            const clusterIndex = ListNameClusters.indexOf(clusterKey);
            const codeCluster = `Cluster-${clusterIndex + 1}`;
            const activities = ListClusterActivity[codeCluster];

            Object.entries(blocksObj).forEach(([blockName, activitiesObj]) => {
              Object.entries(activitiesObj).forEach(([activityName, questionsObj]) => {
                const iActivity = activities.indexOf(activityName);
                if (iActivity === -1) return;
                Object.entries(questionsObj).forEach(([questionName, value]) => {
                  const iQuestion = ListAllQuestions.indexOf(questionName);
                  if (iQuestion === -1) return;
                  if (!tableCluster[iActivity][iQuestion]) tableCluster[iActivity][iQuestion] = {};
                  tableCluster[iActivity][iQuestion][nameCollection] = value;
                });
              });
            });
          });
        });
      }
    // Actualiza el estado una sola vez
      this.list_tables_clusters = temp_tables_clusters;
    },
    // setResetActivity(nameCluster, iActivity, iQuestion, nameCollection) {
    //   for(let i=iQuestion+1; i<list_values_activity.length; i++){
    //     this.list_tables_clusters[nameCluster].table[iActivity][i][nameCollection]=0;
    //   }
    // },
    /**
     * Solo añade una collection a list_tables_clusters si no existe y en contentCluster
     * @param {*} table 
     * @param {*} nameCollection 
     */
    addCollection(table, nameCollection){
      // if(!Object.keys(data).includes('Relevance')){
      if (!this.list_name_collections.includes(nameCollection)) this.list_name_collections=[nameCollection];
        const res_tables_clusters = { ...this.list_tables_clusters };
        const firstCluster= Object.values(ListCodeClusters[0])[0];
        if (!res_tables_clusters[firstCluster] || !res_tables_clusters[firstCluster].nameCollection.includes(nameCollection)) {
        Object.entries(table).forEach(([nameCluster, tableCluster]) => {

          // Inicializa el cluster si no existe
            const { n_rows } = usetableCluster(nameCluster);
            res_tables_clusters[nameCluster] = {
              name: nameCluster,
              n_rows,
              table: tableCluster,
              nameCollection: [nameCollection]
            };
          // }else{
        //     let tableCluster = res_tables_clusters[nameCluster].table;

        //     // Añade los valores de la colección a la matriz
        //     for (let i = 0; i < contentCluster.table.length; i++) { //Fila - Activity
        //       for (let j = 0; j < contentCluster.table[i].length; j++) { //Columna - Questions
        //         if (!tableCluster[i][j]) tableCluster[i][j] = {};
        //         tableCluster[i][j][nameCollection] = contentCluster.table[i][j][nameCollection];
        //       }
        //     }
        //     res_tables_clusters[nameCluster].table = tableCluster;
            // if (!res_tables_clusters[nameCluster].nameCollection.includes(nameCollection)) res_tables_clusters[nameCluster].nameCollection.push(nameCollection);
        // }
          
        });
        this.list_tables_clusters = res_tables_clusters;
      }
    },
    addMatrizCollections(table) {
      // table: { clusterName: { name, table } }
      const res_tables_clusters = { ...this.list_tables_clusters };
      const allCollections = new Set(this.list_name_collections);

      Object.entries(table).forEach(([nameCluster, contentCluster]) => {
        // Inicializa el cluster si no existe
        if (!res_tables_clusters[nameCluster]) {
          res_tables_clusters[nameCluster] = {
            name: nameCluster,
            table: contentCluster.table,
            nameCollection: Object.keys(contentCluster.table[0][0] || {})
          };
          Object.keys(contentCluster.table[0][0] || {}).forEach(c => allCollections.add(c));
        } else {
          // Si el cluster SÍ existe, fusiona celda a celda
          let tableCluster = res_tables_clusters[nameCluster].table;
          let newTable = contentCluster.table;
          for (let i = 0; i < newTable.length; i++) {
            for (let j = 0; j < newTable[i].length; j++) {
              if (!tableCluster[i][j]) tableCluster[i][j] = {};
              Object.entries(newTable[i][j] || {}).forEach(([collectionName, value]) => {
                tableCluster[i][j][collectionName] = value;
                allCollections.add(collectionName);
              });
            }
          }
          // Actualiza el listado de colecciones del cluster
          res_tables_clusters[nameCluster].nameCollection = Array.from(new Set([
            ...(res_tables_clusters[nameCluster].nameCollection || []),
            ...Object.keys(newTable[0][0] || {})
          ]));
        }
      });

      // Actualiza el listado global de colecciones y el estado una sola vez
      this.list_name_collections = Array.from(allCollections);
      this.list_tables_clusters = res_tables_clusters;
    },
    /**
     * Solo añade las collections a la list_tables_clusters si no existe de la nueva estructura
     * Si ya existe, actualiza los valores de las colecciones
     * @param {*} list_all_collections 
     */
    addAllCollections(list_all_collections){
      let tokenNewStructure = Object.keys(list_all_collections).includes('Relevance');
      if(!tokenNewStructure){
        const res_tables_clusters = { ...this.list_tables_clusters };
        Object.entries(list_all_collections).forEach(([codeCluster, list_activities]) => {
          let nameCluster = Object.values(ListCodeClusters.find((cluster)=> Object.keys(cluster)[0]===codeCluster))[0];
          list_activities = sortActivities(list_activities);

          if (res_tables_clusters[nameCluster]) {
            let tableCluster = res_tables_clusters[nameCluster].table;
            const activityKeys = Object.keys(list_activities);
            activityKeys.forEach((activityKey, i) => {
              const questionsList = list_activities[activityKey];
              const questionKeys = Object.keys(questionsList);
              questionKeys.forEach((qKey, j) => {
                const collectionsObj = questionsList[qKey];
                Object.entries(collectionsObj).forEach(([collectionName, value]) => {
                  if (!tableCluster[i][j]) tableCluster[i][j] = {};
                  tableCluster[i][j][collectionName] = value;
                  // Añade el nombre de la colección si no está
                  if (!res_tables_clusters[nameCluster].nameCollection.includes(collectionName)) {
                    res_tables_clusters[nameCluster].nameCollection.push(collectionName);
                  }
                });
              });
            });
          } else {
            // Si no existe, crea la estructura como antes
            const { n_rows, getTable } = usetableCluster(nameCluster);
            let tableCluster = getTable(['default']);
            let list_all_name_collections = Object.keys(Object.values(Object.values(list_activities)[0])[0]);
            res_tables_clusters[nameCluster] = {
              name: nameCluster,
              n_rows,
              table: tableCluster.map((questions, i) => list_activities[Object.keys(list_activities)[i]]),
              nameCollection: list_all_name_collections
            };
          }
        });
        this.list_tables_clusters = res_tables_clusters;
      }
    },
    resetValues(){
      this.list_name_collections= [];
      this.list_tables_clusters= {}
      this.list_checked_clusters=[]
    }, 
    calculateValuesAutomaticForReport(){
      Object.values(this.list_tables_clusters).forEach(cluster => {
        const table = cluster.table;
        const list_name_collections = cluster.nameCollection;
        for (let i = 0; i < table.length; i++) {
          if (table[i]&& table[i][1]) {
            for(let n = 0; n < list_name_collections.length; n++) {
              const nameCollection = list_name_collections[n];
              table[i][5][nameCollection] = getCalculateFairReusable(table[i][2][nameCollection], table[i][3][nameCollection], table[i][4][nameCollection]);
              table[i][10][nameCollection] = getCalculateSDQFCompleteness(table[i][6][nameCollection], table[i][7][nameCollection], 
                                              table[i][8][nameCollection], table[i][9][nameCollection]
                                          );
            }
          }
        }
      });
      // console.log("list_tables_clusters", this.list_tables_clusters);
    }
  }, 
  getters:{
    getFilterRelevanceByActivity:(state)=>{
      return (nameCluster, iActivity, nameCollection, step) => {
        // let tokenDisabled = false;
        let list_values_activity = state.list_tables_clusters[nameCluster].table[iActivity];
        if(step == topicsRouteQuestions[0] &&list_values_activity[0][nameCollection]<=1) { 
          return true 
        }
        if(step != topicsRouteQuestions[0]) return  (list_values_activity[0][nameCollection]<=2) && list_values_activity[1][nameCollection]===0;
        // if(tokenDisabled) this.setResetActivity(nameCluster, iActivity, 0, nameCollection);
        
      }
    },
    getAutomaticValueReusableByActivity:(state)=>{
      return (nameCluster, iActivity, nameCollection) => {
        console.log(state.list_tables_clusters[nameCluster].table[iActivity][2][nameCollection] )
        return {
          findable: state.list_tables_clusters[nameCluster].table[iActivity][2][nameCollection] || 0,
          accesible: state.list_tables_clusters[nameCluster].table[iActivity][3][nameCollection] || 0,
          interoperable: state.list_tables_clusters[nameCluster].table[iActivity][4][nameCollection] || 0,
        }
      }
    }, 
    getAutomaticValueCompletenessByActivity:(state)=>{
      return (nameCluster, iActivity, nameCollection) => {
        console.log(state.list_tables_clusters[nameCluster].table[iActivity][6][nameCollection])
        return {
          spatial_coverage: state.list_tables_clusters[nameCluster].table[iActivity][6][nameCollection] ||0,
          spatial_resolution: state.list_tables_clusters[nameCluster].table[iActivity][7][nameCollection] || 0,
          temporal_coverage: state.list_tables_clusters[nameCluster].table[iActivity][8][nameCollection] || 0,
          temporal_resolution: state.list_tables_clusters[nameCluster].table[iActivity][9][nameCollection] || 0,
        }
      }
    }
  },

});
const  sortActivities = (listActivities)=>{
  return Object.fromEntries(
    Object.entries(listActivities).sort(([keyA], [keyB]) => {
      const numA = parseInt(keyA.split('-')[1]);
      const numB = parseInt(keyB.split('-')[1]);
      return numA - numB;
    })
  );}