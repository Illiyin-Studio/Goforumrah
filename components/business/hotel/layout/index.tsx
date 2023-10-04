import React from 'react'
import Header from './header'
import Sidebar from './sidebar'
import { useRouter } from 'next/router'

interface IProps {
  children: React.ReactNode
}

const Layout = (props: IProps) => {
  const { pathname } = useRouter()

  return (
    <>
      <div className="admin-layout">
        <Header />
        <Sidebar />
        <div className="admin-layout__content-guest-review">
          {props.children}
        </div>
      </div>
    </>
  )
}

export default Layout