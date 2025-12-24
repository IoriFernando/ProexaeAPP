import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/lib/types"
import { Users, Calendar, MapPin, Eye } from "lucide-react"

interface ProjectCardProps {
  project: Project
  showActions?: boolean
}

export function ProjectCard({ project, showActions = true }: ProjectCardProps) {
  const statusConfig = {
    planning: { label: "Planejamento", class: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" },
    active: { label: "Ativo", class: "bg-green-100 text-green-700 hover:bg-green-100" },
    completed: { label: "Concluído", class: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
    cancelled: { label: "Cancelado", class: "bg-gray-100 text-gray-700 hover:bg-gray-100" },
  }

  const status = statusConfig[project.status]

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-xl">{project.title}</CardTitle>
            <CardDescription className="line-clamp-2">{project.description}</CardDescription>
          </div>
          <Badge className={status.class}>{status.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{project.category}</Badge>
          {project.keywords.slice(0, 2).map((keyword) => (
            <Badge key={keyword} variant="secondary">
              {keyword}
            </Badge>
          ))}
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>
              {project.coordinatorName} • {project.participants.length} participantes
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              Início: {new Date(project.startDate).toLocaleDateString("pt-BR")}
              {project.endDate && ` • Término: ${new Date(project.endDate).toLocaleDateString("pt-BR")}`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{project.impactArea}</span>
          </div>
        </div>

        {showActions && (
          <div className="flex gap-2 pt-2">
            <Link href={`/projects/${project.id}`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                <Eye className="h-4 w-4 mr-2" />
                Ver Detalhes
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
