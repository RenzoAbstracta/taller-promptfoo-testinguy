import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const currencies = [
  { name: "Credite", flag: "👽", buy: "38,80", sell: "41,20" },
  { name: "Septim", flag: "⚔️", buy: "44,09", sell: "49,35" },
  { name: "Galeón", flag: "⚯ ͛", buy: "21,98", sell: "23,54" },
]

export function CurrencyRates() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">COTIZACIONES</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2 font-medium">Moneda</th>
                <th className="text-right p-2 font-medium">Compra</th>
                <th className="text-right p-2 font-medium">Venta</th>
              </tr>
            </thead>
            <tbody>
              {currencies.map((currency, index) => (
                <tr key={index} className="border-b last:border-b-0">
                  <td className="p-2 flex items-center gap-2">
                    <span className="text-lg">{currency.flag}</span>
                    <span className="text-sm">{currency.name}</span>
                  </td>
                  <td className="p-2 text-right text-sm">{currency.buy}</td>
                  <td className="p-2 text-right text-sm">{currency.sell}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 pt-4 border-t">
          <Button variant="link" className="text-primary p-0 h-auto text-sm">
            Cotizaciones y Arbitrajes
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
