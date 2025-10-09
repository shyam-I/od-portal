import { ProtectedRoute } from "@/components/protected-route"
import { HODDashboard } from "@/components/hod-dashboard"

export default function HODPage() {
  return (
    <ProtectedRoute allowedRoles={["hod"]}>
      <HODDashboard />
    </ProtectedRoute>
  )
}
