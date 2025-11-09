import {
    getAccurancyConsistency,
    getCoverage,
    getHighFairScore,
    getHighlyModerately, getInadequateAccuracy, getInadequateConsistency,
    getNotAdequateSpatialCoverage,
    getNotAdequateSpatialResolution,
    getNotAdequateTemporalCoverage,
    getNotAdequateTemporalResolution,
    getNotAvailable,
    getNotFindable, getNotFulfillingMonitoringRequirements,
    getNotInteroperable,
    getNotUseAvailable,
    getNotUseNotAvailable,
    getRelevantFulfilling,
    getResolution
} from "@/rules/rulesList.js";

export const getValuesItem1=(parameter, region)=>{
    let res={
        "Highly/Moderately relevant and used with MSP process": getHighlyModerately(parameter, region),
        "Relevant data set with adequate transparency (high FAIR score)": getHighFairScore(parameter, region),
        "Relevant data set and with an adequate spatial coverage for MSP": getCoverage(parameter, region),
        "Relevant data set and with an adequate spatial resolution for MSP": getResolution(parameter, region),
        "Relevant data set and fulfilling monitoring & evaluation requirements with adequate temporal coverage": getRelevantFulfilling(parameter, region),
        "Relevant data set with sufficient curacy and consistency": getAccurancyConsistency(parameter, region),
    };
    return res;
}
export const getValuesItem2=(parameter, region)=>{
    let res={
        "Relevant for MSP, but not used, as not available": getNotUseNotAvailable(parameter, region),
        "Relevant for MSP, not used, but available": getNotUseAvailable(parameter, region),
        "Relevant for MSP, but not findable": getNotFindable(parameter, region),
        "Relevant for MSP, but not available": getNotAvailable(parameter, region),
        "Relevant for MSP, but not interoperable": getNotInteroperable(parameter, region),
        "Relevant for MSP, but not adequate spatial coverage ": getNotAdequateSpatialCoverage(parameter, region),
        "Relevant for MSP, but not adequate spatial resolution": getNotAdequateSpatialResolution(parameter, region),
        "Relevant for MSP, but not adequate temporal coverage": getNotAdequateTemporalCoverage(parameter, region),
        "Relevant for MSP, but not adequate temporal resolution": getNotAdequateTemporalResolution(parameter, region),
        "Relevant for MSP, but inadequate accuracy": getInadequateAccuracy(parameter, region),
        "Relevant for MSP, but inadequate consistency": getInadequateConsistency(parameter, region),
        "Relevant for MSP not fulfilling monitoring requirements (temporal coverage, availability, transparency and quality)": getNotFulfillingMonitoringRequirements(parameter, region)
    };
    return res;
}