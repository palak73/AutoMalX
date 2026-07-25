import api from "./axios";

export const getDashboardStats = async () => {
  const { data } = await api.get("/dashboard/stats");
  return data;
};

export const getRecentAnalyses = async () => {
  const { data } = await api.get("/dashboard/recent");
  return data;
};

export const getThreatDistribution = async () => {
  const { data } = await api.get("/dashboard/threat-distribution");
  return data;
};

export const getFileTypes = async () => {
  const { data } = await api.get("/dashboard/file-types");
  return data;
};