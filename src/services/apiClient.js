import axios from "axios";

// Obtener el token si no ha expirado
function getAuthToken() {
  const authData = JSON.parse(window.localStorage.getItem("authToken"));
  if (!authData) return null;

  const now = new Date();
  if (now.getTime() > authData.expiresAt) {
    window.localStorage.removeItem("authToken"); // Eliminar token expirado
    return null;
  }

  return authData.token;
}

const apiClient = axios.create();

apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
