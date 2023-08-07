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
                    <ContentManageUser />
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
                <Link href="/business/hotel/account/manage-user" className="admin-business-settings__menu-item active">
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


const ContentManageUser = () => {
    const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
    return (
        <div className="admin-menu-settings__content">
            <div className="admin-manage-user__content-header">
                <h5>Manage User Account</h5>
                <p className="admin-manage-user__content-header--subtitle">Set for anyone who can access your account</p>
            </div>
            <div className="table-responsive">
                <table className="admin-manage-user table table-borderless">
                <thead>
                    <tr>
                        <th className="admin-manage-user__content-table-head">User</th>
                        <th className="admin-manage-user__content-table-head">Access right</th>
                        <th className="admin-manage-user__content-table-head">Last Login</th>
                        <th className="admin-manage-user__content-table-head">Action</th>
                    </tr>
                </thead>
                <tbody className="admin-manage-user__content-table-wrapper">
                    <tr className="admin-manage-user__content-table-row">
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-customer">
                                <div className="admin-manage-user__content-table-customer-wrapper">
                                    <div className="admin-manage-user__content-table-customer--rounded"></div>
                                    <p className="admin-manage-user__content-table-customer-name">John Doe</p>
                                </div>
                                <p className="admin-manage-user__content-table-customer-desc">Johndoe@gmail.com</p>
                                <p className="admin-manage-user__content-table-customer-desc">+01 0000 00000 0000</p>
                            </div>
                        </td>
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-desc">Account Owner</div>
                        </td>
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-desc">19.00 - Feb 16</div>
                        </td>
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-desc"></div>
                        </td>
                    </tr>
                    <tr className="admin-manage-user__content-table-row">
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-customer">
                                <div className="admin-manage-user__content-table-customer-wrapper">
                                    <div className="admin-manage-user__content-table-customer--rounded"></div>
                                    <p className="admin-manage-user__content-table-customer-name">John Doe</p>
                                </div>
                                <p className="admin-manage-user__content-table-customer-desc">Johndoe@gmail.com</p>
                                <p className="admin-manage-user__content-table-customer-desc">+01 0000 00000 0000</p>
                            </div>
                        </td>
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-desc">Employee Account</div>
                        </td>
                        <td className="admin-manage-user__content-table">
                            <div className="admin-manage-user__content-table-desc">19.00 - Feb 16</div>
                        </td>
                        <td className="admin-manage-user__content-table">
                            <div className="custom-dropdown">
                                <div onClick={() => setShowReviewDropdown(true)}>
                                    <div className="admin-manage-user__dropdown-toggle" style={{ whiteSpace: "nowrap" }}>Manage</div>
                                </div>
                                <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-manage-user__dropdown-menu-option" style={{ marginTop: 8, width: 129 }}>
                                    <div className="admin-manage-user__guest-rating-dropdown custom-dropdown-menu__options">
                                        <Link href="#" className="admin-manage-user__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                            Edit access
                                        </Link>
                                        <Link href="#" className="admin-manage-user__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--danger custom-dropdown-menu__option--readonly">
                                            Remove User
                                        </Link>
                                    </div>
                                </DropdownMenu>
                            </div>
                        </td>
                    </tr>
                </tbody>

                </table>
            </div>
        </div>
    )
}