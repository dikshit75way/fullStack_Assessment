import type { Metadata } from "next"
import ProfilePageClient from "./profile-client-page"

export const metadata: Metadata = {
  title: "My Profile - CodeHub",
  description: "Manage your CodeHub profile",
}

export default function ProfilePage() {
  return <ProfilePageClient />
}
