"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navbar } from "./navbar"

const CheckCircle2Icon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const SearchIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
)

interface Student {
  name: string
  department: string
  year: string
}

interface ODRequest {
  id: string
  date: string
  reason: string
  students: Student[]
  approvedBy: string
  approvedAt: string
}

export function HODDashboard() {
  const [searchDept, setSearchDept] = useState("")
  const [requests] = useState<ODRequest[]>([
    {
      id: "1",
      date: "2025-01-15",
      reason: "Blood Donation Camp",
      students: [
        { name: "Alex Johnson", department: "Computer Science", year: "3rd Year" },
        { name: "Sarah Williams", department: "Mechanical", year: "2nd Year" },
        { name: "David Lee", department: "Computer Science", year: "3rd Year" },
      ],
      approvedBy: "Dr. Smith",
      approvedAt: "2025-01-10",
    },
    {
      id: "2",
      date: "2025-01-15",
      reason: "Environmental Awareness Drive",
      students: [
        { name: "Michael Brown", department: "Mechanical", year: "4th Year" },
        { name: "Jessica Taylor", department: "Civil", year: "3rd Year" },
      ],
      approvedBy: "Dr. Johnson",
      approvedAt: "2025-01-09",
    },
    {
      id: "3",
      date: "2025-01-18",
      reason: "Community Service Event",
      students: [
        { name: "Emily Davis", department: "Computer Science", year: "2nd Year" },
        { name: "Robert Wilson", department: "Electrical", year: "3rd Year" },
        { name: "Amanda Martinez", department: "Computer Science", year: "4th Year" },
      ],
      approvedBy: "Dr. Smith",
      approvedAt: "2025-01-11",
    },
    {
      id: "4",
      date: "2025-01-20",
      reason: "Tech Workshop",
      students: [
        { name: "James Anderson", department: "Electronics", year: "3rd Year" },
        { name: "Lisa Thompson", department: "Computer Science", year: "2nd Year" },
      ],
      approvedBy: "Dr. Kumar",
      approvedAt: "2025-01-12",
    },
  ])

  const filteredRequests = requests.filter((req) => {
    if (searchDept === "") return true
    return req.students.some((student) => student.department.toLowerCase().includes(searchDept.toLowerCase()))
  })

  const totalStudents = requests.reduce((sum, req) => sum + req.students.length, 0)
  const allDepartments = Array.from(new Set(requests.flatMap((r) => r.students.map((s) => s.department))))

  const isStudentHighlighted = (student: Student) => {
    if (searchDept === "") return false
    return student.department.toLowerCase().includes(searchDept.toLowerCase())
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground">HOD Dashboard</h2>
          <p className="mt-1 text-muted-foreground">View approved on-duty records</p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card className="animate-slide-up hover:shadow-lg transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <CheckCircle2Icon />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalStudents}</p>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            className="animate-slide-up hover:shadow-lg transition-all duration-300"
            style={{ animationDelay: "0.1s" }}
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <SearchIcon />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{allDepartments.length}</p>
                  <p className="text-sm text-muted-foreground">Departments</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            className="animate-slide-up hover:shadow-lg transition-all duration-300"
            style={{ animationDelay: "0.2s" }}
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <CheckCircle2Icon />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{filteredRequests.length}</p>
                  <p className="text-sm text-muted-foreground">Filtered Requests</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle>Approved OD Records</CardTitle>
            <CardDescription>Read-only view of approved requests by department</CardDescription>
            <div className="pt-4">
              <Label htmlFor="search">Filter by Department</Label>
              <div className="relative mt-2">
                <div className="absolute left-3 top-3 text-muted-foreground">
                  <SearchIcon />
                </div>
                <Input
                  id="search"
                  placeholder="Search department..."
                  value={searchDept}
                  onChange={(e) => setSearchDept(e.target.value)}
                  className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-primary/20"
                />
              </div>
              {searchDept && (
                <p className="mt-2 text-sm text-muted-foreground animate-fade-in">
                  Highlighting students from <span className="font-semibold text-primary">{searchDept}</span>
                </p>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredRequests.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No approved requests found for this department.
                </p>
              ) : (
                filteredRequests.map((request) => (
                  <div
                    key={request.id}
                    className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all duration-300 animate-fade-in"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground">{request.reason}</p>
                          <p className="text-sm text-muted-foreground">OD Date: {request.date}</p>
                        </div>
                        <Badge className="bg-primary/10 text-primary border-primary/20" variant="outline">
                          Approved
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">Students ({request.students.length}):</p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {request.students.map((student, idx) => (
                            <div
                              key={idx}
                              className={`rounded-md border p-3 transition-all duration-300 ${
                                isStudentHighlighted(student)
                                  ? "border-primary bg-primary/10 shadow-sm animate-highlight scale-[1.02]"
                                  : "border-border bg-muted/30"
                              }`}
                            >
                              <p
                                className={`font-medium text-sm ${
                                  isStudentHighlighted(student) ? "text-primary" : "text-foreground"
                                }`}
                              >
                                {student.name}
                              </p>
                              <div className="mt-1 flex flex-wrap gap-2">
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    isStudentHighlighted(student)
                                      ? "border-primary/50 bg-primary/5 text-primary font-semibold"
                                      : "border-border bg-background"
                                  }`}
                                >
                                  {student.department}
                                </Badge>
                                <Badge variant="outline" className="text-xs border-border bg-background">
                                  {student.year}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-border pt-3 mt-2">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Approved By:</span> {request.approvedBy}
                        </p>
                        <p className="text-xs text-muted-foreground">Approved on {request.approvedAt}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
