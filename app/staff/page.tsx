import { ProtectedRoute } from "@/components/protected-route"
import { StaffDashboard } from "@/components/staff-dashboard"

export default function StaffPage() {
  return (
    <ProtectedRoute allowedRoles={["staff"]}>
      <StaffDashboard />
    </ProtectedRoute>
  )
}
