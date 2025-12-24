"use client"

import { useState, useEffect } from "react"
import { mockProjects } from "@/lib/mock-data"
import { RepositoryCard } from "@/components/repository/repository-card"
import { RepositoryFilters } from "@/components/repository/repository-filters"
import { RepositoryStats } from "@/components/repository/repository-stats"
import { BookOpen, SearchIcon } from "lucide-react"
import type { Project } from "@/lib/types"

export default function RepositoryPage() {
  const publicProjects = mockProjects.filter((p) => p.visibility === "public")
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(publicProjects)

  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    year: "all",
  })

  useEffect(() => {
    let filtered = [...publicProjects]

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

    if (filters.year !== "all") {
      filtered = filtered.filter((p) => new Date(p.startDate).getFullYear().toString() === filters.year)
    }

    setFilteredProjects(filtered)
  }, [filters])

  const totalParticipants = publicProjects.reduce((acc, p) => acc + p.participants.length, 0)
  const uniqueCategories = new Set(publicProjects.map((p) => p.category)).size

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-primary/10 to-background border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-4">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Repositório Público de Projetos</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Conheça os projetos de extensão concluídos pela UEMA e seu impacto na comunidade
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="mb-8">
          <RepositoryStats
            totalProjects={publicProjects.length}
            totalParticipants={totalParticipants}
            peopleImpacted={8930}
            categories={uniqueCategories}
          />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <RepositoryFilters
            onSearchChange={(value) => setFilters((prev) => ({ ...prev, search: value }))}
            onCategoryChange={(value) => setFilters((prev) => ({ ...prev, category: value }))}
            onYearChange={(value) => setFilters((prev) => ({ ...prev, year: value }))}
          />
        </div>

        {/* Results */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16">
            <SearchIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Nenhum projeto encontrado</h3>
            <p className="text-muted-foreground">Tente ajustar os filtros de busca</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground">
                Mostrando <strong>{filteredProjects.length}</strong> projeto(s)
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <RepositoryCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
