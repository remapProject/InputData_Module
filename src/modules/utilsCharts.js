import { ListQuestions } from "@/variables/clusters.js";
import { getCopy } from "@/modules/utils.js";

export function getCategories(step) {
  return ListQuestions[step];
}
export function getCategoriesCluster() {
  return [
    "Relevance",
    "Considered",
    "Findable",
    "Accesible",
    "Interoperable",
    "Reusable",
    "Spatial coverage",
    "Spatial resolution",
    "Temporal resolution",
    "Temporal coverage",
    "Completeness",
    "Accuracy",
    "Consistency",
  ];
}
export function getInverseNameSeries(name) {
  const nameMapping = {
    MPAs: "Conservation & designated sites",
    "Socio-economic": "Socio-economic information",
    "Activities marine": "Operative maritime activities and Planning",
    Governance: "Governance information",
  };

  return nameMapping[name] || name;
}

export function setSeriesNormalizar(data) {
  const existingRegions = Object.values(data)
    .flat()
    .reduce((regions, item) => {
      if (item && item.name && !regions.includes(item.name)) {
        regions.push(item.name);
      }
      return regions;
    }, []);
  for (const key in data) {
    if (Array.isArray(data[key])) {
      // Normalizar cada sección con las regiones existentes
      data[key] = existingRegions.map((region) => {
        const existingData = getCopy(
          data[key].find((item) => item.name === region)
        );
        return existingData || { name: region, group: region, data: [] };
      });
    }
  }
  return data;
}
