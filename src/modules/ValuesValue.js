import { currentCollection, inputValues, values } from "@/variables/store.js";
import { getAllByAnalysis } from "@/services/collectionService.js";
import { getCopy } from "@/modules/utils.js";

export async function setValuesAll(owner, analysis) {
  values.value = {};
  let all_collections = await getAllByAnalysis(analysis, owner);
  if (all_collections.length) {
    for (let i = 0; i < all_collections.length; i++) {
      values.value[all_collections[i].name] = all_collections[i].data;
    }
  }
}

export function getValueQuestionValues(nameStep,nameCluster,blockTitle,activity,question) {
  return (
    values.value[nameStep][nameCluster][blockTitle][activity][question] || {}
  );
}
export function getValuesClusterValues(nameStep, nameCluster) {
  let indexCluster = checkClusterValues(nameStep, nameCluster);
  return indexCluster
    ? { [nameCluster]: values.value[nameStep][nameCluster] }
    : {};
}

/**
 * Comprueba si el Step está
 * @param keyStep
 * @returns {boolean}
 */
export function checkQuestionsStepValues(keyStep) {
  return values.value[keyStep] != undefined ? true : false;
}

/**
 * Comprueba si el cluster está
 * @param keyStep
 * @param keyCluster
 * @returns {boolean|boolean}
 */
export function checkClusterValues(keyStep, keyCluster) {
  if (values.value[keyStep] == undefined) {
    return false;
  } else {
    return values.value[keyStep][keyCluster] != undefined ? true : false;
  }
}

/**
 * Comprueba si el cluster y el step está
 * @param nameStep
 * @param nameCluster
 * @returns {boolean}
 */
export function checkStepValues(nameStep, nameCluster) {
  let tokenStep = checkQuestionsStepValues(nameStep);
  let tokenCluster = checkClusterValues(nameStep, nameCluster);
  if (!tokenStep) {
    return false;
  } else if (tokenStep && !tokenCluster) {
    return false;
  } else {
    return true;
  }
}
