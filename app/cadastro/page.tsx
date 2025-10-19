"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { GraduationCap, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CadastroPage() {
  const router = useRouter()
  const [isConvidado, setIsConvidado] = useState<boolean | null>(null)
  const [nome, setNome] = useState("")
  const [curso, setCurso] = useState("")
  const [serie, setSerie] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Criar objeto de cadastro
    const cadastro = {
      id: Date.now().toString(),
      nome,
      isConvidado,
      curso: isConvidado ? null : curso,
      serie: isConvidado ? null : serie,
      dataHora: new Date().toISOString(),
    }

    // Salvar no localStorage
    const cadastrosExistentes = JSON.parse(localStorage.getItem("cadastros") || "[]")
    cadastrosExistentes.push(cadastro)
    localStorage.setItem("cadastros", JSON.stringify(cadastrosExistentes))

    // Enviar email (simulado - precisa de integração real)
    try {
      await fetch("/api/enviar-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cadastro),
      })
    } catch (error) {
      console.log("[v0] Email não enviado - API não configurada")
    }

    // Redirecionar para página de sucesso
    router.push("/sucesso")
  }

  const isFormValid = () => {
    if (isConvidado === null || !nome.trim()) return false
    if (!isConvidado && (!curso || !serie)) return false
    return true
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <GraduationCap className="w-12 h-12 text-primary" />
              <div>
                <h1 className="text-3xl font-bold text-primary">Cadastro para Formatura</h1>
                <p className="text-muted-foreground">IF Goiano Campus Urutaí 2025</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
            {/* Pergunta: É convidado? */}
            <div className="space-y-3">
              <Label className="text-lg font-semibold">Você é um convidado?</Label>
              <RadioGroup
                value={isConvidado === null ? "" : isConvidado.toString()}
                onValueChange={(value) => setIsConvidado(value === "true")}
              >
                <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="true" id="sim" />
                  <Label htmlFor="sim" className="cursor-pointer flex-1">
                    Sim, sou convidado
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="false" id="nao" />
                  <Label htmlFor="nao" className="cursor-pointer flex-1">
                    Não, sou formando
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Nome */}
            {isConvidado !== null && (
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-base font-semibold">
                  Nome completo *
                </Label>
                <Input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite seu nome completo"
                  required
                  className="text-base"
                />
              </div>
            )}

            {/* Campos para formandos */}
            {isConvidado === false && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="curso" className="text-base font-semibold">
                    Curso *
                  </Label>
                  <Select value={curso} onValueChange={setCurso} required>
                    <SelectTrigger id="curso" className="text-base">
                      <SelectValue placeholder="Selecione seu curso" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="agropecuaria">Agropecuária</SelectItem>
                      <SelectItem value="informatica">Informática</SelectItem>
                      <SelectItem value="biotecnologia">Biotecnologia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serie" className="text-base font-semibold">
                    Série *
                  </Label>
                  <Input
                    id="serie"
                    type="text"
                    value={serie}
                    onChange={(e) => setSerie(e.target.value)}
                    placeholder="Ex: 3º ano"
                    required
                    className="text-base"
                  />
                </div>
              </>
            )}

            {/* Submit Button */}
            {isConvidado !== null && (
              <Button
                type="submit"
                disabled={!isFormValid() || isSubmitting}
                className="w-full text-lg py-6 bg-primary hover:bg-secondary"
              >
                {isSubmitting ? "Cadastrando..." : "Confirmar Cadastro"}
              </Button>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
