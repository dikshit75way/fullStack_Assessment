"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Button from "@/components/ui/button"

interface AddProjectFormProps {
  onClose: () => void
  onSubmit: (formData: FormData) => Promise<void> // Updated to async
}

export default function AddProjectForm({ onClose, onSubmit }: AddProjectFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState<number | "">("")
  const [zipFile, setZipFile] = useState<File | null>(null)
  const [screenshots, setScreenshots] = useState<File[]>([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !description || !price || !zipFile) return

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append("title", title)
    formData.append("description", description)
    formData.append("price", price.toString())
    formData.append("zipFile", zipFile)
    screenshots.forEach((s) => formData.append("screenshots", s))

    try {
      await onSubmit(formData)
    } catch (err: any) {
      console.error(err)
      setError(err?.message || "Failed to add project")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Add New Project</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium">Title</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Price</label>
              <Input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">ZIP File</label>
              <Input type="file" accept=".zip" onChange={(e) => setZipFile(e.target.files?.[0] || null)} required />
            </div>
            <div>
              <label className="text-sm font-medium">Screenshots</label>
              <Input type="file" multiple accept="image/*" onChange={(e) => setScreenshots(Array.from(e.target.files || []))} />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>} {/* Error message */}

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={onClose} disabled={loading}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add Project"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
  