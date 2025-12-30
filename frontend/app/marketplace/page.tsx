import type { Metadata } from "next"
import MarketplaceClientPage from "./marketplace-client-page"

export const metadata: Metadata = {
  title: "Marketplace - CodeHub",
  description: "Browse and buy quality source code projects",
}

export default function MarketplacePage() {
  return <MarketplaceClientPage />
}
