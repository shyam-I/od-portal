"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "./navbar"

const CheckIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

const XIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const ClockIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

interface ODRequest {
  id: string
  studentName: string
  studentEmail: string
  date: string
  reason: string
  department: string
  status: "pending" | "approved" | "rejected"
  submittedAt: string
}

export function StaffDashboard() {
  const [requests, setRequests] = useState<ODRequest[]>([
    {
      id: "1",
      studentName: "Alex Johnson",
      studentEmail: "alex.johnson@example.com",
      date: "2025-01-20",
      reason: "Community Service Event",
      department: "Computer Science",
      status: "pending",
      submittedAt: "2025-01-12",
    },
    {
      id: "2",
      studentName: "Sarah Williams",
      studentEmail: "sarah.williams@example.com",
      date: "2025-01-22",
      reason: "Blood Donation Camp",
      department: "Electronics",
      status: "pending",
      submittedAt: "2025-01-13",
    },
    {
      id: "3",
      studentName: "Michael Brown",
      studentEmail: "michael.brown@example.com",
      date: "2025-01-15",
      reason: "Environmental Awareness Drive",
      department: "Mechanical",
      status: "approved",
      submittedAt: "2025-01-08",
    },
  ])

  const handleApprove = (id: string) => {
    setRequests(requests.map((req) => (req.id === id ? { ...req, status: "approved" as const } : req)))
  }

  const handleReject = (id: string) => {
    setRequests(requests.map((req) => (req.id === id ? { ...req, status: "rejected" as const } : req)))
  }

  const getStatusColor = (status: ODRequest["status"]) => {
    switch (status) {
      case "approved":
        return "bg-primary/10 text-primary border-primary/20"
      case "rejected":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const pendingCount = requests.filter((r) => r.status === "pending").length

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold text-foreground">Staff Coordinator Dashboard</h2>
          <p className="mt-1 text-muted-foreground">Review and manage OD requests</p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card className="animate-zoom-in hover-lift transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted animate-bounce-gentle">
                  <ClockIcon />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
                  <p className="text-sm text-muted-foreground">Pending Requests</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-zoom-in stagger-1 hover-lift transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <CheckIcon />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {requests.filter((r) => r.status === "approved").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Approved</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-zoom-in stagger-2 hover-lift transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                  <XIcon />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {requests.filter((r) => r.status === "rejected").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Rejected</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="animate-fade-in-up hover-lift">
          <CardHeader>
            <CardTitle>OD Requests</CardTitle>
            <CardDescription>Review and take action on student requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {requests.map((request, idx) => (
                <div
                  key={request.id}
                  className="rounded-lg border border-border bg-card p-4 animate-slide-up hover-glow transition-smooth"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground">{request.studentName}</p>
                          <p className="text-sm text-muted-foreground">{request.studentEmail}</p>
                        </div>
                        <Badge
                          className={`${getStatusColor(request.status)} transition-smooth animate-scale-in`}
                          variant="outline"
                        >
                          {request.status}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm text-foreground">
                          <span className="font-medium">Reason:</span> {request.reason}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Department:</span> {request.department}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">OD Date:</span> {request.date}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Submitted:</span> {request.submittedAt}
                        </p>
                      </div>
                    </div>

                    {request.status === "pending" && (
                      <div className="flex gap-2 sm:flex-col animate-fade-in">
                        <Button
                          size="sm"
                          onClick={() => handleApprove(request.id)}
                          className="flex-1 gap-2 sm:flex-none transition-smooth hover-scale button-press"
                        >
                          <CheckIcon />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleReject(request.id)}
                          className="flex-1 gap-2 sm:flex-none transition-smooth hover-scale button-press"
                        >
                          <XIcon />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
