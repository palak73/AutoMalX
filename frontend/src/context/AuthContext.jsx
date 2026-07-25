import { createContext, useContext, useEffect, useState } from 'react'
import { fetchCurrentUser, loginUser, logoutUser, registerUser } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('automalx_access_token')
    if (!token) {
      setIsLoading(false)
      return
    }
    fetchCurrentUser()
      .then(setUser)
      .catch(() => logoutUser())
      .finally(() => setIsLoading(false))
  }, [])

  async function login(credentials) {
    await loginUser(credentials)
    const me = await fetchCurrentUser()
    setUser(me)
    return me
  }

  async function register(details) {
    return registerUser(details)
  }

  function logout() {
    logoutUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
