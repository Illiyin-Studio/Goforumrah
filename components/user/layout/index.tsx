import React from 'react'
import Header from './header'
import Breadcrumb from './breadcrumb'
import Sidebar from './sidebar'

interface IProps {
  children: React.ReactNode
  activeMenu?: string
}

const Layout = (props: IProps) => {
  return (
    <>
      <Header />
      <Breadcrumb />
      <div className="container">
        <div className="user-layout">
          <Sidebar activeMenu={props.activeMenu} />
          <div className="user-layout-content">
            {props.children}
          </div>
        </div>
      </div>
    </>
  )
}

export default Layout