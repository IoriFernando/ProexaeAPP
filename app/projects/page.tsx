"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { mockProjects } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/projects/project-card"
import { ProjectFilters } from "@/components/projects/project-filters"
import { Plus, FolderOpen } from "lucide-react"
import Link from "next/link"
import type { Project } from "@/lib/types"

export default function ProjectsPage() {
  const router = useRouter()
  const [user, setUser] = useState(getCurrentUser())
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(mockProjects)

  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    status: "all",
  })

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
  }, [user, router])

  useEffect(() => {
    let filtered = [...projects]

    if (filters.search) {
      const search = filters.search.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search) ||
          p.keywords.some((k) => k.toLowerCase().includes(search)),
      )
    }

    if (filters.category !== "all") {
      filtered = filtered.filter((p) => p.category === filters.category)
    }

    if (filters.status !== "all") {
      filtered = filtered.filter((p) => p.status === filters.status)
    }

    setFilteredProjects(filtered)
  }, [filters, projects])

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Projetos de Extensão</h1>
            <p className="text-muted-foreground">Gerencie todos os seus projetos</p>
          </div>
          <Link href="/projects/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Projeto
            </Button>
          </Link>
        </div>

        <div className="mb-6">
          <ProjectFilters
            onSearchChange={(value) => setFilters((prev) => ({ ...prev, search: value }))}
            onCategoryChange={(value) => setFilters((prev) => ({ ...prev, category: value }))}
            onStatusChange={(value) => setFilters((prev) => ({ ...prev, status: value }))}
          />
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-16">
            <FolderOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Nenhum projeto encontrado</h3>
            <p className="text-muted-foreground mb-6">
              {filters.search || filters.category !== "all" || filters.status !== "all"
                ? "Tente ajustar os filtros de busca"
                : "Comece criando seu primeiro projeto"}
            </p>
            {!filters.search && filters.category === "all" && filters.status === "all" && (
              <Link href="/projects/new">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Criar Projeto
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
