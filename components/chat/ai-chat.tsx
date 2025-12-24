"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, UserIcon, Sparkles } from "lucide-react"
import { mockProjects } from "@/lib/mock-data"
import type { ChatMessage } from "@/lib/types"

export function AIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Olá! Sou o assistente virtual da UEMA. Posso ajudá-lo a encontrar projetos de extensão, responder dúvidas sobre editais e fornecer informações sobre as atividades de extensão da universidade. Como posso ajudar?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Busca por projetos específicos
    if (lowerMessage.includes("projeto") || lowerMessage.includes("busca") || lowerMessage.includes("encontrar")) {
      if (lowerMessage.includes("educação") || lowerMessage.includes("alfabetização")) {
        const educationProjects = mockProjects.filter((p) => p.category === "Educação")
        return `Encontrei ${educationProjects.length} projetos na área de Educação:\n\n${educationProjects.map((p) => `• ${p.title} - ${p.description.substring(0, 80)}...`).join("\n")}\n\nGostaria de saber mais detalhes sobre algum deles?`
      }
      if (lowerMessage.includes("meio ambiente") || lowerMessage.includes("sustentabilidade")) {
        const envProjects = mockProjects.filter((p) => p.category === "Meio Ambiente")
        return `Encontrei ${envProjects.length} projeto(s) na área de Meio Ambiente:\n\n${envProjects.map((p) => `• ${p.title} - ${p.description.substring(0, 80)}...`).join("\n")}\n\nPosso fornecer mais informações sobre algum deles?`
      }
      return `Temos ${mockProjects.length} projetos ativos no momento. As principais categorias são: Educação, Meio Ambiente, Saúde e Tecnologia. Sobre qual área você gostaria de saber mais?`
    }

    // Informações sobre editais
    if (
      lowerMessage.includes("edital") ||
      lowerMessage.includes("submeter") ||
      lowerMessage.includes("inscrição") ||
      lowerMessage.includes("candidatar")
    ) {
      return "Temos editais abertos para submissão de novos projetos de extensão! Os editais ativos incluem áreas como Educação, Tecnologia e Saúde. Para ver todos os editais disponíveis e fazer sua inscrição, acesse o menu 'Editais' no painel administrativo ou entre em contato com a coordenação de extensão."
    }

    // Informações sobre participação
    if (lowerMessage.includes("participar") || lowerMessage.includes("voluntário") || lowerMessage.includes("como")) {
      return "Você pode participar dos projetos de extensão de várias formas:\n\n1. Como estudante voluntário\n2. Como bolsista\n3. Como professor coordenador\n\nPara se inscrever, acesse a página do projeto que te interessa e clique em 'Participar'. Você também pode criar seu próprio projeto através do menu 'Projetos'."
    }

    // Estatísticas
    if (lowerMessage.includes("quantos") || lowerMessage.includes("estatística") || lowerMessage.includes("número")) {
      const activeProjects = mockProjects.filter((p) => p.status === "active").length
      return `Atualmente temos:\n• ${mockProjects.length} projetos no total\n• ${activeProjects} projetos ativos\n• ${mockProjects.filter((p) => p.category === "Educação").length} projetos de Educação\n• Média de ${Math.round(mockProjects.reduce((acc, p) => acc + p.participants.length, 0) / mockProjects.length)} participantes por projeto`
    }

    // Informações sobre certificados
    if (lowerMessage.includes("certificado") || lowerMessage.includes("comprovante")) {
      return "Os certificados de participação em projetos de extensão são gerados automaticamente ao final do projeto. Você pode acessá-los através do menu 'Certificados' no seu dashboard. Os certificados incluem carga horária e descrição das atividades realizadas."
    }

    // Default response
    return "Entendo que você tem uma dúvida, mas não tenho certeza sobre o que você está procurando. Posso ajudar com:\n\n• Buscar projetos de extensão por área\n• Informações sobre editais abertos\n• Como participar de projetos\n• Estatísticas dos projetos\n• Informações sobre certificados\n\nSobre qual desses tópicos você gostaria de saber mais?"
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simular delay de resposta da IA
    setTimeout(
      () => {
        const response: ChatMessage = {
          id: `msg-${Date.now()}-response`,
          role: "assistant",
          content: generateResponse(input),
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, response])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="border-b">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-lg">Assistente Virtual UEMA</CardTitle>
            <CardDescription>Tire suas dúvidas sobre projetos de extensão</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}>
                {message.role === "assistant" && (
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                {message.role === "user" && (
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <UserIcon className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-muted rounded-lg px-4 py-2">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-primary/50 animate-bounce" />
                    <div className="h-2 w-2 rounded-full bg-primary/50 animate-bounce [animation-delay:0.2s]" />
                    <div className="h-2 w-2 rounded-full bg-primary/50 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Digite sua pergunta..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button onClick={handleSend} disabled={!input.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
