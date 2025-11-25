import AdminSidebar from '@/components/admin/AdminSidebar'
import { StatsCards } from '@/components/admin/AdminTables'
import AdminGuard from '@/components/admin/AdminGuard'
import IncomeChart from '@/components/admin/IncomeChart'

export default function AdminDashboardPage() {
  return (
    <AdminGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container-responsive py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage your e-commerce platform</p>
          </div>
          
          <StatsCards />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
            <div className="lg:col-span-1">
              <AdminSidebar />
            </div>
            <div className="lg:col-span-3">
              <IncomeChart />
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  )
}





