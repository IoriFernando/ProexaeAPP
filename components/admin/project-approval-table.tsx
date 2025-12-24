"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, X, Eye } from "lucide-react"
import type { Project } from "@/lib/types"
import Link from "next/link"

interface ProjectApprovalTableProps {
  projects: Project[]
}

export function ProjectApprovalTable({ projects }: ProjectApprovalTableProps) {
  const pendingProjects = projects.filter((p) => p.status === "planning")

  const statusConfig = {
    planning: { label: "Aguardando Aprovação", class: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" },
    active: { label: "Ativo", class: "bg-green-100 text-green-700 hover:bg-green-100" },
    completed: { label: "Concluído", class: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
    cancelled: { label: "Cancelado", class: "bg-gray-100 text-gray-700 hover:bg-gray-100" },
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Projeto</TableHead>
            <TableHead>Coordenador</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Data de Cadastro</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pendingProjects.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                Nenhum projeto pendente de aprovação
              </TableCell>
            </TableRow>
          ) : (
            pendingProjects.map((project) => (
              <TableRow key={project.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{project.title}</p>
                    <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                  </div>
                </TableCell>
                <TableCell>{project.coordinatorName}</TableCell>
                <TableCell>
                  <Badge variant="outline">{project.category}</Badge>
                </TableCell>
                <TableCell>{new Date(project.createdAt).toLocaleDateString("pt-BR")}</TableCell>
                <TableCell>
                  <Badge className={statusConfig[project.status].class}>{statusConfig[project.status].label}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Link href={`/projects/${project.id}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
