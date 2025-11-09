import {
  getValueListValues,
  getValueListValuesDirect,
} from "@/modules/listValues/ListsValues.js";

export function getHighlyModerately(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueRelevanceConsidered = getValueListValues(parameter, 0, region, 1);
  return valueRelevanceProcess > 1 && valueRelevanceConsidered > 1;
}
export function getHighFairScore(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueFairScore = getValueListValuesDirect(parameter, 5, region);
  return valueRelevanceProcess > 1 && valueFairScore > 0.5;
}
export function getCoverage(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSpatialCoverage = getValueListValues(parameter, 2, region, 0);
  return valueRelevanceProcess > 1 && valueSpatialCoverage > 1;
}
export function getResolution(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSpatialResolution = getValueListValues(parameter, 2, region, 1);
  return valueRelevanceProcess > 1 && valueSpatialResolution > 1;
}
export function getRelevantFulfilling(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueTemporalCoverage = getValueListValues(parameter, 2, region, 2);
  return valueRelevanceProcess > 1 && valueTemporalCoverage > 1;
}
export function getAccurancyConsistency(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSDQFDataAccuracy = getValueListValues(parameter, 3, region, 1),
    valueSDQFDataConsistency = getValueListValues(parameter, 3, region, 2);
  return (
    valueRelevanceProcess > 1 &&
    valueSDQFDataConsistency > 1 &&
    valueSDQFDataAccuracy > 1
  );
}

export function getNotUseNotAvailable(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueRelevanceConsidered = getValueListValues(parameter, 0, region, 1),
    valueFairAccessible = getValueListValues(parameter, 1, region, 1);
  return (
    valueRelevanceProcess > 1 &&
    valueRelevanceConsidered < 2 &&
    valueFairAccessible < 2
  );
}
export function getNotUseAvailable(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueRelevanceConsidered = getValueListValues(parameter, 0, region, 1),
    valueFairAccessible = getValueListValues(parameter, 1, region, 1);
  return (
    valueRelevanceProcess > 1 &&
    valueRelevanceConsidered < 2 &&
    valueFairAccessible > 1
  );
}
export function getNotFindable(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueFairFindable = getValueListValues(parameter, 1, region, 0);
  return valueRelevanceProcess > 1 && valueFairFindable < 2;
}
export function getNotAvailable(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueFairFindable = getValueListValues(parameter, 1, region, 0);
  return valueRelevanceProcess > 1 && valueFairFindable < 2;
}
export function getNotInteroperable(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueFairInteroperable = getValueListValues(parameter, 1, region, 2);
  return valueRelevanceProcess > 1 && valueFairInteroperable < 2;
}
export function getNotAdequateSpatialCoverage(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSpatialCoverage = getValueListValues(parameter, 2, region, 0);
  return valueRelevanceProcess > 1 && valueSpatialCoverage < 2;
}
export function getNotAdequateSpatialResolution(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSpatialResolution = getValueListValues(parameter, 2, region, 1);
  return valueRelevanceProcess > 1 && valueSpatialResolution < 2;
}
export function getNotAdequateTemporalCoverage(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueTemporalCoverage = getValueListValues(parameter, 2, region, 2);
  return valueRelevanceProcess > 1 && valueTemporalCoverage < 2;
}
export function getNotAdequateTemporalResolution(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueTemporalResolution = getValueListValues(parameter, 2, region, 3);
  return valueRelevanceProcess > 1 && valueTemporalResolution < 2;
}
export function getInadequateAccuracy(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSDQFDataAccuracy = getValueListValues(parameter, 3, region, 1);
  return valueRelevanceProcess > 1 && valueSDQFDataAccuracy < 2;
}
export function getInadequateConsistency(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0),
    valueSDQFDataConsistency = getValueListValues(parameter, 3, region, 2);
  return valueRelevanceProcess > 1 && valueSDQFDataConsistency < 2;
}

export function getNotFulfillingMonitoringRequirements(parameter, region) {
  let valueRelevanceProcess = getValueListValues(parameter, 0, region, 0);
  return valueRelevanceProcess > 1;
}
