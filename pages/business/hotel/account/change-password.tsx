import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business-account"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function MenuSettingBusiness() {
  return (
    <AdminLayout>
      <div className="container container-menusettings">
        <div className="admin-settings__wrapper">
          <MenuBarSettings />
          <ContentChangePassword />
        </div>
      </div>
    </AdminLayout>
  )
}

const MenuBarSettings = () => {
  return (
    <div className="admin-business-settings__menu">
      <div className="admin-business-settings__menu-list">
        <Link href="/business/hotel/account/change-password" className="admin-business-settings__menu-item active">
          <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.Lock} width={20} height={20} />
          <p className="admin-business-settings__menu-desc">Change Password</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
        </Link>
        <Link href="/business/hotel/account/manage-user" className="admin-business-settings__menu-item ">
          <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.UserThreeOutline} width={20} height={20} />
          <p className="admin-business-settings__menu-desc">Manage User</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
        </Link>
        <Link href="/business/hotel/account/linked-device" className="admin-business-settings__menu-item ">
          <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.MonitorOutline} width={20} height={20} />
          <p className="admin-business-settings__menu-desc">Linked Device</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
        </Link>
        <Link href="#" className="admin-business-settings__menu-item">
          <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.Logout} width={20} height={20} />
          <p className="admin-business-settings__menu-desc">Logout</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
        </Link>
      </div>
    </div>
  )
}


const ContentChangePassword = () => {
  return (
    <div className="admin-menu-settings__content">
      <div className="admin-change-password__content-top">
        <div className="admin-change-password__content-require">
          <p className="admin-change-password__content-require-desc">Password must contain:</p>
          <div className="admin-change-password__content-require-wrapper">
            <div className="admin-change-password__content-require-item">
              <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              <p>At least 8 character</p>
            </div>
            <div className="admin-change-password__content-require-item">
              <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              <p>At least 1 Uppercase Letter</p>
            </div>
            <div className="admin-change-password__content-require-item">
              <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              <p>At least 8 Lowercase Letter</p>
            </div>
            <div className="admin-change-password__content-require-item">
              <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              <p>At least 1 Number</p>
            </div>
          </div>
        </div>
        <div className="booking-tour__contact w-100">
          <div className="booking-tour__contact-block w-100">
            <label htmlFor="contact-name">New Password</label>
            <input type="text" name="contact-name" id="contact-name" placeholder="Enter your current password" />
          </div>
          <div className="booking-tour__contact-block w-100">
            <label htmlFor="contact-name">Confirm New Password</label>
            <input type="text" name="contact-name" id="contact-name" placeholder="Confirm new password" />
          </div>
        </div>
      </div>
      <div className="admin-change-password__content-bottom">
        <Link href="/business/hotel/account/success" type="button" className="btn btn-lg btn-password btn-success">Save</Link>
      </div>
    </div >
  )
}