import {outputValues, scoreGlobal, transformValues} from "@/variables/store.js";
// import { checkClusterValues,checkQuestionsStepValues,getValueQuestionValues } from "@/modules/ValuesValue.js";
// import {getValue, getValueOtherStep} from "@/modules/InputValues.js";

import { ListQuestions, questionsChart, ListNameScores} from "@/variables/clusters.js";
import { getTitleScore } from "@/modules/utils";

export function getReusable(valuesStore,nameCluster, iActivity, nameCollection){
    let {findable:d_findable, accesible:d_accesible, interoperable:d_interoperable}=
    valuesStore.getAutomaticValueReusableByActivity(nameCluster, iActivity, nameCollection)
    valuesStore.list_tables_clusters[nameCluster].table[iActivity][5][nameCollection]
        =
        getCalculateFairReusable(d_findable,d_accesible,d_interoperable);
}
export function getCalculateFairReusable(d_findable,d_accesible,d_interoperable){
    if(d_findable +d_accesible + d_interoperable == 0||
        isNaN(d_findable) || isNaN(d_accesible) || isNaN(d_interoperable) ||
        d_findable == null || d_accesible == null || d_interoperable == null ||
        d_findable == undefined || d_accesible == undefined || d_interoperable == undefined
    ) return 0;
    return parseFloat(((d_findable +d_accesible + d_interoperable)/3).toFixed(3));
}

export function getCompleteness(valuesStore, nameCluster, iActivity, nameCollection){
    let {spatial_coverage:spatial_coverage, spatial_resolution:spatial_resolution, 
        temporal_coverage:temporal_coverage, temporal_resolution:temporal_resolution}
        =
        valuesStore.getAutomaticValueCompletenessByActivity(nameCluster, iActivity, nameCollection)
    valuesStore.list_tables_clusters[nameCluster].table[iActivity][10][nameCollection]
        =
        getCalculateSDQFCompleteness(spatial_coverage, spatial_resolution, temporal_coverage, temporal_resolution);

}
export function getCalculateSDQFCompleteness(spatial_coverage,spatial_resolution,temporal_coverage,temporal_resolution){
    if(spatial_coverage +spatial_resolution + temporal_coverage +temporal_resolution == 0
        || isNaN(spatial_coverage) || isNaN(spatial_resolution)
        || isNaN(temporal_coverage) || isNaN(temporal_resolution)
        || spatial_coverage == null || spatial_resolution == null
        || temporal_coverage == null || temporal_resolution == null
        || spatial_coverage == undefined || spatial_resolution == undefined
        || temporal_coverage == undefined || temporal_resolution == undefined
    ) return 0;
    return parseFloat(((spatial_coverage +spatial_resolution + temporal_coverage +temporal_resolution)/4).toFixed(3));
}
// export function getValueRelevance(name_cluster, blockTitle,activity, questions){
//     // let indexRelevance = checkQuestionsStepValues('Relevance');
//     // let indexCluster= checkClusterValues('Relevance',name_cluster);
//     let cluster=values.value['Relevance'][name_cluster];
//     if(cluster) {
//         return cluster[blockTitle][activity][questions] <= 1;
//     }else{
//         return true;
//     }
// }
// export function getValueRelevance_2(name_cluster, blockTitle,activity, question_1, question_2){
//     // let indexRelevance = checkQuestionsStepValues('Relevance');
//     // let indexCluster= checkClusterValues('Relevance',name_cluster);
//     let cluster=values.value['Relevance'][name_cluster];
//     if(cluster) {
//         return cluster[blockTitle][activity][question_1] == 2 && cluster[blockTitle][activity][question_2] == 0;
//     }else{
//         return true;
//     }
// }

/**
 * Devuelve el número de filas que hay en transformValues que tiene los valores que cumple
 * condición (filtrado antes)
 * @param cluster
 * @param step
 * @returns {{}}
 */
export function getLength( cluster, step){
    let count =[]
    const list_blocks = step !== 'Relevance'
        ? transformValues.value.Relevance
        : outputValues.value.Relevance;

    let result = {};

    // Verifica si el cluster existe en `list_blocks`
    if (list_blocks[cluster]) {
        result[cluster] = {}; // Inicializa la clave con un array
        //console.log(list_blocks)
        Object.values(list_blocks[cluster]).forEach(block => {
            // console.log(block)
            for (let [activityKey, activitiesArray] of Object.entries(block)){
                for (let activityObj of activitiesArray) {
                    Object.entries(activityObj).forEach(([sector, activityValues]) => {
                        let count;

                        if (step === 'Relevance') {
                            // Cuenta el número de bloques dentro del sector
                            count = Object.keys(block).length;
                        } else {
                            // Cuenta cuántos primeros valores son mayores a 1
                            count = activityValues[0] > 1 ? 1 : 0;
                        }

                        if (result[cluster][sector]) {
                            result[cluster][sector] += count;
                        } else {
                            result[cluster]={...result[cluster],...{ [sector]: count }};
                        }
                    });

                }
                if(Object.keys(block).length > 1 && step == 'Relevance'){
                    break;
                }
            }
        });
    }

    return result
}

/**
 * Devuelve el número de filas y la suma de todos los valores de cada columna
 * @param list
 * @param cluster
 * @param step
 * @returns {{}}
 */
export function getLengthFilterRelevance( cluster) {
    let res = {};
    let countRelevance = getLength(cluster, 'Relevance')[cluster], countRest = getLength(cluster, 'Fair')[cluster];
    let list_name_step_cluster = [];

    Object.entries(outputValues.value).forEach(([keyStep, list_cluster]) => {
        // Verifica si 'list_cluster' contiene el 'cluster' (la variable externa)
        if (list_cluster.hasOwnProperty(cluster)) {
            // Si lo tiene, agrega el 'keyStep' al array 'list_name_step_cluster'
            list_name_step_cluster.push(keyStep);
        }
    });
    list_name_step_cluster.forEach(keyStep=>{
        let percent;
        if(keyStep!='Relevance') {
            let valueRelevance_normalize=res[questionsChart['Relevance'][0]];
            let valueRelevance_score_normalize=res[ListNameScores[0]];
            percent = getPercentColumn(countRest, countRelevance, cluster, keyStep, valueRelevance_normalize, valueRelevance_score_normalize)
        }else{
            percent = getPercentColumn(countRest, countRelevance, cluster, keyStep)
        }
        res = {...res, ...percent};
    })
    return {
        [cluster]: {
            lengthColumnRelevance: countRelevance, lengthColumn:countRest,
            // sumTotalValue: sumTotalFilter,
            percent:res
        }
    };
}

/**
 * Calcula cada celda de las columnas scores.
 * @param list_blocks
 * @param cluster
 * @param step
 * @returns {{}}
 */
export function getScoreRow(list_blocks, cluster, step){
        let res_cluster_score = {};

        Object.entries(list_blocks).forEach(([keyBlock, subBlock]) => {
            Object.entries(subBlock).forEach(([subBlockKey, activitiesArray]) => {
                res_cluster_score[keyBlock] = res_cluster_score[keyBlock] || {}; // Inicializar si no existe
                res_cluster_score[keyBlock][subBlockKey] = {};

                activitiesArray.forEach(activityObj => {
                    Object.entries(activityObj).forEach(([keyActivity, activityValues]) => {
                        // Calcula el porcentaje dependiendo de 'step'
                        let percent = step === 'Relevance'
                            ? activityValues.reduce((acc, value) => acc * value, 1) / (3 ** activityValues.length)
                            : activityValues.reduce((acc, value) => acc + value, 0) / activityValues.length / 3;

                        // Guarda el resultado formateado a 3 decimales
                        res_cluster_score[keyBlock][subBlockKey][keyActivity] = parseFloat(percent.toFixed(3));
                    });
                });
            });
        });

    return {[cluster]: res_cluster_score};
}

export function getPercentColumn(countRest,countRelevance, cluster, step, valueRelevance_normalize, valueRelevance_score_normalize){
    let resScore= {}, resOtherColumn, resRelevance;
    let sum = getSumTotalColumn(scoreGlobal.value[step][cluster], 'Score');
    let percentScore={};
    sum.forEach(regionObj => {
        Object.entries(regionObj).forEach(([region, value]) => {
            let countLength, score;
            if(step === 'Relevance') {
                countLength=(countRelevance[region])? countRelevance[region]:0;
                score = getPercentScore(value, countLength);
            } else{
                countLength= (countRest[region])? countRest[region]: 0;
                score = getPercentScoreNormalize(value, countLength, valueRelevance_score_normalize[region]);
                // score = getPercentScore(value, countLength);

            }

            // Almacenamos el resultado manteniendo la estructura de [{ "canarias": score }, { "lisboa": score }]
            percentScore={...percentScore,...{ [region]: score }};
        });
    });
    resScore={[getTitleScore(step)]: percentScore};
    let sumQuestions = (transformValues.value[step][cluster])?
            getSumTotalColumn(transformValues.value[step][cluster], 'Transform')
            :
            getSumTotalColumn(outputValues.value[step][cluster], 'Transform');

    let sumRelevanceNational = getSumTotalColumnRelevance(outputValues.value.Relevance[cluster]);
    let value_relevance=0;
    Object.entries(sumQuestions).forEach(([keyRegion, values]) => {
        values.forEach((e, i) => {
            let ask = questionsChart[step][i];
            if(!ask) return
            if (step == 'Relevance' && i == 0) {
                let countLength=(countRelevance[keyRegion])?countRelevance[keyRegion]:0;
                let percentColumns=getPercentColumns(sumRelevanceNational[keyRegion], countLength)
                if(resScore[ask]){
                    resScore[ask]={...resScore[ask], [keyRegion]: percentColumns};
                }else{
                    resScore = {...resScore, [ask]: {[keyRegion]: percentColumns}};
                }
                value_relevance=percentColumns/100;
            } else {
                let countLength=(countRest[keyRegion])?countRest[keyRegion]:0;
                let normalize_columns_rest= 
                    (ask.includes('Considered'))?
                    getPercentColumnsNormalize((e)?e:0, countLength,value_relevance)
                    :
                    getPercentColumnsNormalize((e)?e:0, countLength, valueRelevance_normalize[keyRegion]/100);
                if(resScore[ask]){
                    resScore[ask]={...resScore[ask], [keyRegion]: normalize_columns_rest};
                }else{
                    resScore = {...resScore, [ask]: {[keyRegion]: normalize_columns_rest}};
                }
            }
        })
    })
    // console.log(resScore);
    return resScore;
}

function getPercentScore(sum, length){
    if(sum==0 && length==0) return 0;
    let res=(sum/length);
    return parseFloat(res.toFixed(2));
}
function getPercentScoreNormalize(sum, length, normalize_relevance){
    if(sum==0 && length==0) return 0;
    let res=(sum/length)*normalize_relevance;
    return parseFloat(res.toFixed(2));
}
function getPercentColumns(sum, length){
    if(sum==0 && length==0) return 0;
    let res=sum/(length*3)*100;
    return parseFloat(res.toFixed(2));
}
function getPercentColumnsNormalize(sum, length, normalize_relevance){
    if(sum==0 && length==0) return 0;
    let res=(sum/(length*3)*100)*normalize_relevance;
    return parseFloat(res.toFixed(2));
}
function getSumTotalColumn(list_blocks, type){
    // let res=0;
    let res= {};
        // console.log('sum --------',list_blocks)
    if(type=='Score') {
        Object.entries(list_blocks || {}).forEach(([block_key, block]) => {
            Object.entries(block).forEach(([key, activity]) => {
                // res += activity;
                Object.entries(activity).forEach(([region, value]) => {
                    if (!res[region]) {
                        res[region] = 0;
                    }
                    res[region] += value;
                });
            });
        });
        // console.log(res)
        return Object.entries(res).map(([region, sum]) => {
            return { [region]: parseFloat(sum.toFixed(3)) }; // Redondeamos a 3 decimales
        });
    }else{
        let resColums= {}
        Object.entries(list_blocks).forEach(([block_key, block]) => {
            Object.entries(block).forEach(([key, activity]) => {
                if (activity && typeof activity === 'object' && activity.length > 0) {
                    for (let region of activity) {
                        Object.entries(region).forEach(([keyRegion, values]) => {
                            // Iteramos sobre los valores del array (por ejemplo, [2, 2])
                            if (!resColums[keyRegion]) {
                                resColums[keyRegion] = new Array(values.length).fill(0); // Crear un array con la misma longitud de los valores
                            }

                            // Sumamos los valores para la región correspondiente
                            values.forEach((value, index) => {
                                resColums[keyRegion][index] += value; // Sumar el valor al índice correspondiente
                            });
                        });
                    }
                }
            });
        });
        Object.keys(resColums).forEach((region) => {
            resColums[region] =resColums[region].map((value) => parseFloat(value.toFixed(3)));
        });
        // resColums=resColums.map((value) => parseFloat((value).toFixed(3)));
        return resColums;
    }
}

function getSumTotalColumnRelevance(list_blocks){
    let resColums={}
    Object.entries(list_blocks).forEach(([block_key, block]) => {
        Object.entries(block).forEach(([key, activity]) => {
            activity.forEach(
                (regionObj) => {
                    // Iteramos sobre cada región dentro del objeto (por ejemplo, "lisboa", "canarias")
                    Object.entries(regionObj).forEach(([region, values]) => {
                        // Si la región aún no existe en resColums, la inicializamos en 0
                        if (!resColums[region]) {
                            resColums[region] = 0;
                        }

                        // Sumamos el primer valor de la región
                        resColums[region] += values[0];
                    });
                });
        });
    });
    Object.keys(resColums).forEach((region) => {
        resColums[region] = parseFloat(resColums[region].toFixed(3));
    })
    // resColums=parseFloat(resColums.toFixed(3));
    return resColums;
}