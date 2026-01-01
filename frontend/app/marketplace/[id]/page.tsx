"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation/navigation"
import { toast } from "sonner"
import { useGetProjectDetailsQuery } from "@/app/redux/api/projectApi"
import { useGetMeQuery } from "@/app/redux/api/authApi"
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { Star, Download, ArrowLeft, ShoppingCart, Calendar, User } from "lucide-react"
import Link from "next/link"
import {
  useBuyProjectMutation,
  useHasPurchasedQuery,
} from "@/app/redux/api/purchaseApi"
import {
  useLazyDownloadProjectQuery,
  useAddModuleMutation,
  useDeleteModuleMutation,
} from "@/app/redux/api/projectApi"
import { ReviewSection } from "@/components/reviews/review-section"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Trash2, Plus } from "lucide-react"

export default function ProjectPage() {
  const params = useParams()
  const { id } = params as { id: string }

  const { data, isLoading, isError } = useGetProjectDetailsQuery(id)
  const project = data?.data?.project
  const modules = data?.data?.modules || []

  const { data: purchasedData } = useHasPurchasedQuery(id)
  const hasPurchased = purchasedData?.data === true

  const { data: userData } = useGetMeQuery()
  // Helper to safely get owner ID string
  const getOwnerId = (owner: any) => {
    if (!owner) return ""
    return typeof owner === "string" ? owner : owner._id
  }
 const currentUserId = userData?.data?._id

const isOwner =
  Boolean(currentUserId) &&
  Boolean(project?.ownerId) &&
  currentUserId === getOwnerId(project?.ownerId)

  const [buyProject, { isLoading: isBuying }] = useBuyProjectMutation()
  const [downloadProject] = useLazyDownloadProjectQuery()
  const [addModule, { isLoading: isAddingModule }] = useAddModuleMutation()
  const [deleteModule, { isLoading: isDeletingModule }] = useDeleteModuleMutation()


  const [isDark, setIsDark] = useState(false)
  const [activeTab, setActiveTab] = useState<"overview" | "modules" | "reviews" | "author">("overview")
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  // Module Form State
  const [newModuleName, setNewModuleName] = useState("")
  const [newModuleDesc, setNewModuleDesc] = useState("")

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  if (isLoading) return <p className="text-center py-12">Loading project...</p>
  if (isError || !project) return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Project not found</h1>
        <Link href="/marketplace">
          <Button>Back to Marketplace</Button>
        </Link>
      </div>
    </main>
  )

  const {
    title,
    description,
    price,
    screenshots = [],
    ownerId,
    avgRating = 0,
    ratingCount = 0,
    totalSales = 0,
    createdAt
  } = project

  const handleBuy = async () => {
    try {
      await buyProject(id).unwrap()
      toast.success("Purchase successful! You can now download the source code.")
    } catch (err: any) {
      const errorMessage = err?.data?.message || err?.error || "Purchase failed"
      toast.error(errorMessage)
    }
  }

  const handleDownload = async () => {
    try {
      const res = await downloadProject(id).unwrap()
      window.location.href = res.data // signed URL
    } catch {
      toast.error("Download failed. Please try again.")
    }
  }


  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/marketplace" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft size={20} />
          Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">{title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
                {ownerId && (
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{ownerId.name}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{new Date(createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(avgRating) ? "fill-accent text-accent" : "text-muted"}
                    />
                  ))}
                </div>
                <span className="font-medium">{avgRating.toFixed(1)} rating</span>
                <span className="text-muted-foreground">({ratingCount} reviews)</span>
              </div>
            </div>

            {/* Screenshots */}
            {screenshots.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Screenshots</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {screenshots.map((screenshot, idx) => (
                    <div key={idx} className="aspect-video bg-muted rounded-lg overflow-hidden border border-border">
                      <img
                        src={screenshot}
                        alt={`Screenshot ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="border-b border-border mt-6">
              <div className="flex gap-8">
                {["overview", "modules", "reviews", "author"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-3 font-medium border-b-2 transition ${activeTab === tab
                      ? "text-primary border-primary"
                      : "text-muted-foreground border-transparent hover:text-foreground"
                      }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="mt-4">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                  
                  {modules.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold mb-3">Modules Included</h3>
                      <div className="space-y-3">
                        {modules.map((module: any, i: number) => (
                          <Card key={i}>
                            <CardHeader className="p-4">
                              <CardTitle className="text-lg">{module.name}</CardTitle>
                              <CardDescription>{module.description}</CardDescription>
                            </CardHeader>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

             {activeTab === "modules" && (
                <div className="space-y-6">
                  {isOwner && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Plus size={20} /> Add New Module
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form
                          onSubmit={async (e) => {
                            e.preventDefault()
                            if (!newModuleName || !newModuleDesc) return
                            try {
                              await addModule({ projectId: id, name: newModuleName, description: newModuleDesc }).unwrap()
                              setNewModuleName("")
                              setNewModuleDesc("")
                              toast.success("Module added successfully")
                            } catch (e: any) {
                              toast.error(e?.data?.message || "Failed to add module")
                            }
                          }}
                          className="space-y-4"
                        >
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Module Name</label>
                            <Input
                              value={newModuleName}
                              onChange={(e) => setNewModuleName(e.target.value)}
                              placeholder="e.g. User Authentication"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <Textarea
                              value={newModuleDesc}
                              onChange={(e) => setNewModuleDesc(e.target.value)}
                              placeholder="Describe what this module does..."
                            />
                          </div>
                          <Button disabled={isAddingModule}>
                            {isAddingModule ? "Adding..." : "Add Module"}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  )}

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">Modules Included ({modules.length})</h3>
                    {modules.length === 0 ? (
                      <p className="text-muted-foreground">No modules listed yet.</p>
                    ) : (
                      modules.map((module: any) => (
                        <Card key={module._id}>
                          <CardContent className="p-6 flex justify-between items-start gap-4">
                            <div>
                              <h4 className="text-lg font-bold mb-1">{module.name}</h4>
                              <p className="text-muted-foreground">{module.description}</p>
                            </div>
                            {isOwner && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                                onClick={async () => {
                                  if (confirm("Are you sure you want to delete this module?")) {
                                    try {
                                      await deleteModule(module._id).unwrap()
                                      toast.success("Module deleted")
                                    } catch (e: any) {
                                      toast.error(e?.data?.message || "Failed to delete")
                                    }
                                  }
                                }}
                              >
                                <Trash2 size={20} />
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                </div>
              )}



              {/* Review Tab */}
              {activeTab === "reviews" && (
                <div className="space-y-4">
                  <ReviewSection projectId={id} />
                </div>
              )}

              {/* Author Tab */}
              {activeTab === "author" && ownerId && (
                <div className="space-y-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center text-2xl font-bold text-primary">
                          {ownerId.name.charAt(0)}
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-xl font-bold mb-2">{ownerId.name}</h3>
                          <p className="text-muted-foreground mb-4">
                            Verified seller with {totalSales}+ total sales
                          </p>
                          <Button>View Profile</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="sticky top-24 space-y-4">
              <CardHeader className="pb-4 border-b border-border">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">${price.toFixed(2)}</div>
                <CardDescription>One-time purchase</CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => {
                    setIsAddingToCart(true)
                    setTimeout(() => setIsAddingToCart(false), 1000)
                  }}
                  disabled={isAddingToCart}
                >
                  <ShoppingCart size={20} />
                  {isAddingToCart ? "Added to Cart!" : "Add to Cart"}
                </Button>
                {hasPurchased ? (
                  <Button className="w-full" size="lg" onClick={handleDownload}>
                    <Download size={20} />
                    Download ZIP
                  </Button>
                ) : (
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleBuy}
                    disabled={isBuying}
                  >
                    <ShoppingCart size={20} />
                    {isBuying ? "Processing..." : "Buy Project"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main >
  )
}
