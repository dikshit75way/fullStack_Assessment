"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Moon, Sun, ShoppingCart, LogOut, User } from "lucide-react"
import { useSelector, useDispatch } from "react-redux"

import Button from "@/components/ui/button"
import type { RootState } from "@/app/redux/store"
import { logout } from "@/app/redux/slices/authSlice"

interface NavigationProps {
  isDark: boolean
  onThemeToggle: () => void
}

export default function Navigation({ isDark, onThemeToggle }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  )

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">CH</span>
            </div>
            CodeHub
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/marketplace" className="text-sm font-medium hover:text-primary">
              Marketplace
            </Link>

            {/* Role-based */}
            {user?.role === "User" && (
              <>
                <Link href="/sell" className="text-sm font-medium hover:text-primary">
                  Sell Code
                </Link>
                <Link href="/wallet/history" className="text-sm font-medium hover:text-primary">
                  Wallet History
                </Link>
              </>
            )}

            <Link href="/about" className="text-sm font-medium hover:text-primary">
              About
            </Link>
                <Link href="/wallet" className="text-sm font-medium hover:text-primary">
              Wallet History
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* Theme */}
            <button onClick={onThemeToggle} className="p-2 hover:bg-muted rounded-lg">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Cart */}
            <Link href="/cart">
              <button className="p-2 hover:bg-muted rounded-lg">
                <ShoppingCart size={20} />
              </button>
            </Link>

            {/* AUTH UI */}
            {!isAuthenticated ? (
              // ❌ Not logged in
              <div className="hidden sm:flex gap-2">
                <Link href="/login">
                  <Button variant="outline" size="sm">Login</Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            ) : (
              // ✅ Logged in
              <div className="hidden sm:flex items-center gap-3">
                <span className="text-sm flex items-center gap-1">
                  <User size={16} />
                  {user?.name}
                </span>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut size={16} className="mr-1" />
                  Logout
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-border space-y-2">
            <Link href="/marketplace" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Marketplace
            </Link>

            {user?.role === "User" && (
              <Link href="/sell" className="block px-4 py-2 hover:bg-muted rounded-lg">
                Sell Code
              </Link>
            )}

            <Link href="/about" className="block px-4 py-2 hover:bg-muted rounded-lg">
              About
            </Link>

            {!isAuthenticated ? (
              <div className="flex gap-2 px-4 pt-2">
                <Link href="/login" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link href="/signup" className="flex-1">
                  <Button size="sm" className="w-full">
                    Sign Up
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="px-4 pt-2">
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
