"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { ProjectForm } from "@/components/projects/project-form"

export default function NewProjectPage() {
  const router = useRouter()
  const [user, setUser] = useState(getCurrentUser())

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
  }, [user, router])

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Novo Projeto de Extensão</h1>
          <p className="text-muted-foreground">Preencha as informações abaixo para criar um novo projeto</p>
        </div>

        <ProjectForm mode="create" />
      </div>
    </div>
  )
}
