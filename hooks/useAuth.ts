'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

// fake auth hook - just checks localStorage
// TODO: replace with real auth later
export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    setIsAuthenticated(!!token)
    setIsLoading(false)
  }, [])

  const login = (email: string, password: string) => {
    // just store a fake token
    localStorage.setItem('auth_token', 'fake-jwt-token')
    setIsAuthenticated(true)
    router.push('/dashboard')
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    setIsAuthenticated(false)
    router.push('/login')
  }

  return { isAuthenticated, isLoading, login, logout }
}
