import type { Metadata } from "next"
import Link from "next/link"
import SignupForm from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Sign Up - CodeHub Marketplace",
  description: "Create a new CodeHub account",
}

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl text-primary mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">CH</span>
            </div>
            CodeHub
          </Link>
        </div>
        <SignupForm />
      </div>
    </main>
  )
}
