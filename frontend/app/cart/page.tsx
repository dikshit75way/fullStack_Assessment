import type { Metadata } from "next"
import CartPageClient from "./cart-client-page"

export const metadata: Metadata = {
  title: "Shopping Cart - CodeHub",
  description: "Review and checkout your code projects",
}

export default function CartPage() {
  return <CartPageClient />
}
