import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Button from "@/components/ui/button"

export default function CTA() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">Ready to monetize your code?</h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of developers earning from their expertise. Upload your projects and start selling today.
          </p>
          <Link href="/sell">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Get Started
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
