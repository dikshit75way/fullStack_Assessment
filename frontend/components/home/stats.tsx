import { TrendingUp, Shield, Zap, Globe } from "lucide-react"

const stats = [
  { icon: Globe, label: "Global Community", value: "Worldwide" },
  { icon: Shield, label: "Secure Transactions", value: "100% Safe" },
  { icon: Zap, label: "Instant Delivery", value: "Download Now" },
  { icon: TrendingUp, label: "Growing Market", value: "+50% YoY" },
]

export default function Stats() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="p-3 bg-primary/10 rounded-lg mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{stat.label}</h3>
                <p className="text-muted-foreground">{stat.value}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
