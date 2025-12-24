"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockProjects } from "@/lib/mock-data"
import { ProjectAnalytics } from "@/components/analytics/project-analytics"
import { BarChart3 } from "lucide-react"
import type { User } from "@/lib/types"

export default function AnalyticsPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    setUser(currentUser)
    setLoading(false)
  }, [router])

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  const projectsToAnalyze =
    user.role === "admin" ? mockProjects : mockProjects.filter((p) => p.coordinatorId === user.id)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Analytics e Relatórios</h1>
              <p className="text-muted-foreground">
                Visualize estatísticas e métricas {user.role === "admin" ? "de todos os projetos" : "dos seus projetos"}
              </p>
            </div>
          </div>
        </div>

        <ProjectAnalytics projects={projectsToAnalyze} />
      </div>
    </div>
  )
}
