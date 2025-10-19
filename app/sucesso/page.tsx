import Link from "next/link"
import { CheckCircle, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SucessoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="bg-success/10 rounded-full p-6">
              <CheckCircle className="w-24 h-24 text-success" />
            </div>
          </div>

          {/* Success Message */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary text-balance">Parabéns!</h1>
            <p className="text-xl text-foreground leading-relaxed">
              Você fez o cadastro para a formatura do IF Goiano Campus de Urutaí 2025
            </p>
            <p className="text-muted-foreground">
              Seu cadastro foi registrado com sucesso. Em breve você receberá mais informações sobre o evento.
            </p>
          </div>

          {/* Action Button */}
          <Link href="/">
            <Button className="bg-primary hover:bg-secondary text-lg px-8 py-6">
              <Home className="w-5 h-5 mr-2" />
              Voltar para o início
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
