import { BlurPlaceholderImage } from '@/components/elements/images'
import React from 'react'
import defaultProfileImage from '@/assets/images/default_profile_64x64.png'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import Link from 'next/link'

const Header = () => {
  return (
    <div className="admin-business-header">
      <div className="admin-business-header__left">
      <div className="admin-business-header__left-content">
        <div className="admin-business-header__left-content-img">
            <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
        </div>
        <div className="admin-business-header__left-content-wrapper">
          <div className="admin-business-header__left-content-location">Big Makkah Hotel</div>
          <div className="admin-business-header__left-content-desc">#10292827</div>
        </div>
      </div>
        <div className="admin-business-header__left-content-link">
          <Link href="#" className="admin-business-header__left-content-link">See your property</Link>
        </div>
      </div>
      <div className="admin-business-header__right-content">
        <div className="admin-business-header__search">
          <input type="text" className="form-control" placeholder="Search" />
          <SVGIcon src={Icons.Search} width={20} height={20} />
        </div>
        <div className="admin-business-header__notification">
          <SVGIcon src={Icons.Bell} width={24} height={24} className="admin-business-header__notification-toggle admin-business-header__notification-toggle--has-dot" />
        </div>
        <div className="admin-business-header__user">
          <div className="admin-business-header__user-toggle">
            <BlurPlaceholderImage src={defaultProfileImage} alt="Administrator" width={64} height={64} className="admin-business-header__user-image" />
            <div>
              <div className="admin-business-header__user-name">John Doe</div>
              <div className="admin-business-header__user-title">Administrator</div>
            </div>
            <SVGIcon src={Icons.ArrowDown} width={20} height={20} className="admin-business-header__user-arrow" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header