"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockProjects, mockReports, mockUsers, mockEditais } from "@/lib/mock-data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatsCards } from "@/components/admin/stats-cards"
import { UserTable } from "@/components/admin/user-table"
import { ProjectApprovalTable } from "@/components/admin/project-approval-table"
import { EditalForm } from "@/components/admin/edital-form"
import { Shield, Plus, FileText, Calendar, DollarSign } from "lucide-react"
import type { User, Edital } from "@/lib/types"

export default function AdminPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [editais, setEditais] = useState<Edital[]>(mockEditais)
  const [showEditalForm, setShowEditalForm] = useState(false)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    if (currentUser.role !== "admin") {
      router.push("/dashboard")
      return
    }
    setUser(currentUser)
    setLoading(false)
  }, [router])

  const handleCreateEdital = (editalData: Omit<Edital, "id" | "createdAt" | "updatedAt">) => {
    const newEdital: Edital = {
      ...editalData,
      id: `e${editais.length + 1}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setEditais([...editais, newEdital])
    setShowEditalForm(false)
  }

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  const activeProjects = mockProjects.filter((p) => p.status === "active").length
  const activeEditais = editais.filter((e) => e.status === "active")

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Painel Administrativo</h1>
              <p className="text-muted-foreground">Gestão completa do sistema</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8">
          <StatsCards
            totalUsers={mockUsers.length}
            totalProjects={mockProjects.length}
            activeProjects={activeProjects}
            totalReports={mockReports.length}
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="approvals" className="space-y-6">
          <TabsList>
            <TabsTrigger value="approvals">Aprovações</TabsTrigger>
            <TabsTrigger value="editais">Editais</TabsTrigger>
            <TabsTrigger value="users">Usuários</TabsTrigger>
            <TabsTrigger value="projects">Projetos</TabsTrigger>
            <TabsTrigger value="reports">Relatórios</TabsTrigger>
          </TabsList>

          <TabsContent value="approvals">
            <Card>
              <CardHeader>
                <CardTitle>Projetos Pendentes de Aprovação</CardTitle>
                <CardDescription>Revise e aprove novos projetos de extensão</CardDescription>
              </CardHeader>
              <CardContent>
                <ProjectApprovalTable projects={mockProjects} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="editais">
            {showEditalForm ? (
              <EditalForm onSubmit={handleCreateEdital} onCancel={() => setShowEditalForm(false)} />
            ) : (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Gerenciamento de Editais</CardTitle>
                      <CardDescription>Crie e gerencie editais de extensão</CardDescription>
                    </div>
                    <Button onClick={() => setShowEditalForm(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Novo Edital
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {editais.length === 0 ? (
                      <div className="text-center py-12 text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Nenhum edital cadastrado</p>
                        <Button onClick={() => setShowEditalForm(true)} className="mt-4">
                          Criar Primeiro Edital
                        </Button>
                      </div>
                    ) : (
                      <>
                        {activeEditais.length > 0 && (
                          <div className="mb-6">
                            <h3 className="text-lg font-semibold mb-3">Editais Ativos</h3>
                            <div className="grid gap-4">
                              {activeEditais.map((edital) => (
                                <Card key={edital.id} className="border-primary/20">
                                  <CardContent className="p-4">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                          <h4 className="font-semibold text-lg">{edital.title}</h4>
                                          <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                                            Ativo
                                          </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-3">{edital.description}</p>
                                        <div className="flex flex-wrap gap-4 text-sm">
                                          <div className="flex items-center gap-1 text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            <span>Prazo: {edital.deadline.toLocaleDateString("pt-BR")}</span>
                                          </div>
                                          <div className="flex items-center gap-1 text-muted-foreground">
                                            <DollarSign className="h-4 w-4" />
                                            <span>Orçamento: R$ {edital.budget.toLocaleString("pt-BR")}</span>
                                          </div>
                                          <div className="text-muted-foreground">
                                            <span className="font-medium">{edital.category}</span>
                                          </div>
                                        </div>
                                        <div className="mt-3">
                                          <p className="text-xs text-muted-foreground mb-2">
                                            <strong>Requisitos:</strong>
                                          </p>
                                          <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                                            {edital.requirements.slice(0, 3).map((req, i) => (
                                              <li key={i}>{req}</li>
                                            ))}
                                            {edital.requirements.length > 3 && (
                                              <li>+ {edital.requirements.length - 3} mais...</li>
                                            )}
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </div>
                        )}

                        <div>
                          <h3 className="text-lg font-semibold mb-3">Todos os Editais</h3>
                          <div className="space-y-3">
                            {editais.map((edital) => (
                              <div key={edital.id} className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-semibold">{edital.title}</h4>
                                    <span
                                      className={`px-2 py-1 rounded-full text-xs ${
                                        edital.status === "active"
                                          ? "bg-green-100 text-green-700"
                                          : edital.status === "closed"
                                            ? "bg-gray-100 text-gray-700"
                                            : "bg-yellow-100 text-yellow-700"
                                      }`}
                                    >
                                      {edital.status === "active"
                                        ? "Ativo"
                                        : edital.status === "closed"
                                          ? "Encerrado"
                                          : "Rascunho"}
                                    </span>
                                  </div>
                                  <p className="text-sm text-muted-foreground line-clamp-1">{edital.description}</p>
                                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                    <span>{edital.category}</span>
                                    <span>•</span>
                                    <span>Prazo: {edital.deadline.toLocaleDateString("pt-BR")}</span>
                                    <span>•</span>
                                    <span>R$ {edital.budget.toLocaleString("pt-BR")}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Gerenciamento de Usuários</CardTitle>
                <CardDescription>Administre usuários, permissões e acessos</CardDescription>
              </CardHeader>
              <CardContent>
                <UserTable users={mockUsers} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card>
              <CardHeader>
                <CardTitle>Todos os Projetos</CardTitle>
                <CardDescription>Visualize e gerencie todos os projetos do sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockProjects.map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold">{project.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">{project.coordinatorName}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{project.category}</span>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {project.status === "active"
                          ? "Ativo"
                          : project.status === "completed"
                            ? "Concluído"
                            : project.status === "planning"
                              ? "Planejamento"
                              : "Cancelado"}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Relatórios Submetidos</CardTitle>
                <CardDescription>Revise relatórios de acompanhamento dos projetos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockReports.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">Nenhum relatório submetido</div>
                  ) : (
                    mockReports.map((report) => {
                      const project = mockProjects.find((p) => p.id === report.projectId)
                      return (
                        <div key={report.id} className="p-4 border rounded-lg space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold">{project?.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                Período: {report.period} • Enviado por {report.submittedBy}
                              </p>
                            </div>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                report.status === "approved"
                                  ? "bg-green-100 text-green-700"
                                  : report.status === "submitted"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {report.status === "approved"
                                ? "Aprovado"
                                : report.status === "submitted"
                                  ? "Aguardando"
                                  : "Rascunho"}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{report.activities}</p>
                        </div>
                      )
                    })
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
