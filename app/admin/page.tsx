"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { ArrowLeft, Search, Download, Users, UserCheck, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Cadastro {
  id: string
  nome: string
  isConvidado: boolean
  curso: string | null
  serie: string | null
  dataHora: string
}

export default function AdminPage() {
  const [cadastros, setCadastros] = useState<Cadastro[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filtroTipo, setFiltroTipo] = useState<string>("todos")
  const [filtroCurso, setFiltroCurso] = useState<string>("todos")

  // Carregar cadastros do localStorage
  useEffect(() => {
    const cadastrosArmazenados = localStorage.getItem("cadastros")
    if (cadastrosArmazenados) {
      setCadastros(JSON.parse(cadastrosArmazenados))
    }
  }, [])

  // Filtrar e ordenar cadastros alfabeticamente
  const cadastrosFiltrados = useMemo(() => {
    let resultado = [...cadastros]

    // Filtro por busca de nome
    if (searchTerm) {
      resultado = resultado.filter((c) => c.nome.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    // Filtro por tipo (convidado/formando)
    if (filtroTipo !== "todos") {
      const isConvidado = filtroTipo === "convidado"
      resultado = resultado.filter((c) => c.isConvidado === isConvidado)
    }

    // Filtro por curso
    if (filtroCurso !== "todos") {
      resultado = resultado.filter((c) => c.curso === filtroCurso)
    }

    // Ordenar alfabeticamente por nome
    resultado.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))

    return resultado
  }, [cadastros, searchTerm, filtroTipo, filtroCurso])

  // Estatísticas
  const stats = useMemo(() => {
    const total = cadastros.length
    const convidados = cadastros.filter((c) => c.isConvidado).length
    const formandos = cadastros.filter((c) => !c.isConvidado).length

    return { total, convidados, formandos }
  }, [cadastros])

  // Exportar para CSV
  const exportarCSV = () => {
    const headers = ["Nome", "Tipo", "Curso", "Série", "Data/Hora"]
    const rows = cadastrosFiltrados.map((c) => [
      c.nome,
      c.isConvidado ? "Convidado" : "Formando",
      c.curso || "-",
      c.serie || "-",
      new Date(c.dataHora).toLocaleString("pt-BR"),
    ])

    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `cadastros-formatura-${new Date().toISOString().split("T")[0]}.csv`
    link.click()
  }

  const getCursoNome = (curso: string | null) => {
    if (!curso) return "-"
    const cursos: Record<string, string> = {
      agropecuaria: "Agropecuária",
      informatica: "Informática",
      biotecnologia: "Biotecnologia",
    }
    return cursos[curso] || curso
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Link>
              <h1 className="text-3xl font-bold text-primary">Painel Administrativo</h1>
              <p className="text-muted-foreground">Gerenciamento de cadastros da formatura</p>
            </div>
            <Button onClick={exportarCSV} className="bg-primary hover:bg-secondary">
              <Download className="w-4 h-4 mr-2" />
              Exportar CSV
            </Button>
          </div>

          {/* Estatísticas */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total de Cadastros</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="w-8 h-8 text-primary" />
                  <span className="text-3xl font-bold text-primary">{stats.total}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Formandos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-8 h-8 text-secondary" />
                  <span className="text-3xl font-bold text-secondary">{stats.formandos}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Convidados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="w-8 h-8 text-accent" />
                  <span className="text-3xl font-bold text-accent">{stats.convidados}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filtros */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtros
              </CardTitle>
              <CardDescription>Busque e filtre os cadastros</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {/* Busca por nome */}
                <div className="space-y-2">
                  <Label htmlFor="search">Buscar por nome</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="search"
                      type="text"
                      placeholder="Digite o nome..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Filtro por tipo */}
                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo</Label>
                  <Select value={filtroTipo} onValueChange={setFiltroTipo}>
                    <SelectTrigger id="tipo">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="formando">Formandos</SelectItem>
                      <SelectItem value="convidado">Convidados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Filtro por curso */}
                <div className="space-y-2">
                  <Label htmlFor="curso">Curso</Label>
                  <Select value={filtroCurso} onValueChange={setFiltroCurso}>
                    <SelectTrigger id="curso">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="agropecuaria">Agropecuária</SelectItem>
                      <SelectItem value="informatica">Informática</SelectItem>
                      <SelectItem value="biotecnologia">Biotecnologia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lista de Cadastros */}
          <Card>
            <CardHeader>
              <CardTitle>Cadastros ({cadastrosFiltrados.length})</CardTitle>
              <CardDescription>Lista ordenada alfabeticamente</CardDescription>
            </CardHeader>
            <CardContent>
              {cadastrosFiltrados.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhum cadastro encontrado</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cadastrosFiltrados.map((cadastro) => (
                    <div
                      key={cadastro.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{cadastro.nome}</h3>
                          <Badge variant={cadastro.isConvidado ? "secondary" : "default"}>
                            {cadastro.isConvidado ? "Convidado" : "Formando"}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {!cadastro.isConvidado && (
                            <>
                              <span>
                                <strong>Curso:</strong> {getCursoNome(cadastro.curso)}
                              </span>
                              <span>
                                <strong>Série:</strong> {cadastro.serie}
                              </span>
                            </>
                          )}
                          <span>
                            <strong>Cadastrado em:</strong> {new Date(cadastro.dataHora).toLocaleString("pt-BR")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
