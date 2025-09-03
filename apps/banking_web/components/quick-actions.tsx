import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Smartphone, CreditCard, ArrowRightLeft, DollarSign, Receipt } from "lucide-react"

const actions = [
  { icon: Smartphone, label: "Transferir dinero a un teléfono", color: "text-blue-600" },
  { icon: Receipt, label: "Pagar una factura", color: "text-green-600" },
  { icon: ArrowRightLeft, label: "Saldo histórico de una cuenta", color: "text-purple-600" },
  { icon: DollarSign, label: "Hacer transferencias bancarias", color: "text-orange-600" },
  { icon: CreditCard, label: "Apertura de un depósito a plazo fijo", color: "text-red-600" },
]

export function QuickActions() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-2">
          {actions.map((action, index) => (
            <Button key={index} variant="ghost" className="w-full justify-start gap-3 h-12 hover:bg-muted">
              <action.icon className={`h-5 w-5 ${action.color}`} />
              <span className="text-sm">{action.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
