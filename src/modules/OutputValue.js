import { outputValues, values } from "@/variables/store.js";
import { ListNameClusters, ListAllQuestions, ListClusterActivity, topicsRouteQuestions, clusters, ListQuestions } from "@/variables/clusters";
import { useValuesStore } from "@/stores/ValuesStore";
import { toRaw } from "vue";

const valuesStore = useValuesStore();
export function getOutputValues() {
  outputValues.value = {};
  topicsRouteQuestions.forEach((step) => {
    outputValues.value[step] = {};

    // Recorre cada cluster
    ListNameClusters.forEach((clusterName) => {
      outputValues.value[step][clusterName] = {};

      // Recorre cada bloque del cluster
      clusters[clusterName].forEach((block) => {
        const blockTitle = block.title;
        outputValues.value[step][clusterName][blockTitle] = {};

        // Recorre cada actividad del bloque
        block.activities.forEach((activity) => {
          outputValues.value[step][clusterName][blockTitle][activity] = [];
          // console.log(clusterName, valuesStore.list_tables_clusters)
          // Busca la fila y columna correspondiente en la tabla
          const clusterData = toRaw(valuesStore.list_tables_clusters[clusterName]);
          if (!clusterData) return;
          const table = clusterData.table;

          // Encuentra el índice de la actividad en la lista de actividades del cluster
          const allActivities = clusters[clusterName].flatMap(b => b.activities);
          const rowIndex = allActivities.indexOf(activity);

          // Obtén las preguntas para el step actual
          const questions = ListQuestions[step];
          const collectionsMap = {};
          if (rowIndex !== -1 && table[rowIndex]) {
            // Para cada pregunta del step, busca la columna correspondiente
            questions.forEach((question, colIdx) => {
              // Encuentra el índice de la pregunta en todas las preguntas
              // const allQuestions = Object.values(ListQuestions).flat();
              const colIndex = ListAllQuestions.indexOf(question);
              if (colIndex !== -1 && table[rowIndex][colIndex]) {
                // table[rowIndex][colIndex] es { collection1: valor, collection2: valor, ... }
                Object.entries(table[rowIndex][colIndex]).forEach(([collection, value]) => {
                  if (!collectionsMap[collection]) collectionsMap[collection] = [];
                  collectionsMap[collection].push(value);
                });
              }
            });

            // Ahora convertimos el objeto a un array de { collection: [valores] }
            Object.entries(collectionsMap).forEach(([collection, values]) => {
              outputValues.value[step][clusterName][blockTitle][activity].push({ [collection]: values });
            });
            //   if (colIndex !== -1 && table[rowIndex][colIndex]) {
            //     // Agrega el objeto (por ejemplo, { nameCollection: valor, ... })
            //     const array = Object.entries(table[rowIndex][colIndex]).map(([key, value]) => {
            //       return { [key]: value };
            //     });
            //     outputValues.value[step][clusterName][blockTitle][activity].push(...array);
            //   }
            // });
          }
        });
      });
    });
  });
    // Object.entries(valuesStore.list_tables_clusters).forEach(([clusterName, clusterData]) => {
    // const table = clusterData.table;
    // const activities = ListClusterActivity[`Cluster-${ListNameClusters.indexOf(clusterName) + 1}`];

    // outputValues.value[clusterName] = {};
    // for (let i = 0; i < table.length; i++) {
    //   const nameActivity = activities[i];
    //   for (let j = 0; j < table[i].length; j++) {
    //     const nameQuestion = ListAllQuestions[j];
    //     if (!outputValues.value[clusterName][nameActivity]) outputValues.value[clusterName][nameActivity] = {};
    //     if (!outputValues.value[clusterName][nameActivity][nameQuestion]) outputValues.value[clusterName][nameActivity][nameQuestion] = [];
    //     const array = Object.entries(table[i][j]).map(([key, value]) => {
    //       return { [key]: value };
    //     });
    //     outputValues.value[clusterName][nameActivity][nameQuestion].push(...array);
    //   }
    // }
    // });
    console.log("outputValues", outputValues.value);
  // Object.entries(values.value).forEach(([region, collection]) => {
  //   Object.entries(collection).forEach(([category, cluster]) => {
  //     if (!outputValues.value[category]) {
  //       outputValues.value[category] = {};
  //     }
  //     Object.entries(cluster).forEach(([keyCluster, descriptor]) => {
  //       if (!outputValues.value[category][keyCluster]) {
  //         outputValues.value[category][keyCluster] = {};
  //       }
  //       Object.entries(descriptor).forEach(([keyDescriptor, activities]) => {
  //         if (!outputValues.value[category][keyCluster][keyDescriptor]) {
  //           outputValues.value[category][keyCluster][keyDescriptor] = {};
  //         }
  //         Object.entries(activities).forEach(([keyActivity, values]) => {
  //           const convertedOutput = convertToOutput(values, region);

  //           if (!outputValues.value[category][keyCluster][keyDescriptor][keyActivity]) {
  //             outputValues.value[category][keyCluster][keyDescriptor][keyActivity] = [];
  //           }
  //           outputValues.value[category][keyCluster][keyDescriptor][keyActivity].push(convertedOutput);
  //         });
  //       });
  //     });
  //   });
  // });
}

export function initialOutputValuesCluster() {
  const arrayLengths = {
    Relevance: 2,
    Fair: 4,
    "Resolution and temporal": 4,
    SDQF: 3,
  };
  Object.entries(values.value).forEach(([key_collection, collection]) => {
    let cluster_relevance = values.value[key_collection].Relevance;
    Object.entries(cluster_relevance).forEach(([keyCluster, content]) => {
      Object.keys(arrayLengths).forEach((keyStep) => {
        if ( !values.value[key_collection][keyStep][keyCluster] && cluster_relevance) {
          outputValues.value[keyStep][keyCluster] = {};
          Object.entries(cluster_relevance[keyCluster]).forEach(
            ([keyBlock, content_block]) => {
              outputValues.value[keyStep][keyCluster][keyBlock] = {};
              Object.entries(content_block).forEach(
                ([keyActivity, list_array]) => {
                  outputValues.value[keyStep][keyCluster][keyBlock][keyActivity] = {};
                  outputValues.value[keyStep][keyCluster][keyBlock][keyActivity][key_collection] = Array(arrayLengths[keyStep]).fill(0);
                }
              );
            }
          );
        }
      });
    });
  });
}