import api from "../api/axios";

export async function getHistory() {

    const { data } = await api.get("/history/");

    return data;

}
export async function deleteAnalysis(id) {

    await api.delete(`/analysis/${id}`);

}