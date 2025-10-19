import Link from "next/link"
import { GraduationCap, Users, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex justify-center">
              <GraduationCap className="w-20 h-20 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary text-balance">Formatura IF Goiano</h1>
            <p className="text-xl md:text-2xl text-secondary font-semibold">Campus Urutaí 2025</p>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Seja bem-vindo ao sistema de cadastro da formatura do IF Goiano Campus Urutaí 2025. Faça seu cadastro para
              confirmar sua presença neste momento especial.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-6 pt-8">
            <Link href="/cadastro" className="block">
              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-primary">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-primary mb-2">Fazer Cadastro</h2>
                <p className="text-muted-foreground">Formandos e convidados</p>
              </div>
            </Link>

            <Link href="/admin" className="block">
              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-secondary">
                <Shield className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-secondary mb-2">Painel Admin</h2>
                <p className="text-muted-foreground">Gerenciar cadastros</p>
              </div>
            </Link>
          </div>

          {/* Footer Info */}
          <div className="pt-8 text-sm text-muted-foreground">
            <p>Cursos: Agropecuária • Informática • Biotecnologia</p>
          </div>
        </div>
      </div>
    </div>
  )
}
