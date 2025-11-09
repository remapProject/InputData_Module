import {outputValues, scoreGlobal, transformValues} from "@/variables/store.js";
import {getScoreRow} from "@/rules/rules.js";
import {getCopy} from "@/modules/utils.js";

export function setScoreGlobal(){
    scoreGlobal.value=[];
        let resScoreList= {};
        Object.entries(transformValues.value).forEach(([keyStep, list_clusters])=> {
            Object.entries(list_clusters).forEach(([keycluster, list_blocks]) => {
                if (!resScoreList[keyStep]) {
                    resScoreList[keyStep] = getScoreRow(list_blocks, keycluster, keyStep);
                } else {
                    resScoreList[keyStep] = {...resScoreList[keyStep], ...getScoreRow(list_blocks, keycluster, keyStep)}
                }
            })
        })
        scoreGlobal.value= {...resScoreList};
}