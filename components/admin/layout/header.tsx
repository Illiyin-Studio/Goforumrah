import { BlurPlaceholderImage } from '@/components/elements/images'
import React from 'react'
import defaultProfileImage from '@/assets/images/default_profile_64x64.png'
import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'

const Header = () => {
  return (
    <div className="admin-header">
      <h4 className="admin-header__title">Dashboard</h4>
      <div className="admin-header__right-content">
        <div className="admin-header__search">
          <input type="text" className="form-control" placeholder="Search" />
          <SVGIcon src={Icons.Search} width={20} height={20} />
        </div>
        <div className="admin-header__notification">
          <SVGIcon src={Icons.Bell} width={24} height={24} className="admin-header__notification-toggle admin-header__notification-toggle--has-dot" />
        </div>
        <div className="admin-header__user">
          <div className="admin-header__user-toggle">
            <BlurPlaceholderImage src={defaultProfileImage} alt="Administrator" width={64} height={64} className="admin-header__user-image" />
            <div>
              <div className="admin-header__user-name">John Doe</div>
              <div className="admin-header__user-title">Administrator</div>
            </div>
            <SVGIcon src={Icons.ArrowDown} width={20} height={20} className="admin-header__user-arrow" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header