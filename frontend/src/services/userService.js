import api from "../api/axios";

export async function getCurrentUser() {
    const { data } = await api.get("/users/me");
    return data;
}