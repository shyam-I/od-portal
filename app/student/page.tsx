import { ProtectedRoute } from "@/components/protected-route"
import { StudentDashboard } from "@/components/student-dashboard"

export default function StudentPage() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <StudentDashboard />
    </ProtectedRoute>
  )
}
