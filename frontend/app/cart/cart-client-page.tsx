"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import Navigation from "@/components/navigation/navigation"
import { useCart } from "@/lib/cart-context"

import { useAppSelector } from "../redux/hooks"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { Trash2, ArrowLeft, ShoppingBag } from "lucide-react"

export default function CartPageClient() {
  const router = useRouter()

  const [isDark, setIsDark] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  // ✅ Cart (unchanged)
  const { items, total, removeItem, updateQuantity, clearCart } = useCart()

  // ✅ Auth from Redux
  const { user, isAuthenticated } = useAppSelector((state) => state.auth)

  const toggleTheme = () => {
    setIsDark((prev) => !prev)
    document.documentElement.classList.toggle("dark")
  }

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    setIsCheckingOut(true)

    // Simulate payment
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Store purchase (demo/local)
    const purchases = JSON.parse(localStorage.getItem("purchases") || "[]")
    purchases.push({
      id: Date.now().toString(),
      items,
      total,
      date: new Date().toISOString(),
      status: "completed",
      userId: user?._id,
    })
    localStorage.setItem("purchases", JSON.stringify(purchases))

    clearCart()
    setIsCheckingOut(false)

    router.push("/success")
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <Card>
            <CardContent className="pt-12 pb-12 text-center">
              <div className="flex justify-center mb-6">
                <ShoppingBag size={48} className="text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">
                Browse our marketplace to find amazing code projects
              </p>
              <Link href="/marketplace">
                <Button size="lg">Browse Projects</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.projectId}>
                  <CardContent className="flex items-center justify-between gap-4 py-6">
                    <div className="flex-grow">
                      <h3 className="font-semibold text-lg mb-2">
                        {item.projectTitle}
                      </h3>

                      <div className="flex items-center gap-4">
                        <div className="text-2xl font-bold text-primary">
                          ${item.price}
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="text-sm text-muted-foreground">
                            Qty:
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(
                                item.projectId,
                                Number(e.target.value)
                              )
                            }
                            className="w-16 px-2 py-1 border border-input rounded-md text-sm bg-input focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xl font-bold text-primary mb-2">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>

                      <button
                        onClick={() => removeItem(item.projectId)}
                        className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
                        aria-label="Remove item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-24">
                <CardHeader className="border-b border-border">
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2 py-4 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Items:</span>
                      <span>{items.length}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-2 text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-primary">
                      ${total.toFixed(2)}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleCheckout}
                    disabled={isCheckingOut || items.length === 0}
                  >
                    {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => router.push("/marketplace")}
                  >
                    Continue Shopping
                  </Button>

                  {!isAuthenticated && (
                    <div className="p-3 bg-accent/10 text-accent text-sm rounded-lg border border-accent/30">
                      <strong>Note:</strong> You need to sign in before checkout
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
