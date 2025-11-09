import { outputValues, transformValues } from "@/variables/store.js";
import { getCopy } from "@/modules/utils.js";
import { toRaw } from "vue";

export function getNamesClusterTransformValues() {
  let list_names = [];
  if (Object.entries(transformValues.value).length > 0) {
    Object.entries(transformValues.value).forEach(([key, list_cluster]) => {
      let names = Object.keys(list_cluster);
      names.forEach((name) => {
        if (list_names.findIndex((item) => item == name) == -1) {
          list_names.push(name);
        }
      });
    });
    // })
  }
  return list_names;
}

export function setFilterTransformValues() {
  transformValues.value = {};
  const filteredRelevance = filterRelevance(toRaw(outputValues.value.Relevance));
  Object.entries(toRaw(outputValues.value)).forEach(([keyStep, cluster_content]) => {
    
    if (filteredRelevance != undefined || filteredRelevance != null) {
      let newStep = {};
      if (keyStep != "Relevance") {
        let contentCluster = filterOtherSections(
          cluster_content || [],
          filteredRelevance
        );
        if (contentCluster != undefined && contentCluster != null) {
          newStep[keyStep] = contentCluster;
        }
      } else {
        newStep.Relevance = filteredRelevance;
      }
      transformValues.value = { ...getCopy(transformValues.value), ...newStep };
    }
  });

  // });
}

// Función recursiva para filtrar los valores en Relevance
function filterRelevance(relevance) {
  if (relevance == undefined || relevance == null) return {};
  let res = Object.entries(relevance).reduce((acc, [key, item]) => {
    let filteredDescriptors = filterDescriptors(item);
    if (Object.keys(filteredDescriptors).length > 0) {
      acc[key] = filteredDescriptors;
    }
    return acc;
  }, {});
  return res;
}

function filterDescriptors(descriptors) {
  const filteredDescriptors = {};
  Object.entries(descriptors).forEach(([descriptor, activities]) => {
    let filteredActivities = filterActivities(activities);

    if (Object.keys(filteredActivities).length > 0) {
      filteredDescriptors[descriptor] = filteredActivities;
    }
  });

  return filteredDescriptors;
}

function filterActivities(activities) {
  let filteredActivities = {};

  Object.entries(activities).forEach(([activity, regions]) => {
    let shouldStoreAllRegions = false;
    for (let i in regions) {
      Object.entries(regions[i]).forEach(([keyRegion, values]) => {
        if (values[0] >= 1) {
          shouldStoreAllRegions = true;
        }
      });
    }

    // Si alguna región tiene valor >= 1, almacenamos todas las regiones de la actividad
    if (shouldStoreAllRegions) {
      if (!filteredActivities[activity]) {
        filteredActivities[activity] = [];
      }

      // Guardamos todas las regiones de la actividad
      for (let i in regions) {
        Object.entries(regions[i]).forEach(([keyRegion, values]) => {
          filteredActivities[activity].push({ [keyRegion]: values });
        });
      }
    }
  });

  return filteredActivities;
}
//--------------------------------------------------------------------------------------
function filterOtherSections(cluster, filteredRelevance) {
  let res = Object.entries(cluster).reduce((acc, [key, item]) => {
    let filteredDescriptors = filterDescriptorsBasedOnRelevance(
      item,
      filteredRelevance
    );
    if (Object.keys(filteredDescriptors).length > 0) {
      acc[key] = filteredDescriptors;
    }
    return acc;
  }, {});
  return res;
}

function filterDescriptorsBasedOnRelevance(descriptors, filteredRelevance) {
  let filteredDescriptors = {};

  let relevanceDescriptors = extractDescriptorsFromRelevance(filteredRelevance);

  Object.entries(descriptors).forEach(([descriptor, activities]) => {
    let relevantActivities = relevanceDescriptors[descriptor] || {};
    let filteredActivities = filterActivitiesBasedOnRelevance(
      activities,
      relevantActivities
    );

    if (Object.keys(filteredActivities).length > 0) {
      filteredDescriptors[descriptor] = filteredActivities;
    }
  });

  return filteredDescriptors;
}

function filterActivitiesBasedOnRelevance(activities, relevantActivities) {
  let filteredActivities = {};

  Object.entries(activities).forEach(([activity, regions]) => {
    for (let i in regions) {
      Object.entries(regions[i]).forEach(([keyRegion, values]) => {
        if (relevantActivities[activity]) {
          if (!filteredActivities[activity]) {
            filteredActivities[activity] = [];
          }
          filteredActivities[activity].push({ [keyRegion]: values });
        }
      });
    }
  });
  return filteredActivities;
}

function extractDescriptorsFromRelevance(filteredRelevance) {
  let descriptors = {};

  Object.entries(filteredRelevance).forEach(([keyCluster, list_blocks]) => {
    Object.entries(list_blocks).forEach(([keyBlock, activities]) => {
      if (!descriptors[keyBlock]) {
        descriptors[keyBlock] = {};
      }
      Object.entries(activities).forEach(([activity, regions]) => {
        for (let i in regions) {
          Object.entries(regions[i]).forEach(([keyRegion, values]) => {
            if(descriptors[keyBlock][activity]){
              if (values[0] > 1) {
                descriptors[keyBlock][activity] = true;
              }
            } else {
              if (values[0] > 1) {
                descriptors[keyBlock][activity] = true;          
              } else {
                descriptors[keyBlock][activity] = false;
              }
            }
          });
        }
      });
    });
  });

  return descriptors;
}
