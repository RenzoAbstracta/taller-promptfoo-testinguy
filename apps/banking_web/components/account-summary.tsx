import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const accounts = [
  { id: "123456789", currency: "$", balance: "25.000,00" },
  { id: "0000000000", currency: "U$S", balance: "300,00" },
]

export function AccountSummary() {
  return (
    <Card>
      <CardHeader className="bg-primary text-primary-foreground">
        <CardTitle className="flex items-center gap-2">
          CUENTAS
          <div className="ml-auto flex items-center gap-2">
            <Search className="h-4 w-4" />
            <Input
              placeholder="Buscar..."
              className="w-32 h-8 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/70"
            />
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3 font-medium">Cuenta</th>
                <th className="text-left p-3 font-medium">Moneda</th>
                <th className="text-right p-3 font-medium">Saldo Disponible</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account, index) => (
                <tr key={index} className="border-b hover:bg-muted/50 cursor-pointer">
                  <td className="p-3">{account.id}</td>
                  <td className="p-3">{account.currency}</td>
                  <td className="p-3 text-right font-medium">{account.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
