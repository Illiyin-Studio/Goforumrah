import Layout from '@/components/layout'
import { useSession, signIn, signOut } from "next-auth/react"

export default function Home() {
  return (
    <>
      <Layout>
        <main className="py-5">
          <div className="container">
            <div className="row g-3 align-items-end mb-3">
              <div className="col-auto">
                <button className="btn btn-lg btn-success">Primary Button</button>
              </div>
              <div className="col-auto">
                <button className="btn btn-success">Primary Button</button>
              </div>
              <div className="col-auto">
                <button className="btn btn-sm btn-success">Primary Button</button>
              </div>
            </div>
            <div className="row g-3 mb-3">
              <div className="col-auto">
                <h1>Heading 1</h1>
                <h2>Heading 2</h2>
                <h3>Heading 3</h3>
                <h4>Heading 4</h4>
                <h5>Heading 5</h5>
                <h6>Heading 6</h6>
              </div>
            </div>
          </div>
        </main>
      </Layout>
    </>
  )
}
