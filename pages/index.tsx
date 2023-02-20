import Layout from '@/components/layout'
import { useSession, signIn, signOut } from "next-auth/react"

export default function Home() {
  return (
    <>
      <Layout>
        <main>
          Homepage
        </main>
      </Layout>
    </>
  )
}
