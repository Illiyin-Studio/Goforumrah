import React from 'react'
import Header from './header'
import Breadcrumb from './breadcrumb'
import Sidebar from './sidebar'

interface IProps {
  children: React.ReactNode
}

const Layout = (props: IProps) => {
  return (
    <>
      <Header />
      <Breadcrumb />
      <div className="container">
        <div className="user-layout">
          <Sidebar />
          <div className="user-layout__content">
            {props.children}
          </div>
        </div>
      </div>
    </>
  )
}

export default Layout