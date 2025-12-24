import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/lib/types"
import { Users, Calendar, MapPin, Download, Eye } from "lucide-react"

interface RepositoryCardProps {
  project: Project
}

export function RepositoryCard({ project }: RepositoryCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow h-full flex flex-col">
      <CardHeader>
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
            <Badge variant="outline" className="shrink-0">
              {new Date(project.startDate).getFullYear()}
            </Badge>
          </div>
          <CardDescription className="line-clamp-3">{project.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{project.category}</Badge>
          {project.keywords.slice(0, 2).map((keyword) => (
            <Badge key={keyword} variant="secondary">
              {keyword}
            </Badge>
          ))}
        </div>

        <div className="space-y-2 text-sm text-muted-foreground flex-1">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0" />
            <span className="truncate">{project.coordinatorName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>
              {new Date(project.startDate).toLocaleDateString("pt-BR")}
              {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString("pt-BR")}`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="truncate">{project.impactArea}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Link href={`/repository/${project.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              <Eye className="h-4 w-4 mr-2" />
              Ver Detalhes
            </Button>
          </Link>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
