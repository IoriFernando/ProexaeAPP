"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { ReportForm } from "@/components/reports/report-form"

export default function NewReportPage() {
  const router = useRouter()
  const [user, setUser] = useState(getCurrentUser())
  const [projectId, setProjectId] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const id = params.get("projectId")
      if (id) setProjectId(id)
    }
  }, [user, router])

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Novo Relatório de Acompanhamento</h1>
          <p className="text-muted-foreground">Envie o relatório periódico de atividades do seu projeto</p>
        </div>

        <ReportForm projectId={projectId} />
      </div>
    </div>
  )
}
