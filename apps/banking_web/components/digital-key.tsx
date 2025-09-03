import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Key } from "lucide-react"

export function DigitalKey() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Key className="h-5 w-5 text-primary" />
          LLAVE DIGITAL
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Para solicitar una llave digital presione el botón <strong>Solicitar</strong>.
        </p>
        <Button className="w-full">Solicitar</Button>
      </CardContent>
    </Card>
  )
}
