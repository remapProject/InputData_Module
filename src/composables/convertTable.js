import {ListClusterActivity, ListAllQuestions, ListCodeClusters, ListNameClusters, topicsRouteQuestions} from "@/variables/clusters";
import { usetableCluster } from "@/composables/tableCluster";

export function useConvertTable(){
  function convertToMatrizTableFromOneCollectionData(table, nameCollection){
    const res_tables_cluster = {};
    if (!Object.keys(table).includes('Relevance')) {
      Object.entries(table).forEach(([codeCluster, list_activities], index) => {
        if(codeCluster.includes('Cluster-')){
          let nameCluster = Object.values(ListCodeClusters.find((cluster) => Object.keys(cluster)[0] === codeCluster))[0];
          const { getTable } = usetableCluster(ListNameClusters[index]);
          let tableCluster = getTable([nameCollection]);
          
          // Rellena solo la colección actual
          const list_code_activities = Object.keys(list_activities);
          list_code_activities.forEach((codeActivity, i) => {
            const list_values_question_by_activity = list_activities[codeActivity];
            const questionValues = Object.values(list_values_question_by_activity);
            for (let j = 0; j < ListAllQuestions.length; j++) {
              if (!tableCluster[i][j]) tableCluster[i][j] = {};
              tableCluster[i][j][nameCollection] = questionValues[j];
            }
            //Aqui 4 check para cada collection
            for( let k = 13; k < (topicsRouteQuestions.length + 13); k++){
              if (!tableCluster[i][k]) tableCluster[i][k] = {};
              if (!tableCluster[i][k][nameCollection]) tableCluster[i][k][nameCollection] = questionValues[k];
            }
          });
          res_tables_cluster[nameCluster] = tableCluster;
        }
      });
    } else {
      const allClusters = [];
      Object.values(table).forEach(clustersObj => {
        Object.keys(clustersObj).forEach(clusterName => {
          if (!allClusters.includes(clusterName)) allClusters.push(clusterName);
        });
      });
      let tableCluster = {};
      allClusters.forEach((clusterName, indexCluster) => {
        Object.entries(table).forEach(([step, list_clusters]) => {
          const blocksObj = list_clusters[clusterName];
           let clusterKey = clusterName;
          if (!ListNameClusters.includes(clusterName)) clusterKey = ListNameClusters[indexCluster];
          
          const { getTable } = usetableCluster(clusterKey);
          tableCluster = res_tables_cluster[clusterKey] || getTable([nameCollection]);
          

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
              //Aquí 4 check para cada collction
              let namekeys= Object.keys(questionsObj);
              let indexCheck = topicsRouteQuestions.indexOf(step) + 13;
              if(namekeys.includes('check')){
                let value = questionsObj['check'];
                tableCluster[iActivity][indexCheck][nameCollection] = value;
              } else{
                tableCluster[iActivity][indexCheck][nameCollection] = false;
              }
            });
          });
          res_tables_cluster[clusterKey] =tableCluster;
        });
      });
    }
  return res_tables_cluster;
  }
  function convertToNewStructureFromMoreCollectionDataOldStructure(list_collections){
    const collectionNames =list_collections.map((c)=>Object.keys(c)[0]);
    const res_tables_cluster = {};
    if (collectionNames.length === 0) return res_tables_cluster;
    const firstCollection = list_collections[0][collectionNames[0]];

    Object.entries(firstCollection).forEach(([step, clustersObj]) => {
      Object.entries(clustersObj).forEach(([clusterName, blocksObj], indexCluster) => {
        let clusterKey = clusterName;
        if (!ListNameClusters.includes(clusterName)) clusterKey = ListNameClusters[indexCluster];
        const { getTable } = usetableCluster(clusterKey);
        let tableCluster = res_tables_cluster[clusterKey]?.table || getTable(collectionNames);

        const clusterIndex = ListNameClusters.indexOf(clusterKey);
        const codeCluster = `Cluster-${clusterIndex + 1}`;
        const activities = ListClusterActivity[codeCluster];

        Object.entries(blocksObj).forEach(([blockName, activitiesObj]) => {
          Object.entries(activitiesObj).forEach(([activityName, questionsObj]) => {
            const iActivity = activities.indexOf(activityName);
            if (iActivity === -1) return;
            Object.entries(questionsObj).forEach(([questionName, _]) => {
              const iQuestion = ListAllQuestions.indexOf(questionName);
              if (iQuestion === -1) return;
              if (!tableCluster[iActivity][iQuestion]) tableCluster[iActivity][iQuestion] = {};

              // Para cada colección, añade el valor si existe
              collectionNames.forEach((nameCollection, index) => {
                const value = (
                  list_collections[index][nameCollection]?.[step]?.[clusterName]?.[blockName]?.[activityName]?.[questionName]
                );
                if (value !== undefined) {
                  tableCluster[iActivity][iQuestion][nameCollection] = value;
                }
              });
              //Aqui 4 check para cada collection
              let namekeys= Object.keys(questionsObj);
              let indexCheck = topicsRouteQuestions.indexOf(step) + 13;
              if(namekeys.includes('check')){
                let value = questionsObj['check'];
                tableCluster[iActivity][indexCheck][nameCollection] = value;
              } else{
                tableCluster[iActivity][indexCheck][nameCollection] = false;
              }
            });
          });
        });

        res_tables_cluster[clusterKey] = {
          name: clusterKey,
          table: tableCluster
        };
      });
    });

    return res_tables_cluster;
  }
  return {
    convertToMatrizTableFromOneCollectionData,
    convertToNewStructureFromMoreCollectionDataOldStructure
  };
}