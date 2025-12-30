"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Navigation from "@/components/navigation/navigation"
import { Card, CardContent, CardDescription } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { CheckCircle2, Download } from "lucide-react"

export default function SuccessPage() {
  const [isDark, setIsDark] = useState(false)
  const [purchase, setPurchase] = useState<any>(null)

  useEffect(() => {
    const purchases = JSON.parse(localStorage.getItem("purchases") || "[]")
    if (purchases.length > 0) {
      setPurchase(purchases[purchases.length - 1])
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="text-center">
          <CardContent className="pt-12 pb-12">
            <div className="flex justify-center mb-6">
              <div className="p-3 bg-green-500/20 rounded-full">
                <CheckCircle2 size={64} className="text-green-500" />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Purchase Successful!</h1>
            <CardDescription className="text-lg mb-6">
              Thank you for your purchase. Your projects are ready to download.
            </CardDescription>

            {purchase && (
              <div className="text-left bg-muted rounded-lg p-6 mb-8">
                <h2 className="font-bold text-lg mb-4">Order Details</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-mono">{purchase.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Items:</span>
                    <span>{purchase.items.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Amount:</span>
                    <span className="font-bold text-primary">${purchase.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span>{new Date(purchase.date).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-2 border-t border-border pt-6">
                  {purchase.items.map((item: any) => (
                    <div key={item.projectId} className="flex justify-between items-center p-3 bg-background rounded">
                      <div>
                        <p className="font-medium">{item.projectTitle}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Button className="w-full" size="lg">
                <Download size={20} />
                Download All Projects
              </Button>

              <Link href="/profile/downloads" className="block">
                <Button variant="outline" className="w-full bg-transparent" size="lg">
                  View My Downloads
                </Button>
              </Link>

              <Link href="/marketplace" className="block">
                <Button variant="ghost" className="w-full" size="lg">
                  Continue Shopping
                </Button>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              A confirmation email has been sent to your registered email address with download links.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
