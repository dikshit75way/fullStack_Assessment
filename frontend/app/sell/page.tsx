import type { Metadata } from "next"
import SellPageClient from "./sell-client-page"

export const metadata: Metadata = {
  title: "Sell Code - CodeHub",
  description: "Upload and sell your source code projects",
}

export default function SellPage() {
  return <SellPageClient />
}
