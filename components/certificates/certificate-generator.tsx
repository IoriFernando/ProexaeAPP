"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Download, Award } from "lucide-react"
import type { Project } from "@/lib/types"

interface CertificateGeneratorProps {
  projects: Project[]
}

export function CertificateGenerator({ projects }: CertificateGeneratorProps) {
  const [selectedProject, setSelectedProject] = useState("")
  const [selectedParticipant, setSelectedParticipant] = useState("")
  const [generating, setGenerating] = useState(false)

  const project = projects.find((p) => p.id === selectedProject)
  const participants = project?.participants || []

  const handleGenerate = () => {
    setGenerating(true)
    console.log("[v0] Generating certificate for:", { selectedProject, selectedParticipant })

    setTimeout(() => {
      setGenerating(false)
      alert("Certificado gerado com sucesso!")
    }, 2000)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Award className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Gerador de Certificados</CardTitle>
            <CardDescription>Crie certificados digitais para participantes dos projetos</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project">Selecione o Projeto</Label>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger id="project">
                <SelectValue placeholder="Escolha um projeto" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedProject && (
            <div className="space-y-2">
              <Label htmlFor="participant">Selecione o Participante</Label>
              <Select value={selectedParticipant} onValueChange={setSelectedParticipant}>
                <SelectTrigger id="participant">
                  <SelectValue placeholder="Escolha um participante" />
                </SelectTrigger>
                <SelectContent>
                  {participants.map((participant) => (
                    <SelectItem key={participant.id} value={participant.id}>
                      {participant.name} -{" "}
                      {participant.role === "coordinator"
                        ? "Coordenador"
                        : participant.role === "collaborator"
                          ? "Colaborador"
                          : "Estudante"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {selectedProject && selectedParticipant && (
          <div className="p-4 border rounded-lg bg-muted/30 space-y-3">
            <h4 className="font-semibold">Prévia do Certificado</h4>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Certificamos que</strong>
              </p>
              <p className="text-lg font-semibold text-primary">
                {participants.find((p) => p.id === selectedParticipant)?.name}
              </p>
              <p>
                Participou do projeto de extensão <strong>{project?.title}</strong>, realizado pelo departamento de{" "}
                {project?.department} da UEMA, no período de{" "}
                <strong>{project ? new Date(project.startDate).toLocaleDateString("pt-BR") : ""}</strong>
                {project?.endDate && ` a ${new Date(project.endDate).toLocaleDateString("pt-BR")}`}.
              </p>
              <div className="pt-2">
                <Badge>Certificado Digital</Badge>
              </div>
            </div>
          </div>
        )}

        <Button
          onClick={handleGenerate}
          disabled={!selectedProject || !selectedParticipant || generating}
          className="w-full"
        >
          <Download className="h-4 w-4 mr-2" />
          {generating ? "Gerando..." : "Gerar Certificado PDF"}
        </Button>
      </CardContent>
    </Card>
  )
}
