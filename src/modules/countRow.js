import {countRow, outputValues, scoreGlobal} from "@/variables/store.js";
import {getAllNameClusters, getCopy, getKey} from "@/modules/utils.js";
import {ListQuestions} from "@/variables/clusters.js";
import {getNamesClusterTransformValues} from "@/modules/TransformValues.js";
import {getLengthFilterRelevance} from "@/rules/rules.js";

export function setCountRow(){
    countRow.value=[];
    let namesCluster=getNamesClusterTransformValues();
    let resFilter={};
    namesCluster.forEach((nameCluster)=>{
        resFilter[nameCluster] = getLengthFilterRelevance(nameCluster)[nameCluster];
        countRow.value={...resFilter, ...getCopy(countRow.value)};
    });
}

export function getNamesScore(){
    if(getKey(countRow.value).length==0) return [];
    let nameCluster=getKey(countRow.value)[0];
    let r=Object.keys(countRow.value[nameCluster].percent).filter((item)=>item.includes('Score'));
    return r;
}
export function getValueScore(nameCluster, nameStep){
    return (countRow.value[nameCluster])?countRow.value[nameCluster].percent[nameStep]: 0.0;
}
export function getValuesScore(nameStep){
    let valuesCluster=[];
    let list_all_name_cluster=getAllNameClusters();
    list_all_name_cluster.forEach((clusterName) => {
        const content_cluster = countRow.value[clusterName];

       if (content_cluster && content_cluster.percent[nameStep] !== undefined) {
            valuesCluster.push(content_cluster.percent[nameStep]);
        } else {
            valuesCluster.push(0);
        }
    });
    const allRegions = [...new Set(valuesCluster.flatMap(Object.keys))];

    valuesCluster = valuesCluster.map(dataPoint => {
        const normalizedDataPoint = {};
        allRegions.forEach(region => {
            normalizedDataPoint[region] = dataPoint[region] || 0;
        });
        return normalizedDataPoint;
    });
    return valuesCluster
}
export function getNamesAskStep(nameStep){
    return ListQuestions[nameStep];
}
export function getValuesAsk(nameAsk){
    let values=[];
    Object.entries(countRow.value).forEach(([keyCluster, content_cluster]) => {
        values.push(content_cluster.percent[nameAsk]);
    })
    return values;
}
export function getValuesPercent(nameCluster){
    return (countRow.value[nameCluster])?countRow.value[nameCluster].percent: null;
}
export function getAllValuesStep(nameCluster){
    let res={};
    if(countRow.value[nameCluster]) {
        let data = countRow.value[nameCluster].percent
        Object.entries(ListQuestions).forEach(([keyStep, arrayQuestions])=> {
            let step = [];
            Object.entries(data).forEach(([keyColumns, value]) => {
                if (!keyColumns.includes('Score') && arrayQuestions.includes(keyColumns)) {
                    step.push({ name:keyColumns, data:[value]});
                }
            })
            res={...res,[keyStep]:step}
        })
    }
    return res;
}