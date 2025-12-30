// Redux store configuration for RTK Query and global state
// This will be expanded with slices and API endpoints

export const MOCK_USERS = {
  buyer: {
    id: "1",
    email: "buyer@example.com",
    name: "John Developer",
    role: "buyer" as const,
    walletBalance: 500,
  },
  seller: {
    id: "2",
    email: "seller@example.com",
    name: "Jane Developer",
    role: "seller" as const,
    walletBalance: 1200,
  },
}

export const MOCK_PROJECTS = [
  {
    id: "1",
    title: "React E-commerce Template",
    price: 49,
    rating: 4.9,
    reviews: 342,
  },
  {
    id: "2",
    title: "Node.js REST API Boilerplate",
    price: 39,
    rating: 4.8,
    reviews: 287,
  },
]
