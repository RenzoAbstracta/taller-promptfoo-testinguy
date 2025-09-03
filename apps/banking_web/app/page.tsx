import { BankHeader } from "@/components/bank-header"
import { HeroBanner } from "@/components/hero-banner"
import { AccountSummary } from "@/components/account-summary"
import { QuickActions } from "@/components/quick-actions"
import { CurrencyRates } from "@/components/currency-rates"
import { ChatWidget } from "@/components/chat-widget"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function BankingDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <BankHeader />

      <main className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm text-muted-foreground">Inicio</span>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Editar escritorio</span>
            <ToggleGroup type="single" defaultValue="off">
              <ToggleGroupItem value="off" aria-label="Toggle off">
                <div className="w-4 h-4 rounded-full bg-muted"></div>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Currency Rates and Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            <CurrencyRates />
            <QuickActions />
          </div>

          {/* Main Content - Full Width */}
          <div className="lg:col-span-3 space-y-6">
            <HeroBanner />
            <AccountSummary />
          </div>
        </div>
      </main>

      <ChatWidget />
    </div>
  )
}
