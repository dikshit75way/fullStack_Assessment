// Mock API layer - easily replaceable with real backend endpoints

export const MOCK_PROJECTS = [
  {
    id: "1",
    title: "React E-commerce Template",
    description: "Production-ready e-commerce template with Stripe integration, shopping cart, and admin dashboard",
    author: { id: "a1", name: "DevMaster", role: "seller" as const },
    price: 49,
    rating: 4.9,
    reviews: 342,
    downloads: 1200,
    tags: ["React", "Next.js", "TypeScript", "Stripe"],
    category: "ecommerce",
    screenshots: ["/ecommerce-template-1.jpg", "/ecommerce-template-2.jpg"],
    zipUrl: "https://example.com/react-ecommerce.zip",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-11-20"),
  },
  {
    id: "2",
    title: "Node.js REST API Boilerplate",
    description: "Complete REST API with JWT authentication, MongoDB integration, and comprehensive documentation",
    author: { id: "a2", name: "BackendPro", role: "seller" as const },
    price: 39,
    rating: 4.8,
    reviews: 287,
    downloads: 980,
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
    category: "backend",
    screenshots: ["/node-api-boilerplate.jpg"],
    zipUrl: "https://example.com/nodejs-api.zip",
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-11-18"),
  },
  {
    id: "3",
    title: "Vue Dashboard UI Kit",
    description: "Beautiful admin dashboard with 50+ components, charts, and pre-built pages",
    author: { id: "a3", name: "DesignLab", role: "seller" as const },
    price: 59,
    rating: 4.7,
    reviews: 156,
    downloads: 620,
    tags: ["Vue", "Tailwind CSS", "Chart.js", "UI"],
    category: "dashboard",
    screenshots: ["/vue-dashboard-ui.jpg"],
    zipUrl: "https://example.com/vue-dashboard.zip",
    createdAt: new Date("2024-03-05"),
    updatedAt: new Date("2024-11-15"),
  },
  {
    id: "4",
    title: "React Native Mobile App Starter",
    description: "Cross-platform mobile app template with navigation, auth, and API integration",
    author: { id: "a4", name: "MobileGuru", role: "seller" as const },
    price: 79,
    rating: 4.6,
    reviews: 98,
    downloads: 420,
    tags: ["React Native", "Expo", "TypeScript", "Mobile"],
    category: "mobile",
    screenshots: ["/react-native-app.jpg"],
    zipUrl: "https://example.com/react-native-starter.zip",
    createdAt: new Date("2024-04-12"),
    updatedAt: new Date("2024-11-12"),
  },
  {
    id: "5",
    title: "Svelte Component Library",
    description: "Reusable Svelte components for rapid UI development with Tailwind CSS",
    author: { id: "a5", name: "SvelteSpecialist", role: "seller" as const },
    price: 44,
    rating: 4.8,
    reviews: 124,
    downloads: 540,
    tags: ["Svelte", "TypeScript", "Tailwind CSS", "Components"],
    category: "frontend",
    screenshots: ["/svelte-components.jpg"],
    zipUrl: "https://example.com/svelte-library.zip",
    createdAt: new Date("2024-05-20"),
    updatedAt: new Date("2024-11-10"),
  },
  {
    id: "6",
    title: "Shopify Theme Builder",
    description: "Custom Shopify theme with drag-and-drop builder and advanced customization",
    author: { id: "a6", name: "ThemeCreator", role: "seller" as const },
    price: 89,
    rating: 4.9,
    reviews: 211,
    downloads: 890,
    tags: ["Shopify", "Liquid", "E-commerce", "Theme"],
    category: "ecommerce",
    screenshots: ["/shopify-theme.jpg"],
    zipUrl: "https://example.com/shopify-theme.zip",
    createdAt: new Date("2024-06-08"),
    updatedAt: new Date("2024-11-08"),
  },
]

export const CATEGORIES = [
  { value: "all", label: "All Categories" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "backend", label: "Backend" },
  { value: "frontend", label: "Frontend" },
  { value: "mobile", label: "Mobile" },
  { value: "dashboard", label: "Dashboard" },
  { value: "cms", label: "CMS" },
]

export function getProjects(
  category?: string,
  search?: string,
  sortBy: "newest" | "popular" | "rating" | "price-low" | "price-high" = "newest",
) {
  let filtered = MOCK_PROJECTS

  if (category && category !== "all") {
    filtered = filtered.filter((p) => p.category === category)
  }

  if (search) {
    const searchLower = search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.tags.some((t) => t.toLowerCase().includes(searchLower)),
    )
  }

  // Sort
  if (sortBy === "popular") {
    filtered.sort((a, b) => b.downloads - a.downloads)
  } else if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating)
  } else if (sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price)
  } else {
    filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  return filtered
}

export function getProjectById(id: string) {
  return MOCK_PROJECTS.find((p) => p.id === id)
}
