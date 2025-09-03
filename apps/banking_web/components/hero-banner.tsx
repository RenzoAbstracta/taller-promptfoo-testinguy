import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function HeroBanner() {
  return (
    <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground overflow-hidden">
      <CardContent className="p-8">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-4 text-balance">¡Tu Abstracta Banking renovado!</h2>
            <p className="text-lg mb-6 opacity-90 text-pretty">
              Ahora podes invertir en criptos y ETF de la forma mas facil y segura.
              Hace crecer tu dinero con nosotros.
            </p>
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
              Invertir ahora
            </Button>
          </div>

          <div className="hidden lg:block flex-shrink-0 ml-8">
            <div className="relative">
              <div className="w-64 h-40 rounded-lg flex items-center justify-center">
                <div className="text-6xl">💰</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center mt-6 gap-2">
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-primary-foreground"></div>
            <div className="w-2 h-2 rounded-full bg-primary-foreground/50"></div>
            <div className="w-2 h-2 rounded-full bg-primary-foreground/50"></div>
          </div>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
