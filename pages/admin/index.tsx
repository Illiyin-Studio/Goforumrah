import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"

export default function Dashboard() {
  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          Dashboard
        </div>
      </AdminLayout>
    </Layout>
  )
}