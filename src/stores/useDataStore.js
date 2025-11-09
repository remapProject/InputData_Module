import { defineStore } from "pinia";
import { ref, toRaw } from "vue";
import { getAnalyses } from "@/services/analysisService";
import { getAll, updateAnalysisIds } from "@/services/collectionService";

export const useDataStore = defineStore("dataStore", () => {
  const analyses = ref([]);
  const collections = ref([]);
  const owner = ref(null);
  const selectedAnalysis = ref(null);
  const selectedHeaderAnalysis = ref(null);

  async function fetchAnalysesAndCollections(newOwner) {
    owner.value = newOwner;
    const [fetchedAnalyses, fetchedCollections] = await Promise.all([
      getAnalyses(owner.value),
      getAll(owner.value),
    ]);
    analyses.value = fetchedAnalyses;
    collections.value = fetchedCollections;
  }

  async function toggleCollectionAssociation(collection, analysisId) {
    const isAssociated = collection.analysisIds.includes(analysisId);
    if (isAssociated) {
      collection.analysisIds = collection.analysisIds.filter(
        (id) => id !== analysisId
      );
    } else {
      collection.analysisIds.push(analysisId);
    }
    await updateAnalysisIds(collection._id, collection.analysisIds);
    await fetchAnalysesAndCollections(owner.value);
  }

  function updateSelectedAnalysis(analysis) {
    selectedAnalysis.value = analysis;
  }

  function updateSelectedHeaderAnalysis(analysis) {
    selectedHeaderAnalysis.value = analysis;
  }

  function getInfoCollection(id){
    let res=toRaw(collections.value).find((collection) => collection._id === id)
    return res;
  }
  return {
    analyses,
    collections,
    owner,
    selectedAnalysis,
    selectedHeaderAnalysis,
    fetchAnalysesAndCollections,
    toggleCollectionAssociation,
    updateSelectedAnalysis,
    updateSelectedHeaderAnalysis,
    getInfoCollection
  };
});
