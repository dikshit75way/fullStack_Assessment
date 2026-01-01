"use client"

import { useState } from "react"
import Navigation from "@/components/navigation/navigation"
import ProtectedRoute from "@/components/auth/protected-route"
import { useGetWalletHistoryQuery } from "@/app/redux/api/walletApi"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"
import { ArrowUpRight, ArrowDownLeft, DollarSign } from "lucide-react"

export default function TransactionHistoryPage() {
    const [isDark, setIsDark] = useState(false)
    const { data: transactions = [], isLoading } = useGetWalletHistoryQuery()

    const toggleTheme = () => {
        setIsDark(!isDark)
        document.documentElement.classList.toggle("dark")
    }

    return (
        <ProtectedRoute>
            <main className="min-h-screen bg-background text-foreground">
                <Navigation isDark={isDark} onThemeToggle={toggleTheme} />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1 className="text-3xl font-bold mb-8">Transaction History</h1>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                            <CardDescription>Your complete transaction history</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="text-center py-8">Loading history...</div>
                            ) : transactions.length === 0 ? (
                                <div className="text-center py-12 text-muted-foreground">
                                    No transactions yet.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {transactions.map((txn: any) => (
                                        <div key={txn._id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                                    txn.type === "CREDIT" 
                                                        ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                                                        : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                                                }`}>
                                                    {txn.type === "CREDIT" ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                                </div>
                                                <div>
                                                    <p className="font-medium">
                                                        {txn.source} 
                                                        {txn.type === "CREDIT" ? " Received" : " Sent"}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {formatDistanceToNow(new Date(txn.createdAt), { addSuffix: true })}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className={`font-bold ${
                                                txn.type === "CREDIT" ? "text-green-600" : "text-red-600"
                                            }`}>
                                                {txn.type === "CREDIT" ? "+" : "-"}${txn.amount.toFixed(2)}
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