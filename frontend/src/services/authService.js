import api from "../api/axios";

export async function registerUser({ fullName, email, password }) {
  const { data } = await api.post('/auth/register', {
    full_name: fullName,
    email,
    password,
  })
  return data
}

export async function loginUser({ email, password }) {
  const { data } = await api.post('/auth/login', { email, password })
  localStorage.setItem('automalx_access_token', data.access_token)
  localStorage.setItem('automalx_refresh_token', data.refresh_token)
  return data
}

export async function fetchCurrentUser() {
  const { data } = await api.get('/users/me')
  return data
}

export function logoutUser() {
  localStorage.removeItem('automalx_access_token')
  localStorage.removeItem('automalx_refresh_token')
}
