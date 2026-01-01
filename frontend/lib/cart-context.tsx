"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface CartItem {
  projectId: string
  projectTitle: string
  price: number
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  total: number
  addItem: (projectId: string, projectTitle: string, price: number) => void
  removeItem: (projectId: string) => void
  clearCart: () => void
  updateQuantity: (projectId: string, quantity: number) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("cart_items")
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch (error) {
        console.error("Failed to load cart:", error)
      }
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items))
  }, [items])

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const addItem = (projectId: string, projectTitle: string, price: number) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.projectId === projectId)
      if (existing) {
        return prev.map((item) => (item.projectId === projectId ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { projectId, projectTitle, price, quantity: 1 }]
    })
  }

  const removeItem = (projectId: string) => {
    setItems((prev) => prev.filter((item) => item.projectId !== projectId))
  }

  const clearCart = () => {
    setItems([])
  }

  const updateQuantity = (projectId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(projectId)
    } else {
      setItems((prev) => prev.map((item) => (item.projectId === projectId ? { ...item, quantity } : item)))
    }
  }

  return (
    <CartContext.Provider value={{ items, total, addItem, removeItem, clearCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
