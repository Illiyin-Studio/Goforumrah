import React from 'react'
import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'

const Header = () => {
  return (
    <div className="user-layout-header">
      <div className="container">
        <div className="user-layout-header__content">
          <a href="#">
            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
          </a>
          <h4>Booking history</h4>
        </div>
      </div>
    </div>
  )
}

export default Header