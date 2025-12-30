"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import Navigation from "@/components/navigation/navigation"
import ProtectedRoute from "@/components/auth/protected-route"

import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { logout as logoutAction } from "../redux/slices/authSlice"
import { useLogoutMutation } from "../redux/api/authApi"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { User, LogOut, Settings, Download } from "lucide-react"

export default function ProfilePageClient() {
  const [isDark, setIsDark] = useState(false)
  const [activeTab, setActiveTab] = useState<"overview" | "purchases" | "settings">(
    "overview"
  )

  const router = useRouter()
  const dispatch = useAppDispatch()

  const { user } = useAppSelector((state) => state.auth)
  const [logoutApi] = useLogoutMutation()

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap()
    } catch {
      // ignore API failure, still logout locally
    } finally {
      dispatch(logoutAction())
      router.replace("/")
    }
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-background text-foreground">
        <Navigation isDark={isDark} onThemeToggle={toggleTheme} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <Card className="mb-8 bg-gradient-to-r from-primary/5 via-accent/5 to-transparent">
            <CardContent className="flex items-start justify-between pt-6">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-3xl font-bold text-primary">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h1 className="text-3xl font-bold mb-2">{user?.name}</h1>
                  <p className="text-muted-foreground mb-3">{user?.email}</p>

                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full">
                      {user?.role}
                    </span>

                    <span className="px-3 py-1 bg-accent/20 text-accent text-sm font-medium rounded-full">
                      Member since{" "}
                      {new Date(user?.createdAt ?? Date.now()).getFullYear()}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
                title="Sign out"
              >
                <LogOut size={24} />
              </button>
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="border-b border-border mb-8">
            <div className="flex gap-8">
              {["overview", "purchases", "settings"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-3 font-medium border-b-2 transition ${
                    activeTab === tab
                      ? "text-primary border-primary"
                      : "text-muted-foreground border-transparent hover:text-foreground"
                  }`}
                >
                  {tab === "overview"
                    ? "Overview"
                    : tab === "purchases"
                    ? "My Downloads"
                    : "Settings"}
                </button>
              ))}
            </div>
          </div>

          {/* Overview */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Account Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">
                    ${user?.walletBalance?.toFixed(2)}
                  </div>
                  <Link href="/wallet">
                    <Button size="sm" variant="outline" className="w-full">
                      Manage Wallet
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Purchases
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent mb-2">12</div>
                  <p className="text-sm text-muted-foreground">$547 spent</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Member Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full" />
                    <span className="font-bold">Active</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Good standing</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Purchases */}
          {activeTab === "purchases" && (
            <Card>
              <CardHeader className="border-b border-border">
                <CardTitle className="flex items-center gap-2">
                  <Download size={20} />
                  My Downloads
                </CardTitle>
                <CardDescription>
                  Projects you've purchased and can download
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6 space-y-4">
                {[
                  { id: "1", title: "React E-commerce Template", date: "Nov 20, 2024" },
                  { id: "2", title: "Vue Dashboard UI Kit", date: "Nov 15, 2024" },
                  { id: "3", title: "Node.js REST API Boilerplate", date: "Nov 10, 2024" },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-muted rounded-lg"
                  >
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">
                        Downloaded {item.date}
                      </p>
                    </div>
                    <Button size="sm">Download</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="border-b border-border">
                  <CardTitle className="flex items-center gap-2">
                    <User size={20} />
                    Account Settings
                  </CardTitle>
                </CardHeader>

                <CardContent className="pt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      value={user?.email}
                      disabled
                      className="w-full px-3 py-2 bg-muted border rounded-lg text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Name
                    </label>
                    <input
                      value={user?.name}
                      disabled
                      className="w-full px-3 py-2 bg-muted border rounded-lg text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Account Type
                    </label>
                    <div className="px-3 py-2 bg-muted border rounded-lg text-sm font-medium">
                      {user?.role}
                    </div>
                  </div>

                  <Button className="w-full" disabled>
                    <Settings size={16} className="mr-2" />
                    Edit Profile (Coming Soon)
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-destructive/30">
                <CardHeader className="border-b border-destructive/30">
                  <CardTitle className="text-destructive">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-4">
                    Delete your account and all associated data. This action
                    cannot be undone.
                  </p>
                  <Button variant="destructive" disabled>
                    Delete Account (Coming Soon)
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  )
}
