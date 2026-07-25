import api from "../api/axios";

export async function downloadReport(analysisId) {
  const response = await api.get(`/reports/${analysisId}`, {
    responseType: "blob",
  });

  const file = new Blob([response.data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(file);

  const link = document.createElement("a");

  link.href = url;
  link.download = `analysis_${analysisId}.pdf`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
}