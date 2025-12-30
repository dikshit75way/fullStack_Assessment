"use client"

import { useState } from "react"
import Navigation from "@/components/navigation/navigation"
import ProjectCard from "@/components/marketplace/project-card"
import Filters from "@/components/marketplace/filters"
import { useGetProjectsQuery, useCreateProjectMutation } from "@/app/redux/api/projectApi"
import AddProjectForm from "@/components/marketplace/add-project-form"
import { Plus } from "lucide-react"
import Button from "@/components/ui/button"

export default function MarketplaceClientPage() {
  const [isDark, setIsDark] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)

  const { data, isLoading, refetch } = useGetProjectsQuery()
  const projects = data?.data || [] // Updated to match backend response

  const [createProject] = useCreateProjectMutation()

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const handleAddProject = async (formData: FormData) => {
    try {
      await createProject(formData).unwrap()
      refetch() // refresh the list after adding
      setShowAddForm(false)
    } catch (err) {
      console.error("Failed to create project", err)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Marketplace</h1>
            <p className="text-lg text-muted-foreground">
              Discover {projects.length} high-quality source code projects
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
            <Plus size={16} /> Add Project
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Filters onSearch={() => {}} onSortChange={() => {}} onCategoryChange={() => {}} />
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <p className="text-center py-12 text-muted-foreground">Loading projects...</p>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter((p) => p.status === "PUBLISHED")
              .map((project) => (
                <ProjectCard key={project._id} {...project} />
              ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">No projects found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {showAddForm && <AddProjectForm onClose={() => setShowAddForm(false)} onSubmit={handleAddProject} />}
    </main>
  )
}
