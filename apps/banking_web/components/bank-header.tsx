import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown, Bell } from "lucide-react"

export function BankHeader() {
  return (
    <header className="bg-yellow-400 text-black shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Image src="/images/abstracta-logo.png" alt="Abstracta" width={120} height={32} className="h-8 w-auto" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium">Hola, USUARIO DEMO</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex items-center space-x-6">
              <Button variant="ghost" className="text-black hover:bg-black/10">
                Inicio
              </Button>
              <Button variant="ghost" className="text-black hover:bg-black/10 flex items-center gap-1">
                Menu1 <ChevronDown className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="text-black hover:bg-black/10 flex items-center gap-1">
                Menu2 <ChevronDown className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="text-black hover:bg-black/10 flex items-center gap-1">
                Menu3 <ChevronDown className="h-4 w-4" />
              </Button>
            </nav>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="text-black hover:bg-black/10">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
