"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTheme } from "@/lib/theme-provider"

const MailIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const LockIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
    />
  </svg>
)

const SunIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="4" strokeWidth="2" />
    <path
      strokeWidth="2"
      d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M17.66 6.34l1.41-1.41M4.93 19.07l1.41-1.41"
    />
  </svg>
)

const MoonIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeWidth="2" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
)

type Role = "student" | "staff" | "hod"

export function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState<Role>("student")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Simulate auth (replace with real API if available)
      await new Promise((r) => setTimeout(r, 800))

      // Store a simple session object for the demo auth context
      const userData = {
        name: email?.split("@")[0] || "User",
        email,
        role: selectedRole,
      }
      localStorage.setItem("od-user", JSON.stringify(userData))

      // Route by role
      if (selectedRole === "student") router.push("/student")
      else if (selectedRole === "staff") router.push("/staff")
      else router.push("/hod")
    } catch (err) {
      setError("Sign in failed. Please try again.")
      console.error("[v0] Sign in error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const roles: { value: Role; label: string; description: string }[] = [
    { value: "student", label: "Student", description: "Request and track OD applications" },
    { value: "staff", label: "Staff Coordinator", description: "Review and approve OD requests" },
    { value: "hod", label: "HOD", description: "View approved OD records" },
  ]

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      {/* Theme toggle */}
      <div className="fixed right-4 top-4 z-50 animate-fade-in">
        <button
          onClick={toggleTheme}
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-2 text-sm shadow-sm backdrop-blur transition-smooth hover:scale-[1.02] hover:shadow-md"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground transition-transform">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </span>
          <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"} mode</span>
        </button>
      </div>

      <Card className="w-full max-w-md animate-scale-in hover-lift transition-smooth">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-smooth hover:scale-110">
            <span className="text-2xl font-bold text-primary">RC</span>
          </div>
          <CardTitle className="text-2xl font-bold">Sign in</CardTitle>
          <CardDescription>Access your OD Portal</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <div className="absolute left-3 top-3 text-muted-foreground">
                  <MailIcon />
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 transition-colors-smooth"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <div className="absolute left-3 top-3 text-muted-foreground">
                  <LockIcon />
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 transition-colors-smooth"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Role</Label>
              <div className="grid gap-2">
                {roles.map((role) => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setSelectedRole(role.value)}
                    className={`flex items-start gap-3 rounded-lg border p-3 text-left transition-smooth hover:scale-[1.02] ${
                      selectedRole === role.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-smooth ${
                        selectedRole === role.value ? "border-primary bg-primary" : "border-muted-foreground"
                      }`}
                    >
                      {selectedRole === role.value && (
                        <div className="h-2 w-2 rounded-full bg-primary-foreground animate-scale-in" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{role.label}</p>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive animate-fade-in">{error}</div>
            )}

            <Button type="submit" className="w-full transition-smooth hover:scale-[1.02]" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
