import { inputValues, values } from "@/variables/store.js";
import { checkClusterValues } from "@/modules/ValuesValue.js";

export function getValueOtherStep( nameStep, nameCluster, blockTitle, activity, question) {
  let indexCluster = checkClusterValues(nameStep, nameCluster);
  if (
    values.value[nameStep] &&
    values.value[nameStep][nameCluster] &&
    values.value[nameStep][nameCluster][blockTitle] &&
    values.value[nameStep][nameCluster][blockTitle][activity]
  ) {
    return values.value[nameStep][nameCluster][blockTitle][activity][question];
  }
  return 0;
}

export function getValue(nameStep,nameCluster,blockTitle,activity,question) {
  if (
    inputValues.value[nameStep] &&
    inputValues.value[nameStep][nameCluster] &&
    inputValues.value[nameStep][nameCluster][blockTitle] &&
    inputValues.value[nameStep][nameCluster][blockTitle][activity]
  ) {
    return (
      inputValues.value[nameStep][nameCluster][blockTitle][activity][
        question
      ] || 0
    );
  }
  return 0;
}

export function setInputValues(data) {
  Object.entries(inputValues.value).forEach(([keyStep, cluster]) => {
    Object.entries(cluster).forEach(([keyCluster, list_block]) => {
      Object.entries(list_block).forEach(([keyblock, list_activities]) => {
        Object.entries(list_activities).forEach(
          ([keyActivity, list_questions]) => {
            Object.entries(list_questions).forEach(([keyQuestion, value]) => {
              inputValues.value[keyStep] = inputValues.value[keyStep] || {};
              inputValues.value[keyStep][keyCluster] =
                inputValues.value[keyStep][keyCluster] || {};
              inputValues.value[keyStep][keyCluster][keyblock] =
                inputValues.value[keyStep][keyCluster][keyblock] || {};
              inputValues.value[keyStep][keyCluster][keyblock][keyActivity] =
                inputValues.value[keyStep][keyCluster][keyblock][keyActivity] ||
                {};
              inputValues.value[keyStep][keyCluster][keyblock][keyActivity][
                keyQuestion
              ] = data[keyCluster][keyblock][keyActivity][keyQuestion];
            });
          }
        );
      });
    });
  });
}
