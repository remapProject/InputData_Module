import {
  colorsCluster,
  seriesCluster,
  seriesScoreCategory,
  seriesScoreCluster,
} from "@/variables/chartOptions.js";
import {
  getNamesScore,
  getValuesPercent,
  getValuesScore,
} from "@/modules/countRow.js";
import {
  getCategories,
  getCategoriesCluster,
  setSeriesNormalizar,
} from "@/modules/utilsCharts.js";
import { getAllNameScoreClusters, getCopy, getKey, getAllClusters } from "@/modules/utils.js";
import { transformValues } from "@/variables/store.js";
import { ListNameClusters } from "@/variables/clusters.js";

// export const namesScore=getNamesScore();
// export const namesSteps=getKey(transformValues.value);
/**Gráfica vieja**/
export function setSeriesCategory() {
  const namesSteps = getKey(transformValues.value);
  // seriesCategory.value={};
  // namesSteps.forEach((step)=>{
  //     let namesSeries=getNamesAskStep(step);
  //     let res=[];
  //
  //     namesSeries.forEach((e)=>{
  //         // console.log(e);
  //         res.push({name: e, data: getValuesAsk(e) })
  //     });
  //     seriesCategory.value={...seriesCategory.value,[step]: res};
  // });
}

/**Gráfica vieja**/
export function getSeries(nameStep) {
  // const namesSteps=getKey(transformValues.value);
  // let i= namesSteps.findIndex((e)=> e==nameStep)
  // if(i!=-1){
  //     return seriesCategory.value[namesSteps[i]];
  // }else{
  //     return [{name: undefined, data: []}]
  // }
}
//____________________________________________________________
export function setSeriesScoreCategory() {
  const namesScore = getNamesScore();
  seriesScoreCategory.value = {};
  namesScore.forEach((e, i) => {
    let values = getValuesScore(e);
    const regions = Object.keys(values[0]);
    // for (const key in values) {
    // Extraer las regiones (keys de cada objeto dentro del array)

    // Crear un array para cada región con su nombre y un array de datos
    values = regions.map((region) => {
      return {
        name: region,
        data: values.map((item) => item[region]),
      };
    });
    // }
    seriesScoreCategory.value = {
      ...getCopy(seriesScoreCategory.value),
      [e]: values,
    };
  });
  // seriesScoreCategory.value=setSeriesNormalizar(seriesScoreCategory.value);
}
export function getSeriesScores(nameScore) {
  return seriesScoreCategory.value[nameScore]
    ? getCopy(seriesScoreCategory.value[nameScore])
    : [];
}

export function setSeriesClusters() {
  let list_name_column = getCategoriesCluster();
  for (let i = 0; i < ListNameClusters.length; i++) {
    let values = getValuesPercent(ListNameClusters[i]);
    const data = [];
    if (values != null) {
      values = Object.fromEntries(
        Object.entries(values).filter(([key]) => !key.includes("scores"))
      );
      const regions = Object.keys(values[Object.keys(values)[0]]);
      regions.forEach((region) => {
        data.push({
          name: region,
          group: region,
          data: list_name_column.map((key) => values[key]?.[region] || 0),
        });
      });
    }
    let nameCluster = getAllClusters()[i];
    if (seriesCluster.value[nameCluster]) {
      seriesCluster.value[nameCluster] = data;
    } else {
      seriesCluster.value = {
        ...getCopy(seriesCluster.value),
        [nameCluster]: data,
      };
    }
  }
  seriesCluster.value = setSeriesNormalizar(seriesCluster.value);
}
export function getSeriesClusters(nameCluster) {
  const options = getCategoriesCluster();
  if (!seriesCluster.value[nameCluster]) {
    return [];
  }
  const totalValues = seriesCluster.value[nameCluster].length;
  const colors = generateColorsCluster(options.length, totalValues);

  seriesCluster.value[nameCluster].forEach((item, index) => {
    const data = typeof item.data[0] === "number" ? [...item.data] : [];
    let count = index;
    if (data.length === 0) return;
    item.data.forEach((element, i) => {
      item.data[i] = {
        x: options[i],
        y: element,
        fillColor: colors[count],
      };
      count += totalValues;
    });
  });
  return seriesCluster.value[nameCluster]
    ? getCopy(seriesCluster.value[nameCluster])
    : [];
}

function generateColorsCluster(numCategories, numSeries) {
  let colors = [];
  for (let i = 0; i < numCategories; i++) {
    let color = "";
    if (i < 2) color = colorsCluster[0];
    else if (i < 6) color = colorsCluster[1];
    else if (i < 10) color = colorsCluster[2];
    else color = colorsCluster[3];
    for (let j = 0; j < numSeries; j++) {
      const opacity = (numSeries - j) / numSeries;
      colors.push(hexToRgba(color, opacity));
    }
  }
  return colors;
}

export function setSeriesScoreClusters() {
  let list_name_column = getAllNameScoreClusters();
  for (let i = 0; i < ListNameClusters.length; i++) {
    let values = getValuesPercent(ListNameClusters[i]);
    const data = [];
    if (values != null) {
      values = Object.fromEntries(
        Object.entries(values).filter(([key]) => key.includes("Score"))
      );
      const regions = Object.keys(values[Object.keys(values)[0]]);

      regions.forEach((region) => {
        data.push({
          name: region,
          group: region,
          data: list_name_column.map((key) => values[key]?.[region] || 0),
        });
      });
    }
    let nameCluster = ListNameClusters[i];
    if (seriesScoreCluster.value[nameCluster]) {
      seriesScoreCluster.value[nameCluster] = data;
    } else {
      seriesScoreCluster.value = {
        ...getCopy(seriesScoreCluster.value),
        [nameCluster]: data,
      };
    }
  }
  seriesScoreCluster.value = setSeriesNormalizar(seriesScoreCluster.value);
}
export function getSeriesScoreClusters(nameCluster) {
  const options = getAllNameScoreClusters();
  if (!seriesScoreCluster.value[nameCluster]) {
    return [];
  }
  const totalValues = seriesScoreCluster.value[nameCluster].length;
  const colors = generateColorsScoreCluster(options.length, totalValues);
  seriesScoreCluster.value[nameCluster].forEach((item, index) => {
    const data = typeof item.data[0] === "number" ? [...item.data] : [];

    let count = index;

    if (data.length === 0) return;
    item.data.forEach((element, i) => {
      item.data[i] = {
        x: options[i],
        y: element,
        fillColor: colors[count],
      };
      count += totalValues;
    });
  });
  return seriesScoreCluster.value[nameCluster]
    ? seriesScoreCluster.value[nameCluster]
    : [];
}
function generateColorsScoreCluster(numCategories, numSeries) {
  let colors = [];
  for (let i = 0; i < numCategories; i++) {
    for (let j = 0; j < numSeries; j++) {
      const opacity = (numSeries - j) / numSeries;
      colors.push(hexToRgba(colorsCluster[i], opacity));
    }
  }
  return colors;
}

function hexToRgba(hex, alpha) {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

//**No se usa innecesario
export function setSeriesStepClusters(nameCluster) {
  // seriesStepsCluster.value=getAllValuesStep(nameCluster);
}
export function getSeriesStepClusters(step) {
  let values = [
    { name: step, data: [] },
    { name: "", data: Array(getCategories(step).length).fill(100) },
  ];
  return values;
}
