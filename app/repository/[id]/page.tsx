"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { mockProjects, mockReports } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Users, Calendar, MapPin, Target, FileText, Download, TrendingUp, Award } from "lucide-react"
import Link from "next/link"
import type { Project } from "@/lib/types"

export default function RepositoryDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [project, setProject] = useState<Project | null>(null)

  useEffect(() => {
    const foundProject = mockProjects.find((p) => p.id === params.id && p.visibility === "public")
    if (foundProject) {
      setProject(foundProject)
    } else {
      router.push("/repository")
    }
  }, [router, params.id])

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  const projectReports = mockReports.filter((r) => r.projectId === project.id)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/repository">
            <Button variant="ghost" size="sm" className="mb-4">
              ← Voltar ao Repositório
            </Button>
          </Link>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-balance">{project.title}</h1>
                <p className="text-lg text-muted-foreground text-pretty">{project.description}</p>
              </div>
              <Button size="lg">
                <Download className="h-4 w-4 mr-2" />
                Baixar Documentos
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-sm">
                {project.category}
              </Badge>
              <Badge variant="outline" className="text-sm">
                {project.department}
              </Badge>
              {project.keywords.map((keyword) => (
                <Badge key={keyword} variant="secondary" className="text-sm">
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Participantes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{project.participants.length}</div>
              <p className="text-xs text-muted-foreground">Membros da equipe</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Duração</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {project.endDate
                  ? Math.ceil(
                      (new Date(project.endDate).getTime() - new Date(project.startDate).getTime()) /
                        (1000 * 60 * 60 * 24 * 30),
                    )
                  : "Em andamento"}
              </div>
              <p className="text-xs text-muted-foreground">{project.endDate ? "Meses" : ""}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Orçamento</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {project.budget ? `R$ ${project.budget.toLocaleString("pt-BR")}` : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Total investido</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Sobre o Projeto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Área de Impacto e Público-Alvo
                  </h4>
                  <p className="text-sm text-muted-foreground mb-1">
                    <strong>Área:</strong> {project.impactArea}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Público:</strong> {project.targetAudience}
                  </p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Objetivos
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {project.objectives.map((obj, index) => (
                      <li key={index}>{obj}</li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    Resultados Alcançados
                  </h4>
                  <p className="text-sm text-muted-foreground">{project.expectedResults}</p>
                </div>
              </CardContent>
            </Card>

            {projectReports.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Relatórios do Projeto</CardTitle>
                  <CardDescription>Acompanhamento das atividades realizadas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {projectReports.map((report) => (
                      <div key={report.id} className="p-4 border rounded-lg space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">Período: {report.period}</h4>
                            <p className="text-sm text-muted-foreground">
                              Enviado em {new Date(report.submittedAt).toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div>
                            <strong>Atividades:</strong>
                            <p className="text-muted-foreground">{report.activities}</p>
                          </div>
                          <div>
                            <strong>Resultados:</strong>
                            <p className="text-muted-foreground">{report.results}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Coordenador(a)</p>
                  <p className="text-sm">{project.coordinatorName}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Departamento</p>
                  <p className="text-sm">{project.department}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Período</p>
                  <p className="text-sm">
                    {new Date(project.startDate).toLocaleDateString("pt-BR")}
                    {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString("pt-BR")}`}
                  </p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <Badge className="mt-1">
                    {project.status === "active"
                      ? "Ativo"
                      : project.status === "completed"
                        ? "Concluído"
                        : project.status === "planning"
                          ? "Planejamento"
                          : "Cancelado"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Equipe</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {project.participants.map((participant) => (
                    <div key={participant.id} className="pb-3 border-b last:border-0 last:pb-0">
                      <p className="font-medium text-sm">{participant.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {participant.role === "coordinator"
                          ? "Coordenador"
                          : participant.role === "collaborator"
                            ? "Colaborador"
                            : "Estudante"}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {project.documents.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Documentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {project.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2 flex-1">
                          <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{doc.title}</p>
                            <p className="text-xs text-muted-foreground">{(doc.size / 1024).toFixed(0)} KB</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
