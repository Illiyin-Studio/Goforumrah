import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business-account"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import DropdownMenu from "@/components/elements/dropdownMenu"

import Link from "next/link"


export default function MenuSettingBusiness() {
    return (
        <AdminLayout>
            <div className="container container-menusettings">
                <div className="admin-settings__wrapper">
                    <MenuBarSettings />
                    <ContentLinkedDevice />
                </div>
            </div>
        </AdminLayout>
    )
}

const MenuBarSettings = () => {
    return (
        <div className="admin-business-settings__menu">
            <div className="admin-business-settings__menu-list">
                <Link href="/business/hotel/account/change-password" className="admin-business-settings__menu-item ">
                    <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.Lock} width={20} height={20} />
                    <p className="admin-business-settings__menu-desc">Change Password</p>
                    <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
                </Link>
                <Link href="/business/hotel/account/manage-user" className="admin-business-settings__menu-item">
                    <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.UserThreeOutline} width={20} height={20} />
                    <p className="admin-business-settings__menu-desc">Manage User</p>
                    <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
                </Link>
                <Link href="/business/hotel/account/linked-device" className="admin-business-settings__menu-item active">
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


const ContentLinkedDevice = () => {
    return (
        <div className="admin-menu-settings__content">
            <div className="admin-linked-device__content-header">
                <h5>Linked Device</h5>
                <p className="admin-linked-device__content-header--subtitle">All devices connected to your account will be displayed here.</p>
            </div>
            <div className="table-responsive">
                <div className="admin-linked-device__content-item-wrapper">
                    <div className="admin-linked-device__content-item">
                        <div className="admin-linked-device__content-platform">
                            <div className="admin-linked-device__content-platform--rounded"></div>
                            <div className="admin-linked-device__content-platform-name">Windows</div>
                        </div>
                        <div className="admin-linked-device__content-info">
                            <div className="admin-linked-device__content-info-location">
                                <p className="admin-linked-device__content-info-location--name">Jeddah, Saudi Arabia</p>
                                <p className="admin-linked-device__content-info-location--date">October 20, 9:09 PM</p>
                            </div>
                            <div className="admin-linked-device__content-info-status">
                                <SVGIcon src={Icons.Dot} width={8} height={8} className="#" />
                                <Link href="#" className="admin-linked-device__content-info-status">Online</Link>
                            </div>
                        </div>
                        <Link href={"#"} className="admin-linked-device__content-info-status--out">Logout</Link>
                    </div>
                    <div className="admin-linked-device__content-item">
                        <div className="admin-linked-device__content-platform">
                            <div className="admin-linked-device__content-platform--rounded"></div>
                            <div className="admin-linked-device__content-platform-name">Windows</div>
                        </div>
                        <div className="admin-linked-device__content-info">
                            <div className="admin-linked-device__content-info-location">
                                <p className="admin-linked-device__content-info-location--name">Jeddah, Saudi Arabia</p>
                                <p className="admin-linked-device__content-info-location--date">October 20, 9:09 PM</p>
                            </div>
                            <div className="admin-linked-device__content-info-status">
                                <SVGIcon src={Icons.Dot} width={8} height={8} className="#" />
                                <Link href="#" className="admin-linked-device__content-info-status">Online</Link>
                            </div>
                        </div>
                        <Link href={"#"} className="admin-linked-device__content-info-status--out">Logout</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}