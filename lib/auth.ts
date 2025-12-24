import type { User, UserRole } from "./types"

// Mock authentication - replace with real auth later
let currentUser: User | null = null

export function login(email: string, password: string): User | null {
  // Mock login - replace with real authentication
  const mockUsers: User[] = [
    {
      id: "1",
      email: "admin@uema.br",
      name: "Administrador UEMA",
      role: "admin",
      createdAt: new Date(),
    },
    {
      id: "2",
      email: "professor@uema.br",
      name: "Prof. João Silva",
      role: "professor",
      department: "Ciência da Computação",
      registrationNumber: "PROF-001",
      createdAt: new Date(),
    },
    {
      id: "3",
      email: "aluno@uema.br",
      name: "Maria Santos",
      role: "student",
      department: "Ciência da Computação",
      registrationNumber: "EST-2023-001",
      createdAt: new Date(),
    },
  ]

  const user = mockUsers.find((u) => u.email === email && password === "demo123")
  if (user) {
    currentUser = user
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(user))
    }
  }
  return user
}

export function logout() {
  currentUser = null
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
  }
}

export function getCurrentUser(): User | null {
  if (currentUser) return currentUser

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("user")
    if (stored) {
      currentUser = JSON.parse(stored)
      return currentUser
    }
  }

  return null
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}

export function hasRole(roles: UserRole[]): boolean {
  const user = getCurrentUser()
  return user ? roles.includes(user.role) : false
}
