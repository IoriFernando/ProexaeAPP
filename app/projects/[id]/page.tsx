"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockProjects, mockReports } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Users,
  Calendar,
  MapPin,
  Target,
  FileText,
  Download,
  Edit,
  Trash2,
  UserPlus,
  Upload,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import type { Project } from "@/lib/types"

export default function ProjectDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [user, setUser] = useState(getCurrentUser())
  const [project, setProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    const foundProject = mockProjects.find((p) => p.id === params.id)
    if (foundProject) {
      setProject(foundProject)
    } else {
      router.push("/projects")
    }
  }, [user, router, params.id])

  if (!user || !project) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  const statusConfig = {
    planning: { label: "Planejamento", class: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" },
    active: { label: "Ativo", class: "bg-green-100 text-green-700 hover:bg-green-100" },
    completed: { label: "Concluído", class: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
    cancelled: { label: "Cancelado", class: "bg-gray-100 text-gray-700 hover:bg-gray-100" },
  }

  const status = statusConfig[project.status]
  const projectReports = mockReports.filter((r) => r.projectId === project.id)
  const isCoordinator = user.id === project.coordinatorId || user.role === "admin"

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold">{project.title}</h1>
                <Badge className={status.class}>{status.label}</Badge>
              </div>
              <p className="text-muted-foreground">{project.description}</p>
            </div>
            {isCoordinator && (
              <div className="flex gap-2">
                <Link href={`/projects/${project.id}/edit`}>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                </Link>
                <Button variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Excluir
                </Button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{project.category}</Badge>
            <Badge variant="outline">{project.department}</Badge>
            {project.keywords.map((keyword) => (
              <Badge key={keyword} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="participants">Participantes</TabsTrigger>
            <TabsTrigger value="documents">Documentos</TabsTrigger>
            <TabsTrigger value="reports">Relatórios</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  <CardTitle className="text-sm font-medium">Documentos</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{project.documents.length}</div>
                  <p className="text-xs text-muted-foreground">Arquivos anexados</p>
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
                  <p className="text-xs text-muted-foreground">Total aprovado</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Informações do Projeto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Período
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Início: {new Date(project.startDate).toLocaleDateString("pt-BR")}
                    {project.endDate && ` • Término: ${new Date(project.endDate).toLocaleDateString("pt-BR")}`}
                  </p>
                </div>

                <Separator />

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
                  <h4 className="font-semibold mb-2">Resultados Esperados</h4>
                  <p className="text-sm text-muted-foreground">{project.expectedResults}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="participants" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Participantes do Projeto</CardTitle>
                    <CardDescription>Equipe envolvida no projeto</CardDescription>
                  </div>
                  {isCoordinator && (
                    <Button size="sm">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Adicionar
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.participants.map((participant) => (
                    <div key={participant.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-semibold">{participant.name}</p>
                        <p className="text-sm text-muted-foreground">{participant.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {participant.role === "coordinator"
                              ? "Coordenador"
                              : participant.role === "collaborator"
                                ? "Colaborador"
                                : "Estudante"}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Desde {new Date(participant.joinedAt).toLocaleDateString("pt-BR")}
                          </span>
                        </div>
                      </div>
                      {isCoordinator && participant.role !== "coordinator" && (
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Documentos do Projeto</CardTitle>
                    <CardDescription>Propostas, relatórios, certificados e outros arquivos</CardDescription>
                  </div>
                  {isCoordinator && (
                    <Button size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {project.documents.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Nenhum documento anexado ainda</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {project.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 text-muted-foreground" />
                          <div>
                            <p className="font-semibold">{doc.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {doc.uploadedBy} • {new Date(doc.uploadedAt).toLocaleDateString("pt-BR")} •{" "}
                              {(doc.size / 1024).toFixed(0)} KB
                            </p>
                            <Badge variant="outline" className="text-xs mt-1">
                              {doc.type === "proposal"
                                ? "Proposta"
                                : doc.type === "report"
                                  ? "Relatório"
                                  : doc.type === "certificate"
                                    ? "Certificado"
                                    : "Outro"}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          {isCoordinator && (
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Relatórios de Acompanhamento</CardTitle>
                    <CardDescription>Relatórios mensais e parciais do projeto</CardDescription>
                  </div>
                  {isCoordinator && (
                    <Link href={`/reports/new?projectId=${project.id}`}>
                      <Button size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Novo Relatório
                      </Button>
                    </Link>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {projectReports.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Nenhum relatório enviado ainda</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projectReports.map((report) => (
                      <div key={report.id} className="p-4 border rounded-lg space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">Relatório - {report.period}</h4>
                            <p className="text-sm text-muted-foreground">
                              Enviado por {report.submittedBy} em{" "}
                              {new Date(report.submittedAt).toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                          <Badge
                            className={
                              report.status === "approved"
                                ? "bg-green-100 text-green-700"
                                : report.status === "submitted"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                            }
                          >
                            {report.status === "approved"
                              ? "Aprovado"
                              : report.status === "submitted"
                                ? "Enviado"
                                : "Rascunho"}
                          </Badge>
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
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
