"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Project } from "@/lib/types"
import { getCurrentUser } from "@/lib/auth"

interface ProjectFormProps {
  project?: Project
  mode: "create" | "edit"
}

export function ProjectForm({ project, mode }: ProjectFormProps) {
  const router = useRouter()
  const user = getCurrentUser()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    title: project?.title || "",
    description: project?.description || "",
    category: project?.category || "",
    department: project?.department || user?.department || "",
    startDate: project?.startDate ? new Date(project.startDate).toISOString().split("T")[0] : "",
    endDate: project?.endDate ? new Date(project.endDate).toISOString().split("T")[0] : "",
    status: project?.status || "planning",
    impactArea: project?.impactArea || "",
    targetAudience: project?.targetAudience || "",
    objectives: project?.objectives?.join("\n") || "",
    expectedResults: project?.expectedResults || "",
    budget: project?.budget?.toString() || "",
    keywords: project?.keywords?.join(", ") || "",
    visibility: project?.visibility || "internal",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Mock save - replace with real API call
    console.log("[v0] Saving project:", formData)

    setTimeout(() => {
      router.push("/projects")
    }, 1000)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informações Básicas</CardTitle>
          <CardDescription>Dados fundamentais do projeto</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título do Projeto *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Ex: Alfabetização Digital para Idosos"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Descreva o projeto de forma clara e objetiva..."
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Categoria *</Label>
              <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Educação">Educação</SelectItem>
                  <SelectItem value="Saúde">Saúde</SelectItem>
                  <SelectItem value="Meio Ambiente">Meio Ambiente</SelectItem>
                  <SelectItem value="Cultura">Cultura</SelectItem>
                  <SelectItem value="Tecnologia">Tecnologia</SelectItem>
                  <SelectItem value="Direitos Humanos">Direitos Humanos</SelectItem>
                  <SelectItem value="Desenvolvimento Social">Desenvolvimento Social</SelectItem>
                  <SelectItem value="Outro">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">Departamento *</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => handleChange("department", e.target.value)}
                placeholder="Ex: Ciência da Computação"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Data de Início *</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">Data de Término (prevista)</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => handleChange("endDate", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Planejamento</SelectItem>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="completed">Concluído</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="visibility">Visibilidade *</Label>
              <Select value={formData.visibility} onValueChange={(value) => handleChange("visibility", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Público</SelectItem>
                  <SelectItem value="internal">Interno</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detalhes do Projeto</CardTitle>
          <CardDescription>Objetivos, público-alvo e resultados esperados</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="impactArea">Área de Impacto *</Label>
            <Input
              id="impactArea"
              value={formData.impactArea}
              onChange={(e) => handleChange("impactArea", e.target.value)}
              placeholder="Ex: Comunidade do Bairro Centro"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAudience">Público-Alvo *</Label>
            <Input
              id="targetAudience"
              value={formData.targetAudience}
              onChange={(e) => handleChange("targetAudience", e.target.value)}
              placeholder="Ex: Pessoas acima de 60 anos"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="objectives">Objetivos (um por linha) *</Label>
            <Textarea
              id="objectives"
              value={formData.objectives}
              onChange={(e) => handleChange("objectives", e.target.value)}
              placeholder="Promover inclusão digital&#10;Reduzir isolamento social&#10;Capacitar para serviços digitais"
              rows={4}
              required
            />
            <p className="text-xs text-muted-foreground">Digite cada objetivo em uma linha separada</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="expectedResults">Resultados Esperados *</Label>
            <Textarea
              id="expectedResults"
              value={formData.expectedResults}
              onChange={(e) => handleChange("expectedResults", e.target.value)}
              placeholder="Descreva os resultados que espera alcançar..."
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">Orçamento (R$)</Label>
            <Input
              id="budget"
              type="number"
              value={formData.budget}
              onChange={(e) => handleChange("budget", e.target.value)}
              placeholder="0.00"
              step="0.01"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="keywords">Palavras-chave</Label>
            <Input
              id="keywords"
              value={formData.keywords}
              onChange={(e) => handleChange("keywords", e.target.value)}
              placeholder="Ex: inclusão digital, terceira idade, tecnologia"
            />
            <p className="text-xs text-muted-foreground">Separe as palavras-chave por vírgula</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Salvando..." : mode === "create" ? "Criar Projeto" : "Salvar Alterações"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
