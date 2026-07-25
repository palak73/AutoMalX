import api from "../api/axios";

export async function getAnalysis(id) {
  const { data } = await api.get(`/analysis/${id}`);
  return data;
}

export async function downloadReport(id) {
  const response = await api.get(`/reports/${id}`, {
    responseType: "blob",
  });

  return response.data;
}