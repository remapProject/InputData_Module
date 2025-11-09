import {ListNameClusters, ListNameScores} from "@/variables/clusters.js";

export function getKey(obj){
    return Object.keys(obj);
    // return (key.length>0)? true: false;
}

export function getCopy(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(getCopy);
    }

    const clonedObj = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            clonedObj[key] = getCopy(obj[key]);
        }
    }

    return clonedObj;
}

export function getAllClusters(){
    return ListNameClusters;
}
export function getAllNameClusters(){
    return ListNameClusters;
}
export function getAllNameScoreClusters(){
    return ListNameScores;
}
export function getTitleScore(step){
    switch (step) {
        case 'Relevance':
            return ListNameScores[0];
        case 'Fair':
            return ListNameScores[1];    
        case 'Resolution and temporal':
            return ListNameScores[2];
        case 'SDQF':    
            return ListNameScores[3];
    }
}
// export function getAllNameColumnClusters(){
//     return [
//         'Relevance for national MSP process', 'Considered/used within MSP process',
//         'Data is Findable', 'Data is Accesible', 'Data is Interoperable', 'Data is Reusable',
//         'Spatial coverage (extension) of the data set',
//         'Spatial resolution of the data (level of details)', 'Temporal coverage', 'Temporal resolution',
//         'Completeness and timeliness', 'Data accuracy and possible margin of error', 'Data consistency with MSP input data'
//     ];
// }