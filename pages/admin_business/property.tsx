import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"

export default function DashboardBusiness() {
    return (
        <Layout>
            <AdminLayout>

                <div className="container property">

                    <div className="admin-latest-business__top-header">
                        <div className="admin-latest-business__top-header-wrapper">
                            <h4 className="admin-latest-business__top-header-title">Property</h4>
                        </div>
                        <button type="button" className="admin-latest-business__top-header-btn btn btn-md btn-outline-success">
                            <SVGIcon src={Icons.Plus} width={20} height={20} />
                            Add new room
                        </button>
                    </div>
                    <div className="property-alert__box company-detail__content-alert">
                        <SVGIcon className='tes' src={Icons.Info} width={28} height={28} />
                        <div className="company-detail__content-flag-desc">
                            <p className='company-detail__content-caption'>
                                If you register a new room, make sure to set Availability, Price, Photos, features and anything related to your service
                            </p>
                        </div>
                    </div>
                    <div className="admin-latest-business">
                        <div className="admin-latest-business__content">
                            <div className="admin-latest-business__content-img">
                                <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                            </div>
                            <div className="admin-latest-business__content-customer-wrapper">
                                <h5 className="admin-latest-business__content-customer-name">Kristin Watson</h5>
                                <div className="admin-latest-business__content-desc-wrapper">
                                    <div className="admin-latest-business__content-desc-night">
                                        <SVGIcon src={Icons.Moon} width={20} height={20} />
                                        <p className="admin-latest-business__content-desc-night">1 Night</p>
                                    </div>
                                    <div className="admin-latest-business__content-desc-room">
                                        <SVGIcon src={Icons.Door} width={20} height={20} />
                                        <p className="admin-latest-business__content-desc-room">5 Bedroom</p>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-arrival">
                                <div className="admin-latest-business__content-arrival-desc">
                                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                                </div>
                                <div className="admin-latest-business__content-arrival-wrapper">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-latest-business__content-arrival-date">8 Dec 2021</p>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-arrival">
                                <div className="admin-latest-business__content-arrival-desc">
                                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                                </div>
                                <div className="admin-latest-business__content-arrival-wrapper">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-latest-business__content-arrival-date">8 Dec 2021</p>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-status-wrapper">
                                <p className="admin-latest-business__content-status-wrapper">Status</p>
                                <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                            </div>
                            <div className="admin-latest-business__content-link">
                                <Link href="#" className="admin-latest-business__content-link">See Reservation</Link>
                            </div>
                        </div>

                        <div className="admin-latest-business__content">
                            <div className="admin-latest-business__content-img">
                                <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                            </div>
                            <div className="admin-latest-business__content-customer-wrapper">
                                <h5 className="admin-latest-business__content-customer-name">Kristin Watson</h5>
                                <div className="admin-latest-business__content-desc-wrapper">
                                    <div className="admin-latest-business__content-desc-night">
                                        <SVGIcon src={Icons.Moon} width={20} height={20} />
                                        <p className="admin-latest-business__content-desc-night">1 Night</p>
                                    </div>
                                    <div className="admin-latest-business__content-desc-room">
                                        <SVGIcon src={Icons.Door} width={20} height={20} />
                                        <p className="admin-latest-business__content-desc-room">5 Bedroom</p>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-arrival">
                                <div className="admin-latest-business__content-arrival-desc">
                                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                                </div>
                                <div className="admin-latest-business__content-arrival-wrapper">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-latest-business__content-arrival-date">8 Dec 2021</p>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-arrival">
                                <div className="admin-latest-business__content-arrival-desc">
                                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                                </div>
                                <div className="admin-latest-business__content-arrival-wrapper">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-latest-business__content-arrival-date">8 Dec 2021</p>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-status-wrapper">
                                <p className="admin-latest-business__content-status-wrapper">Status</p>
                                <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                            </div>
                            <div className="admin-latest-business__content-link">
                                <Link href="#" className="admin-latest-business__content-link">See Reservation</Link>
                            </div>
                        </div>

                        <div className="admin-latest-business__content">
                            <div className="admin-latest-business__content-img">
                                <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                            </div>
                            <div className="admin-latest-business__content-customer-wrapper">
                                <h5 className="admin-latest-business__content-customer-name">Kristin Watson</h5>
                                <div className="admin-latest-business__content-desc-wrapper">
                                    <div className="admin-latest-business__content-desc-night">
                                        <SVGIcon src={Icons.Moon} width={20} height={20} />
                                        <p className="admin-latest-business__content-desc-night">1 Night</p>
                                    </div>
                                    <div className="admin-latest-business__content-desc-room">
                                        <SVGIcon src={Icons.Door} width={20} height={20} />
                                        <p className="admin-latest-business__content-desc-room">5 Bedroom</p>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-arrival">
                                <div className="admin-latest-business__content-arrival-desc">
                                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                                </div>
                                <div className="admin-latest-business__content-arrival-wrapper">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-latest-business__content-arrival-date">8 Dec 2021</p>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-arrival">
                                <div className="admin-latest-business__content-arrival-desc">
                                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                                </div>
                                <div className="admin-latest-business__content-arrival-wrapper">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-latest-business__content-arrival-date">8 Dec 2021</p>
                                </div>
                            </div>
                            <div className="admin-latest-business__content-status-wrapper">
                                <p className="admin-latest-business__content-status-wrapper">Status</p>
                                <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                            </div>
                            <div className="admin-latest-business__content-link">
                                <Link href="#" className="admin-latest-business__content-link">See Reservation</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    )
}