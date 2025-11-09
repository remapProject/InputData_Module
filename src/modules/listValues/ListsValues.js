import { listValues, outputValues, scoreGlobal } from "@/variables/store.js";
import {
  getValuesItem1,
  getValuesItem2,
} from "@/modules/listValues/utilsListValues.js";
import { getNamesClusterTransformValues } from "../TransformValues";

export function getValueListValues(keyParameter, question, region, position) {
  return listValues.value[keyParameter][question][region][position];
}

export function getValueListValuesDirect(keyParameter, question, region) {
  const value = listValues.value[keyParameter]?.[question]?.[region] ?? 0;
  return value;
}

export function setInitListValues() {
  let res = {};
  Object.entries(outputValues.value.Relevance).forEach(
    ([keyCluster, list_block]) => {
      Object.entries(list_block).forEach(([keyBlock, list_activities]) => {
        Object.entries(list_activities).forEach(
          ([keyActivity, valuesArray]) => {
            let simplifiedArray = [];
            if (valuesArray.length > 1) {
              const combinedObject = valuesArray.reduce((acc, obj) => {
                return { ...acc, ...obj };
              }, {});

              simplifiedArray.push(combinedObject);
            } else {
              simplifiedArray = valuesArray;
            }
            res = {
              ...res,
              [getNameParameter(keyBlock, keyActivity)]: [...simplifiedArray],
            };
          }
        );
      });
    }
  );
  return res;
}

export function setListValues(list) {
  let res = list;

  Object.entries(outputValues.value).forEach(([keyStep, list_cluster]) => {
    if (keyStep != "Relevance") {
      Object.entries(list_cluster).forEach(([keyCluster, list_block]) => {
        Object.entries(list_block).forEach(([keyBlock, list_activities]) => {
          Object.entries(list_activities).forEach(
            ([keyActivity, valuesArray]) => {
              let simplifiedArray = [];
              if (valuesArray.length > 1) {
                const combinedObject = valuesArray.reduce((acc, obj) => {
                  return { ...acc, ...obj };
                }, {});

                simplifiedArray.push(combinedObject);
              } else {
                simplifiedArray = valuesArray;
              }

              // Verifica si existe el parámetro antes de usarlo
              if (!res[getNameParameter(keyBlock, keyActivity)]) {
                res[getNameParameter(keyBlock, keyActivity)] = [];
              }

              res[getNameParameter(keyBlock, keyActivity)].push(
                ...simplifiedArray
              );

              if (keyStep == "SDQF") {

                // Verifica la existencia de las propiedades antes de acceder
                const relevanceScore =
                  scoreGlobal.value.Relevance?.[keyCluster]?.[keyBlock]?.[
                    keyActivity
                  ];
                const fairScore =
                  scoreGlobal.value.Fair?.[keyCluster]?.[keyBlock]?.[
                    keyActivity
                  ];
                const resolutionScore =
                  scoreGlobal.value["Resolution and temporal"]?.[keyCluster]?.[
                    keyBlock
                  ]?.[keyActivity];
                const sdqfScore =
                  scoreGlobal.value.SDQF?.[keyCluster]?.[keyBlock]?.[
                    keyActivity
                  ];

                // Si existen todos los valores del score, agrégalos
                if (
                  relevanceScore &&
                  fairScore &&
                  resolutionScore &&
                  sdqfScore
                ) {
                  let score = [
                    relevanceScore,
                    fairScore,
                    resolutionScore,
                    sdqfScore,
                  ];
                  res[getNameParameter(keyBlock, keyActivity)].push(...score);
                }
              }
            }
          );
        });
      });
    }
  });

  return res;
}

function getNameParameter(nameBlock, nameActivity) {
  return nameBlock + " - " + nameActivity;
}

export function getListCollections() {
  let list1 = {
      "Highly/Moderately relevant and used with MSP process": [],
      "Relevant data set with adequate transparency (high FAIR score)": [],
      "Relevant data set and with an adequate spatial coverage for MSP": [],
      "Relevant data set and with an adequate spatial resolution for MSP": [],
      "Relevant data set and fulfilling monitoring & evaluation requirements with adequate temporal coverage":
        [],
      "Relevant data set with sufficient curacy and consistency": [],
    },
    list2 = {
      "Relevant for MSP, but not used, as not available": [],
      "Relevant for MSP, not used, but available": [],
      "Relevant for MSP, but not findable": [],
      "Relevant for MSP, but not available": [],
      "Relevant for MSP, but not interoperable": [],
      "Relevant for MSP, but not adequate spatial coverage ": [],
      "Relevant for MSP, but not adequate spatial resolution": [],
      "Relevant for MSP, but not adequate temporal coverage": [],
      "Relevant for MSP, but not adequate temporal resolution": [],
      "Relevant for MSP, but inadequate accuracy": [],
      "Relevant for MSP, but inadequate consistency": [],
      "Relevant for MSP not fulfilling monitoring requirements (temporal coverage, availability, transparency and quality)":
        [],
    };
  Object.keys(listValues.value).forEach((keyParameter) => {
    let res = getValuesItem1(keyParameter);
    let res1 = getValuesItem2(keyParameter);
    Object.entries(res).forEach(([keyList, value]) => {
      if (value) list1[keyList].push(keyParameter);
    });
    Object.entries(res1).forEach(([keyList, value]) => {
      if (value) list2[keyList].push(keyParameter);
    });
  });
  return [list1, list2];
}
