"use client"

import { useState } from "react"

import Navigation from "@/components/navigation/navigation"
import ProtectedRoute from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { TrendingUp, Send, Plus, Eye, EyeOff } from "lucide-react"
import { useAppSelector } from "../redux/hooks"

export default function WalletPageClient() {
  const [isDark, setIsDark] = useState(false)
  const [showBalance, setShowBalance] = useState(true)

  // ✅ Redux auth
  const { user } = useAppSelector((state) => state.auth)

  const [transactions] = useState([
    {
      id: "1",
      type: "sale",
      description: "Sale: React E-commerce Template",
      amount: 49,
      date: "2024-11-20",
      status: "completed",
    },
    {
      id: "2",
      type: "withdrawal",
      description: "Withdrawal to Bank Account",
      amount: -500,
      date: "2024-11-18",
      status: "completed",
    },
    {
      id: "3",
      type: "sale",
      description: "Sale: Vue Dashboard UI Kit",
      amount: 59,
      date: "2024-11-15",
      status: "completed",
    },
    {
      id: "4",
      type: "refund",
      description: "Refund - Customer Request",
      amount: -39,
      date: "2024-11-10",
      status: "completed",
    },
  ])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    // ✅ Wallet should be seller-only
    <ProtectedRoute requiredRole="User">
      <main className="min-h-screen bg-background text-foreground">
        <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-8">Wallet & Earnings</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Balance Card */}
            <Card className="md:col-span-2 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent">
              <CardHeader className="border-b border-border">
                <div className="flex items-center justify-between">
                  <CardTitle>Available Balance</CardTitle>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-2 hover:bg-muted rounded-lg transition"
                  >
                    {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </CardHeader>

              <CardContent className="pt-8 pb-8">
                <div className="mb-8">
                  <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                    {showBalance
                      ? `$${(user?.walletBalance ?? 0).toFixed(2)}`
                      : "••••••"}
                  </div>
                  <p className="text-muted-foreground">Ready to withdraw</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button className="gap-2" disabled>
                    <Plus size={20} />
                    Add Funds
                  </Button>
                  <Button variant="outline" className="gap-2 bg-transparent" disabled>
                    <Send size={20} />
                    Withdraw
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader className="border-b border-border">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp size={20} className="text-green-500" />
                  This Month
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Earnings</p>
                  <p className="text-2xl font-bold text-green-500">+$654.00</p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground mb-1">Sales</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transaction History */}
          <Card>
            <CardHeader className="border-b border-border">
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Your recent wallet activity</CardDescription>
            </CardHeader>

            <CardContent className="pt-6">
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-4 hover:bg-muted rounded-lg transition"
                  >
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-sm text-muted-foreground">{tx.date}</p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`font-bold text-lg ${
                          tx.amount > 0 ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
                      </p>
                      <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </ProtectedRoute>
  )
}
