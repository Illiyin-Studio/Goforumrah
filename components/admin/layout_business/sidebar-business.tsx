import React from 'react'
import Link from 'next/link'
import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import Image from 'next/image'
import logoText from '@/assets/images/logo_text_dark.svg';
import { useRouter } from 'next/router'

const Sidebar = () => {
  const { pathname } = useRouter()

  return (
    <div className="admin-business-sidebar">
      <div className="admin-business-sidebar__header">
        <Image src={logoText} alt="GoForUmrah" width={146} height={26} />
      </div>
      <div className="admin-business-sidebar-menu-wrapper">
        <Link href={'/admin'} className={`admin-business-sidebar-menu ${pathname === '/admin_business' ? 'active' : ''}`}>
          <SVGIcon src={Icons.SquaresFor} width={20} height={20} />
          <span>Dashboard</span>
        </Link>
        <div>
          <a className={`admin-business-sidebar-menu ${pathname.includes('#') ? 'active' : 'collapsed'}`} data-bs-toggle="collapse" href="#" role="button" aria-expanded={!!pathname.includes('/admin/booking/')} aria-controls="sidebar-booking-menu">
            <SVGIcon className="admin-business-sidebar-menu-svg" src={Icons.Calendar} width={20} height={20} />
            <span>Rate & Availability</span>
          </a>
        </div>
        <div>
          <a className={`admin-business-sidebar-menu ${pathname.includes('#') ? 'active' : 'collapsed'}`} data-bs-toggle="collapse" href="#" role="button" aria-expanded={!!pathname.includes('/admin/booking/')} aria-controls="sidebar-booking-menu">
            <SVGIcon className="admin-business-sidebar-menu-svg" src={Icons.Reservation} width={20} height={20} />
            <span>Reservation</span>
          </a>
        </div>
        <div>
          <a className={`admin-business-sidebar-menu ${pathname.includes('#') ? 'active' : 'collapsed'}`} data-bs-toggle="collapse" href="#" role="button" aria-expanded={!!pathname.includes('/admin/booking/')} aria-controls="sidebar-booking-menu">
            <SVGIcon className="admin-business-sidebar-menu-svg" src={Icons.Property} width={20} height={20} />
            <span>Property</span>
          </a>
        </div>
        <div>
          <a className={`admin-business-sidebar-menu ${pathname.includes('#') ? 'active' : 'collapsed'}`} data-bs-toggle="collapse" href="#" role="button" aria-expanded={!!pathname.includes('/admin/booking/')} aria-controls="sidebar-booking-menu">
            <SVGIcon className="admin-business-sidebar-menu-svg" src={Icons.StarOutline} width={20} height={20} />
            <span>Guest Review</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Sidebar