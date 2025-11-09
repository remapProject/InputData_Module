import { ANALYSIS_API_URL } from "@/config/api";
import apiClient from "./apiClient";

export const createAnalyses = async (owner, name) => {
  try {
    const response = await apiClient.post(`${ANALYSIS_API_URL}`, {
      owner,
      name,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAnalyses = async (owner) => {
  try {
    const response = await apiClient.get(`${ANALYSIS_API_URL}/${owner}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAnalysisById = async (id, owner) => {
  try {
    const response = await apiClient.get(`${ANALYSIS_API_URL}/${owner}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteAnalysis = async (id) => {
  try {
    const response = await apiClient.delete(`${ANALYSIS_API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

