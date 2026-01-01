"use client"

import { useState } from "react"
import Navigation from "@/components/navigation/navigation"
import ProtectedRoute from "@/components/auth/protected-route"
import { useGetWalletHistoryQuery } from "@/app/redux/api/walletApi"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"
import { ArrowUpRight, DollarSign, Wallet } from "lucide-react"

export default function AdminDashboard() {
  const [isDark, setIsDark] = useState(false)
  const { data: transactions = [], isLoading } = useGetWalletHistoryQuery()

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  // Calculate total commission (CREDIT transactions from COMMISSION source)
  const totalCommission = transactions
    .filter((t) => t.type === "CREDIT" && t.source === "COMMISSION")
    .reduce((acc, curr) => acc + curr.amount, 0)

  // Filter only commission transactions for the list
  const commissionHistory = transactions.filter((t) => t.source === "COMMISSION")

  return (
    <ProtectedRoute requiredRole="Admin">
      <main className="min-h-screen bg-background text-foreground">
        <Navigation isDark={isDark} onThemeToggle={toggleTheme} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-1">Platform overview and earnings</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-primary/10 rounded-full text-primary">
                  <DollarSign size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Commission</p>
                  <h3 className="text-2xl font-bold">${totalCommission.toFixed(2)}</h3>
                </div>
              </CardContent>
            </Card>
            
            {/* Placeholders for other stats */}
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-muted rounded-full">
                  <Wallet size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                  <h3 className="text-2xl font-bold">{transactions.length}</h3>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Commission History</CardTitle>
              <CardDescription>Recent platform fees collected</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">Loading history...</div>
              ) : commissionHistory.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No commissions earned yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {commissionHistory.map((txn) => (
                    <div key={txn._id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center">
                          <ArrowUpRight size={20} />
                        </div>
                        <div>
                          <p className="font-medium">Commission Received</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDistanceToNow(new Date(txn.createdAt), { addSuffix: true })}
                          </p>
                        </div>
                      </div>
                      <div className="font-bold text-green-600">
                        +${txn.amount.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </ProtectedRoute>
  )
}
