"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "./navbar"

const CalendarIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
)

const FileTextIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12h6m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
    />
  </svg>
)

const SendIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
)

const UserPlusIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
    />
  </svg>
)

const XIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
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
  department: string
  status: "pending" | "approved" | "rejected"
  submittedAt: string
  students: Student[]
}

export function StudentDashboard() {
  const { user } = useAuth()
  const [date, setDate] = useState("")
  const [reason, setReason] = useState("")
  const [department, setDepartment] = useState("")
  const [students, setStudents] = useState<Student[]>([])
  const [studentName, setStudentName] = useState("")
  const [studentDepartment, setStudentDepartment] = useState("")
  const [studentYear, setStudentYear] = useState("")
  const [showPreviousAttendees, setShowPreviousAttendees] = useState(false)
  const [previousAttendees, setPreviousAttendees] = useState<Student[]>([])
  const [editingAttendee, setEditingAttendee] = useState<Student | null>(null)
  const [requests, setRequests] = useState<ODRequest[]>([
    {
      id: "1",
      date: "2025-01-15",
      reason: "Blood Donation Camp",
      department: "Computer Science",
      status: "approved",
      submittedAt: "2025-01-10",
      students: [
        { name: "John Doe", department: "Computer Science", year: "3rd Year" },
        { name: "Jane Smith", department: "Computer Science", year: "2nd Year" },
      ],
    },
    {
      id: "2",
      date: "2025-01-20",
      reason: "Community Service Event",
      department: "Computer Science",
      status: "pending",
      submittedAt: "2025-01-12",
      students: [{ name: "Alice Johnson", department: "Electronics", year: "4th Year" }],
    },
  ])

  useEffect(() => {
    const uniqueStudents = new Map<string, Student>()
    requests.forEach((request) => {
      request.students.forEach((student) => {
        const key = `${student.name}-${student.department}-${student.year}`
        if (!uniqueStudents.has(key)) {
          uniqueStudents.set(key, student)
        }
      })
    })
    setPreviousAttendees(Array.from(uniqueStudents.values()))
  }, [requests])

  const addStudent = () => {
    if (studentName && studentDepartment && studentYear) {
      setStudents([...students, { name: studentName, department: studentDepartment, year: studentYear }])
      setStudentName("")
      setStudentDepartment("")
      setStudentYear("")
    }
  }

  const addPreviousAttendee = (attendee: Student) => {
    setEditingAttendee(attendee)
    setStudentName(attendee.name)
    setStudentDepartment(attendee.department)
    setStudentYear(attendee.year)
    setShowPreviousAttendees(false)
  }

  const removeStudent = (index: number) => {
    setStudents(students.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (students.length === 0) {
      alert("Please add at least one student to the OD request")
      return
    }

    const newRequest: ODRequest = {
      id: Date.now().toString(),
      date,
      reason,
      department,
      status: "pending",
      submittedAt: new Date().toISOString().split("T")[0],
      students: [...students],
    }

    setRequests([newRequest, ...requests])
    setDate("")
    setReason("")
    setDepartment("")
    setStudents([])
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold text-foreground">Student Dashboard</h2>
          <p className="mt-1 text-muted-foreground">Request and track your on-duty applications</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Request Form */}
          <Card className="animate-slide-in-left hover-lift transition-smooth">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileTextIcon />
                Request OD
              </CardTitle>
              <CardDescription>Submit a new on-duty request</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-muted-foreground">
                      <CalendarIcon />
                    </div>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="pl-10 transition-colors-smooth"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    placeholder="e.g., Computer Science"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="transition-colors-smooth"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason</Label>
                  <Textarea
                    id="reason"
                    placeholder="Describe the reason for OD request..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={3}
                    className="transition-colors-smooth"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2">
                      <UserPlusIcon />
                      Students Attending
                    </Label>
                    {previousAttendees.length > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setShowPreviousAttendees(!showPreviousAttendees)}
                        className="gap-2 text-xs transition-smooth"
                      >
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Previous Attendees
                      </Button>
                    )}
                  </div>

                  {showPreviousAttendees && previousAttendees.length > 0 && (
                    <div className="animate-scale-in space-y-2 rounded-lg border border-primary/30 bg-primary/5 p-3">
                      <p className="text-xs font-medium text-muted-foreground">Click to add from previous events:</p>
                      <div className="flex flex-wrap gap-2">
                        {previousAttendees.map((attendee, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => addPreviousAttendee(attendee)}
                            className="group flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs transition-smooth hover:border-primary hover:bg-primary/10"
                          >
                            <svg
                              className="h-3 w-3 text-muted-foreground transition-colors group-hover:text-primary"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span className="font-medium">{attendee.name}</span>
                            <span className="text-muted-foreground">
                              • {attendee.department} • {attendee.year}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4 transition-colors-smooth">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Input
                        placeholder="Student Name"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="transition-colors-smooth"
                      />
                      <Input
                        placeholder="Department"
                        value={studentDepartment}
                        onChange={(e) => setStudentDepartment(e.target.value)}
                        className="transition-colors-smooth"
                      />
                      <Input
                        placeholder="Year"
                        value={studentYear}
                        onChange={(e) => setStudentYear(e.target.value)}
                        className="transition-colors-smooth"
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={addStudent}
                      variant="secondary"
                      size="sm"
                      className="w-full gap-2 transition-smooth hover:scale-[1.02]"
                    >
                      <UserPlusIcon />
                      {editingAttendee ? "Add Student (Editable)" : "Add Student"}
                    </Button>
                    {editingAttendee && (
                      <Button
                        type="button"
                        onClick={() => {
                          setEditingAttendee(null)
                          setStudentName("")
                          setStudentDepartment("")
                          setStudentYear("")
                        }}
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs transition-smooth"
                      >
                        Clear Form
                      </Button>
                    )}
                  </div>

                  {students.length > 0 && (
                    <div className="space-y-2">
                      {students.map((student, index) => (
                        <div
                          key={index}
                          className="animate-scale-in flex items-center justify-between rounded-lg border border-border bg-card p-3 transition-smooth hover:border-primary/50"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{student.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {student.department} • {student.year}
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeStudent(index)}
                            className="h-8 w-8 p-0 text-destructive transition-smooth hover:scale-110 hover:bg-destructive/10 hover:text-destructive"
                          >
                            <XIcon />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full gap-2 transition-smooth hover:scale-[1.02]">
                  <SendIcon />
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Request History */}
          <Card className="animate-slide-in-right hover-lift transition-smooth">
            <CardHeader>
              <CardTitle>Your OD Requests</CardTitle>
              <CardDescription>Track the status of your applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {requests.length === 0 ? (
                  <p className="animate-pulse-subtle py-8 text-center text-sm text-muted-foreground">
                    No requests yet. Submit your first OD request!
                  </p>
                ) : (
                  requests.map((request, idx) => (
                    <div
                      key={request.id}
                      className="animate-fade-in rounded-lg border border-border bg-card p-4 transition-smooth hover:border-primary/50 hover:shadow-md"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      <div className="mb-2 flex items-start justify-between">
                        <div>
                          <p className="font-medium text-foreground">{request.reason}</p>
                          <p className="text-sm text-muted-foreground">{request.department}</p>
                        </div>
                        <Badge
                          className={`${getStatusColor(request.status)} transition-colors-smooth`}
                          variant="outline"
                        >
                          {request.status}
                        </Badge>
                      </div>
                      <div className="mb-2 space-y-1">
                        <p className="text-xs font-medium text-muted-foreground">
                          Students ({request.students.length}):
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {request.students.map((student, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs transition-smooth hover:scale-105">
                              {student.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>OD Date: {request.date}</span>
                        <span>•</span>
                        <span>Submitted: {request.submittedAt}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
