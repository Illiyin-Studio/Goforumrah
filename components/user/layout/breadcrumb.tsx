import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import React from 'react'

const Breadcrumb = () => {
  return (
    <div className="container">
      <div className="user-layout-breadcrumb" style={{ marginBottom: 0 }}>
        <a href="#" className="active">My Booking</a>
        <div className="active">/</div>
        <div>Booking history</div>
      </div>
    </div>
  )
}

export default Breadcrumb