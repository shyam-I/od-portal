"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Role = "student" | "staff" | "hod"

interface User {
  email: string
  role: Role
  name: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: Role) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("od-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email: string, password: string, role: Role) => {
    // Simulate API call - in production, validate against backend
    const userData: User = {
      email,
      role,
      name: email.split("@")[0],
    }
    setUser(userData)
    localStorage.setItem("od-user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("od-user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
