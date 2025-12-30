"use client"

import { useState } from "react"
import Navigation from "@/components/navigation/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Target, Zap } from "lucide-react"

export default function AboutPage() {
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About CodeHub</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connecting developers worldwide to buy, sell, and share quality source code
          </p>
        </div>

        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <Target className="w-8 h-8 text-primary mb-3" />
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Empower developers by creating a trusted marketplace for high-quality source code, enabling knowledge
                sharing and sustainable income streams.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-8 h-8 text-accent mb-3" />
              <CardTitle>Our Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Join thousands of developers from around the world who are building, sharing, and profiting from their
                code.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="w-8 h-8 text-secondary mb-3" />
              <CardTitle>Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Quality, transparency, security, and community support drive everything we do.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle>By The Numbers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-1">5,000+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">10,000+</div>
                <div className="text-sm text-muted-foreground">Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-1">$2.5M+</div>
                <div className="text-sm text-muted-foreground">Traded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">50+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              {
                q: "How do I start selling code?",
                a: "Sign up as a seller, create a project with details and files, and submit for review. Once approved, it goes live on the marketplace.",
              },
              {
                q: "Is my code safe on CodeHub?",
                a: "Yes. We use SSL encryption, secure payment processing, and protect intellectual property rights for all creators.",
              },
              {
                q: "What commission does CodeHub take?",
                a: "We take a 20% commission on each sale. You earn 80% of the sale price.",
              },
              {
                q: "Can I get refunds?",
                a: "Refunds are available within 30 days if the project doesn't match the description.",
              },
            ].map((faq, i) => (
              <div key={i}>
                <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
