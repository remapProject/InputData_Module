import { SHARED_LINKS_API_URL } from "@/config/api";
import apiClient from "./apiClient";

// Guardar un enlace compartido
export const saveSharedLink = async (data) => {
  try {
    const response = await apiClient.post(SHARED_LINKS_API_URL, data);
    return response.data;
  } catch (error) {
    if (error.response?.status === 400 && error.response.data.exists) {
      return null;
    }
    throw error.response?.data || error.message;
  }
};

// Obtener un enlace compartido por hash
export const getSharedLink = async (hash) => {
  try {
    const response = await apiClient.get(`${SHARED_LINKS_API_URL}/${hash}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Compartir un análisis o colección
export const shareEditItem = async ({ shareType, email, itemId }) => {
  try {
    const response = await apiClient.post(`${SHARED_LINKS_API_URL}/share`, {
      shareType,
      email,
      itemId,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const sendInvitationLink = async (email) => {
  try {
    const response = await apiClient.post(`${SHARED_LINKS_API_URL}/invite`, {
      email,
    });
    return response;
  } catch (error) {
    throw error;
  }
};
