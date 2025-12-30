"use client"

import type React from "react"

import { useState } from "react"
import Navigation from "@/components/navigation/navigation"
import ProtectedRoute from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, CheckCircle } from "lucide-react"

export default function SellPageClient() {
  const [isDark, setIsDark] = useState(false)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "frontend",
    tags: "",
  })

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1 && formData.title && formData.description && formData.price) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    }
  }

  return (
    <ProtectedRoute requiredRole="seller">
      <main className="min-h-screen bg-background text-foreground">
        <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-8">Upload & Sell Your Code</h1>

          {/* Progress */}
          <div className="flex gap-4 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`flex-1 h-2 rounded-full transition ${s <= step ? "bg-primary" : "bg-muted"}`} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <Card>
                  <CardHeader className="border-b border-border">
                    <CardTitle>Project Details</CardTitle>
                    <CardDescription>Tell us about your project</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Project Title</label>
                        <Input
                          type="text"
                          placeholder="e.g., React E-commerce Template"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                          placeholder="Describe your project..."
                          rows={4}
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Category</label>
                          <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            <option value="frontend">Frontend</option>
                            <option value="backend">Backend</option>
                            <option value="mobile">Mobile</option>
                            <option value="ecommerce">E-commerce</option>
                            <option value="dashboard">Dashboard</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">Price ($)</label>
                          <Input
                            type="number"
                            placeholder="49"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Tags (comma separated)</label>
                        <Input
                          type="text"
                          placeholder="React, Next.js, TypeScript"
                          value={formData.tags}
                          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        />
                      </div>

                      <Button type="submit" className="w-full">
                        Continue
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}

              {step === 2 && (
                <Card>
                  <CardHeader className="border-b border-border">
                    <CardTitle>Upload Files</CardTitle>
                    <CardDescription>Upload your project files</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-6">
                      {/* ZIP File Upload */}
                      <div>
                        <label className="block text-sm font-medium mb-3">Project Files (ZIP)</label>
                        <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/50 transition cursor-pointer">
                          <Upload size={32} className="mx-auto mb-3 text-primary" />
                          <p className="font-medium mb-1">Drop your ZIP file here</p>
                          <p className="text-sm text-muted-foreground">or click to browse</p>
                        </div>
                      </div>

                      {/* Screenshots */}
                      <div>
                        <label className="block text-sm font-medium mb-3">Screenshots (Optional)</label>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/30 transition cursor-pointer">
                          <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
                          <p className="font-medium mb-1">Upload screenshots</p>
                          <p className="text-sm text-muted-foreground">PNG, JPG up to 5MB each</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setStep(1)}>
                          Back
                        </Button>
                        <Button className="flex-1" onClick={() => setStep(3)}>
                          Continue
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {step === 3 && (
                <Card>
                  <CardHeader className="border-b border-border">
                    <CardTitle>Review & Submit</CardTitle>
                    <CardDescription>Review your project details before publishing</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex gap-3">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                      <div>
                        <p className="font-semibold text-green-700 dark:text-green-400">All set!</p>
                        <p className="text-sm text-green-600 dark:text-green-300">
                          Your project is ready to be published
                        </p>
                      </div>
                    </div>

                    <div className="bg-muted rounded-lg p-4 space-y-3">
                      <h3 className="font-semibold">{formData.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{formData.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.tags
                          .split(",")
                          .filter((t) => t.trim())
                          .map((tag) => (
                            <span key={tag.trim()} className="px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                              {tag.trim()}
                            </span>
                          ))}
                      </div>
                      <div className="pt-3 border-t border-border flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Category: {formData.category}</span>
                        <span className="text-xl font-bold text-primary">${formData.price}</span>
                      </div>
                    </div>

                    <Button
                      className="w-full"
                      size="lg"
                      onClick={() => {
                        // Store project
                        window.location.href = "/seller/dashboard"
                      }}
                    >
                      Publish Project
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Selling Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium mb-1">Attractive Pricing</p>
                    <p className="text-muted-foreground">Price competitively but fairly value your work</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Clear Description</p>
                    <p className="text-muted-foreground">Help buyers understand what they're getting</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Good Screenshots</p>
                    <p className="text-muted-foreground">Visual previews increase sales significantly</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Quality Code</p>
                    <p className="text-muted-foreground">Well-organized, documented code gets better ratings</p>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> Projects are reviewed before being published to ensure quality standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  )
}
