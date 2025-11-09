import { COLLECTIONS_API_URL } from "@/config/api";
import apiClient from "./apiClient";

export const getAll = async (owner) => {
  try {
    const response = await apiClient.get(`${COLLECTIONS_API_URL}/${owner}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllByAnalysis = async (analysisId, owner) => {
  try {
    const response = await apiClient.get(
      `${COLLECTIONS_API_URL}/${owner}/${analysisId}`
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getCollectionsById = async (id) => {
  try {
    const response = await apiClient.get(`${COLLECTIONS_API_URL}/id/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const create = async (data) => {
  try {
    //console.log(data);
    const response = await apiClient.post(COLLECTIONS_API_URL, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const update = async (id, data) => {
  try {
    const response = await apiClient.put(`${COLLECTIONS_API_URL}/${id}`, {
      data,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateAnalysisIds = async (collectionId, analysisIds) => {
  const updates = { analysisIds };

  try {
    const response = await apiClient.put(
      `${COLLECTIONS_API_URL}/${collectionId}`,
      updates
    );
    return response.data;
  } catch (error) {
    console.error("Error al actualizar la colección:", error);
  }
};

export const deleteById = async (id) => {
  try {
    const response = await apiClient.delete(`${COLLECTIONS_API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const duplicateCollectionById = async (id, newName, owner) => {
  try {
    const response = await apiClient.post(
      `${COLLECTIONS_API_URL}/${id}/duplicate`,
      {
        newName,
        owner
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const processFile = async (formData) => {
  try {
    const response = await apiClient.post(
      `${COLLECTIONS_API_URL}/process-file`,
      formData
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
