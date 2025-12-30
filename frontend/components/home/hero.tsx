import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"
import Button from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center slide-up">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6 border border-accent/20">
            <Zap size={16} />
            <span className="text-sm font-medium">Launch your next project faster</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Buy & Sell Quality{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Source Code</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Connect with developers worldwide. Buy production-ready code, templates, and projects. Monetize your work by
            selling quality source code to the community.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/marketplace">
              <Button size="lg" className="gap-2">
                Browse Marketplace
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/sell">
              <Button variant="outline" size="lg">
                Start Selling
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-border">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">5,000+</div>
              <div className="text-sm text-muted-foreground">Projects Listed</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">10,000+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">$2.5M+</div>
              <div className="text-sm text-muted-foreground">Total Traded</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">4.8/5</div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
