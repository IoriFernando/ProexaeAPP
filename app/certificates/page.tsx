"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockProjects } from "@/lib/mock-data"
import { CertificateGenerator } from "@/components/certificates/certificate-generator"
import type { User } from "@/lib/types"

export default function CertificatesPage() {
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

  const userProjects = mockProjects.filter((p) => p.coordinatorId === user.id || user.role === "admin")

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Certificados</h1>
          <p className="text-muted-foreground">Gere certificados digitais para os participantes dos projetos</p>
        </div>

        <CertificateGenerator projects={userProjects} />
      </div>
    </div>
  )
}
