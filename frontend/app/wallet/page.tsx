import type { Metadata } from "next"
import WalletPageClient from "./wallet-client-page"

export const metadata: Metadata = {
  title: "Wallet & Earnings - CodeHub",
  description: "Manage your wallet balance and earnings",
}

export default function WalletPage() {
  return <WalletPageClient />
}
