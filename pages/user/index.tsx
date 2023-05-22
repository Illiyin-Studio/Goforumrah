import { useSession } from "next-auth/react"
import Layout from "@/components/layout"
import UserLayout from '@/components/user/layout'
import Navbar from "@/components/layout/navbar"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Footer from "@/components/layout/footer"

export default function User() {
  const { data, status } = useSession()

  return (
    <Layout>
      <Layout>
        <Navbar showCurrency={true} hideAuthButtons={true} />
        <UserLayout activeMenu='account'>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </UserLayout>
        <Footer />
      </Layout>
    </Layout>
  )
}