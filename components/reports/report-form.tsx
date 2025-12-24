"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockProjects } from "@/lib/mock-data"
import { getCurrentUser } from "@/lib/auth"

interface ReportFormProps {
  projectId?: string
}

export function ReportForm({ projectId }: ReportFormProps) {
  const router = useRouter()
  const user = getCurrentUser()
  const userProjects = mockProjects.filter((p) => p.coordinatorId === user?.id)

  const [formData, setFormData] = useState({
    projectId: projectId || "",
    period: "",
    activities: "",
    results: "",
    challenges: "",
    nextSteps: "",
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    console.log("[v0] Submitting report:", formData)

    setTimeout(() => {
      router.push("/dashboard")
    }, 1000)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informações do Relatório</CardTitle>
          <CardDescription>Preencha os dados do relatório de acompanhamento</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="projectId">Projeto *</Label>
            <Select value={formData.projectId} onValueChange={(value) => handleChange("projectId", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o projeto" />
              </SelectTrigger>
              <SelectContent>
                {userProjects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="period">Período (Mês/Ano) *</Label>
            <Input
              id="period"
              value={formData.period}
              onChange={(e) => handleChange("period", e.target.value)}
              placeholder="Ex: 03/2024"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="activities">Atividades Realizadas *</Label>
            <Textarea
              id="activities"
              value={formData.activities}
              onChange={(e) => handleChange("activities", e.target.value)}
              placeholder="Descreva as atividades desenvolvidas no período..."
              rows={5}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="results">Resultados Obtidos *</Label>
            <Textarea
              id="results"
              value={formData.results}
              onChange={(e) => handleChange("results", e.target.value)}
              placeholder="Descreva os resultados alcançados..."
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="challenges">Desafios e Dificuldades</Label>
            <Textarea
              id="challenges"
              value={formData.challenges}
              onChange={(e) => handleChange("challenges", e.target.value)}
              placeholder="Relate os desafios encontrados e como foram (ou serão) superados..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="nextSteps">Próximos Passos *</Label>
            <Textarea
              id="nextSteps"
              value={formData.nextSteps}
              onChange={(e) => handleChange("nextSteps", e.target.value)}
              placeholder="Descreva as próximas ações planejadas..."
              rows={4}
              required
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Enviar Relatório"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
