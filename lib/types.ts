export type UserRole = "admin" | "professor" | "student" | "visitor"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  department?: string
  registrationNumber?: string
  createdAt: Date
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  startDate: Date
  endDate?: Date
  status: "planning" | "active" | "completed" | "cancelled"
  coordinatorId: string
  coordinatorName: string
  department: string
  participants: Participant[]
  documents: Document[]
  impactArea: string
  targetAudience: string
  objectives: string[]
  expectedResults: string
  budget?: number
  keywords: string[]
  visibility: "public" | "internal"
  createdAt: Date
  updatedAt: Date
}

export interface Participant {
  id: string
  userId: string
  name: string
  role: "coordinator" | "collaborator" | "student"
  email: string
  joinedAt: Date
}

export interface Document {
  id: string
  projectId: string
  title: string
  type: "proposal" | "report" | "certificate" | "other"
  fileUrl: string
  uploadedBy: string
  uploadedAt: Date
  size: number
}

export interface Report {
  id: string
  projectId: string
  period: string
  activities: string
  results: string
  challenges: string
  nextSteps: string
  submittedBy: string
  submittedAt: Date
  status: "draft" | "submitted" | "approved"
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface Edital {
  id: string
  title: string
  description: string
  category: string
  deadline: Date
  budget: number
  requirements: string[]
  documents: string[]
  status: "active" | "closed" | "draft"
  createdBy: string
  createdAt: Date
  updatedAt: Date
}
