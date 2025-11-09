import { REPORT_API_URL } from "@/config/api";
import apiClient from "./apiClient";
export const downloadReport = async (arrayCollections) => {
  try {
    const response = await apiClient.post( `${REPORT_API_URL}/generate`, { data: arrayCollections }, { responseType: "blob" });
    const blob = response.data;
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "reports.zip");
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const downloadReportPPT = async (images) => {
  const base64Images = images.map((img) => {
    return img.startsWith("data:image/") ? img : `data:image/png;base64,${img}`;
  });

  try {
    const response = await apiClient.post(`${REPORT_API_URL}/generate-ppt`, {images: base64Images,}, { responseType: "blob" });
    const blob = await response.data;
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.setAttribute("download", "charts.pptx");
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
