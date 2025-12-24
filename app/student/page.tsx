"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockProjects, mockEditais } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Award, Clock, Search, Calendar, TrendingUp, Briefcase, MessageSquare } from "lucide-react"
import Link from "next/link"
import type { User } from "@/lib/types"

export default function StudentPage() {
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

  // Projects where user is a participant
  const myProjects = mockProjects.filter((p) => p.participants.some((part) => part.id === user.id))

  const activeProjects = myProjects.filter((p) => p.status === "active")
  const availableProjects = mockProjects.filter((p) => p.status === "active" || p.status === "planning")
  const activeEditais = mockEditais.filter((e) => e.status === "active")

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Portal do Estudante</h1>
          <p className="text-muted-foreground">Explore oportunidades de extensão e desenvolva suas competências</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Minhas Participações</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myProjects.length}</div>
              <p className="text-xs text-muted-foreground">Projetos ativos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Horas de Extensão</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myProjects.length * 20}</div>
              <p className="text-xs text-muted-foreground">Horas acumuladas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Certificados</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myProjects.filter((p) => p.status === "completed").length}</div>
              <p className="text-xs text-muted-foreground">Disponíveis</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Editais Abertos</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeEditais.length}</div>
              <p className="text-xs text-muted-foreground">Inscrições abertas</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Navegue pelas principais funcionalidades</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Link href="/repository">
              <Button>
                <Search className="mr-2 h-4 w-4" />
                Explorar Projetos
              </Button>
            </Link>
            <Link href="/chat">
              <Button variant="outline">
                <MessageSquare className="mr-2 h-4 w-4" />
                Assistente IA
              </Button>
            </Link>
            <Link href="/certificates">
              <Button variant="outline">
                <Award className="mr-2 h-4 w-4" />
                Meus Certificados
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline">
                <BookOpen className="mr-2 h-4 w-4" />
                Minhas Atividades
              </Button>
            </Link>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Active Editais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Editais em Aberto
              </CardTitle>
              <CardDescription>Oportunidades de bolsas e participação</CardDescription>
            </CardHeader>
            <CardContent>
              {activeEditais.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">Nenhum edital ativo no momento</p>
              ) : (
                <div className="space-y-4">
                  {activeEditais.slice(0, 3).map((edital) => (
                    <div key={edital.id} className="p-4 border rounded-lg space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-semibold text-sm">{edital.title}</h4>
                        <Badge variant="default" className="bg-green-100 text-green-700">
                          Aberto
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{edital.description}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          Até {new Date(edital.endDate).toLocaleDateString("pt-BR")}
                        </span>
                        <Button size="sm" variant="outline">
                          Ver Edital
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* My Projects */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Minhas Participações
              </CardTitle>
              <CardDescription>Projetos em que estou envolvido</CardDescription>
            </CardHeader>
            <CardContent>
              {myProjects.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-4">Você ainda não participa de nenhum projeto</p>
                  <Link href="/repository">
                    <Button size="sm">
                      <Search className="mr-2 h-4 w-4" />
                      Explorar Projetos
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {myProjects.slice(0, 3).map((project) => (
                    <div key={project.id} className="p-4 border rounded-lg space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-semibold text-sm">{project.title}</h4>
                        <Badge
                          variant={project.status === "active" ? "default" : "secondary"}
                          className={
                            project.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                          }
                        >
                          {project.status === "active" ? "Ativo" : "Concluído"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {project.participants.length} participantes
                        </span>
                      </div>
                      <Link href={`/projects/${project.id}`}>
                        <Button size="sm" variant="outline" className="w-full bg-transparent">
                          Ver Detalhes
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Available Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Projetos Disponíveis
            </CardTitle>
            <CardDescription>Encontre novos projetos para participar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableProjects.slice(0, 6).map((project) => (
                <div key={project.id} className="p-4 border rounded-lg space-y-3 hover:bg-muted/50 transition-colors">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm line-clamp-1">{project.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Badge variant="outline">{project.category}</Badge>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {project.participants.length}
                    </span>
                  </div>
                  <Link href={`/repository/${project.id}`}>
                    <Button size="sm" variant="outline" className="w-full bg-transparent">
                      Saber Mais
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link href="/repository">
                <Button variant="outline">Ver Todos os Projetos</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
