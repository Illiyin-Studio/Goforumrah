import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import { signOut } from 'next-auth/react'
import Link from 'next/link'
import React from 'react'

interface IProps {
  activeMenu?: string
}

const Sidebar = (props: IProps) => {
  return (
    <div className="user-layout-sidebar">
      <div className="profile-card">
        <div className="profile-card__icon-wrapper">
          <SVGIcon src={Icons.User} width={20} height={20} />
        </div>
        <div className="profile-card__name">Abdurrahman</div>
        <div className="profile-card__email">Abdurrahman@gmail.com</div>
      </div>

      <div className="menu">
        <Link href={'/user/account'} className={`menu__link ${props.activeMenu === 'account' ? 'active' : ''}`}>
          <SVGIcon className="menu__link-icon" src={Icons.User} width={20} height={20} />
          <span>My account</span>
          <SVGIcon className="menu__link-arrow-icon" src={Icons.ArrowRight} width={16} height={16} />
        </Link>
        <Link href={'/user/booking'} className={`menu__link ${props.activeMenu === 'booking' ? 'active' : ''}`}>
          <SVGIcon className="menu__link-icon" src={Icons.Box} width={20} height={20} />
          <span>My booking</span>
          <SVGIcon className="menu__link-arrow-icon" src={Icons.ArrowRight} width={16} height={16} />
        </Link>
        <Link href={'/user/review'} className={`menu__link ${props.activeMenu === 'review' ? 'active' : ''}`}>
          <SVGIcon className="menu__link-icon" src={Icons.StarOutline} width={20} height={20} />
          <span>My review</span>
          <SVGIcon className="menu__link-arrow-icon" src={Icons.ArrowRight} width={16} height={16} />
        </Link>
        <Link href={'/user/settings'} className={`menu__link ${props.activeMenu === 'settings' ? 'active' : ''}`}>
          <SVGIcon className="menu__link-icon" src={Icons.Setting} width={20} height={20} />
          <span>Account Setting</span>
          <SVGIcon className="menu__link-arrow-icon" src={Icons.ArrowRight} width={16} height={16} />
        </Link>
        <Link href={'/user/help'} className={`menu__link ${props.activeMenu === 'help' ? 'active' : ''}`}>
          <SVGIcon className="menu__link-icon" src={Icons.Help} width={20} height={20} />
          <span>Help</span>
          <SVGIcon className="menu__link-arrow-icon" src={Icons.ArrowRight} width={16} height={16} />
        </Link>
        <div onClick={() => signOut({ redirect: true, callbackUrl: '/' })} className="menu__link" style={{ cursor: 'pointer' }}>
          <SVGIcon className="menu__link-icon" src={Icons.Logout} width={20} height={20} />
          <span>Logout</span>
          <SVGIcon className="menu__link-arrow-icon" src={Icons.ArrowRight} width={16} height={16} />
        </div>
      </div>
    </div>
  )
}

export default Sidebar