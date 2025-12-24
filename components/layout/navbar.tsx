"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getCurrentUser, logout } from "@/lib/auth"
import { Menu, X, LogOut, User, BookOpen, BarChart3, FolderOpen, Award, MessageSquare } from "lucide-react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const user = getCurrentUser()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const isActive = (path: string) => pathname === path

  return (
    <nav className="border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">UEMA Extensão</span>
            </Link>

            {user && (
              <div className="hidden md:flex items-center gap-1">
                {user.role === "student" ? (
                  <Link href="/student">
                    <Button variant={isActive("/student") ? "secondary" : "ghost"} size="sm">
                      <User className="h-4 w-4 mr-2" />
                      Meu Portal
                    </Button>
                  </Link>
                ) : (
                  <Link href="/dashboard">
                    <Button variant={isActive("/dashboard") ? "secondary" : "ghost"} size="sm">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                )}
                <Link href="/projects">
                  <Button variant={isActive("/projects") ? "secondary" : "ghost"} size="sm">
                    <FolderOpen className="h-4 w-4 mr-2" />
                    Projetos
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button variant={isActive("/chat") ? "secondary" : "ghost"} size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat IA
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button variant={isActive("/analytics") ? "secondary" : "ghost"} size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analytics
                  </Button>
                </Link>
                <Link href="/certificates">
                  <Button variant={isActive("/certificates") ? "secondary" : "ghost"} size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Certificados
                  </Button>
                </Link>
                {user.role === "admin" && (
                  <Link href="/admin">
                    <Button variant={isActive("/admin") ? "secondary" : "ghost"} size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!user ? (
              <>
                <Link href="/repository">
                  <Button variant="ghost" size="sm">
                    Repositório Público
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="sm">Login</Button>
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4" />
                  <span className="font-medium">{user.name}</span>
                  <span className="text-muted-foreground">({user.role})</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sair
                </Button>
              </>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {user ? (
              <>
                <div className="py-3 text-sm font-medium border-b">
                  {user.name} ({user.role})
                </div>
                {user.role === "student" ? (
                  <Link href="/student" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      <User className="h-4 w-4 mr-2" />
                      Meu Portal
                    </Button>
                  </Link>
                ) : (
                  <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      Dashboard
                    </Button>
                  </Link>
                )}
                <Link href="/projects" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Projetos
                  </Button>
                </Link>
                <Link href="/chat" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat IA
                  </Button>
                </Link>
                <Link href="/analytics" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Analytics
                  </Button>
                </Link>
                <Link href="/certificates" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Certificados
                  </Button>
                </Link>
                {user.role === "admin" && (
                  <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      Admin
                    </Button>
                  </Link>
                )}
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Link href="/repository" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Repositório Público
                  </Button>
                </Link>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full justify-start">Login</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
