import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from '@/components/elements/images'




export default function BookingHotelDetails() {
    return (
        <Layout>
            <AdminLayout>
                <div className="container admin-hotel-booking-details__container">
                    <div className="admin-hotel-booking-details">
                        <HotelBookingDetails />
                        <BookingHotelDetailsSummary />
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    )
}

const HotelBookingDetails = () => {
    return (
        <div className="admin-hotel-booking-details__content-wrapper">
            <div className="admin-hotel-booking-details__content">
                <div className="admin-hotel-booking-details__content-top">
                    <BlurPlaceholderImage className="admin-hotel-booking-details__content-top-image" src={Images.Placeholder} alt="Review Image" width={191} height={160} />
                    <div className="admin-hotel-booking-details__content-top-wrapper">
                        <div className="admin-hotel-booking-details__content-top-header">
                            <div className="admin-hotel-booking-details__content-top-header-value">
                                <p className="admin-hotel-booking-details__content-top-header-value--number">#5167623623</p>
                                <h5 className="admin-hotel-booking-details__content-top-header-value--name">Sheraton Makkah Jabal Al Kaaba Hotel</h5>
                                <p className="admin-hotel-booking-details__content-top-header-value--type">Twin Room (Standard)</p>
                            </div>
                            <div className="admin-hotel-booking-details__content-top-header btn btn-sm btn-outline-success">View Note</div>
                        </div>
                        <div className="admin-hotel-booking-details__content-top-desc">
                            <div className="admin-hotel-booking-details__content-top-desc-item">
                                <p className="admin-hotel-booking-details__content-top-desc-item">Duration</p>
                                <div className="admin-hotel-booking-details__content-top-desc-info">
                                    <SVGIcon src={Icons.Sun} width={20} height={20} />
                                    <p className="admin-hotel-booking-details__content-top-desc-info">1 Day</p>
                                </div>
                            </div>
                            <div className="admin-hotel-booking-details__content-top-desc-item">
                                <p className="admin-hotel-booking-details__content-top-desc-item">Room</p>
                                <div className="admin-hotel-booking-details__content-top-desc-info">
                                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                    <p className="admin-hotel-booking-details__content-top-desc-info">1 Room</p>
                                </div>
                            </div>
                            <div className="admin-hotel-booking-details__content-top-desc-item">
                                <p className="admin-hotel-booking-details__content-top-desc-item">Guest</p>
                                <div className="admin-hotel-booking-details__content-top-desc-info">
                                    <SVGIcon src={Icons.Users} width={20} height={20} />
                                    <p className="admin-hotel-booking-details__content-top-desc-info">2 Guest</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="admin-hotel-booking-details__separator"></div>
                <div className="admin-hotel-booking-details__content-date">
                    <div className="admin-hotel-booking-details__content-date-item">
                        <div className="admin-hotel-booking-details__content-date-icon">
                            <SVGIcon src={Icons.Calendar} width={20} height={20} />
                        </div>
                        <div className="admin-hotel-booking-details__content-date-value">
                            <p>Check-in</p>
                            <div className="admin-hotel-booking-details__content-date-value-detail">
                                <p className="admin-hotel-booking-details__content-date-value-detail--date">Sept 28, 2022</p>
                                <p className="admin-hotel-booking-details__content-date-value-detail--time">(06:00) - (21:00)</p>
                            </div>
                        </div>
                    </div>
                    <div className="admin-hotel-booking-details__content-date-item">
                        <div className="admin-hotel-booking-details__content-date-icon">
                            <SVGIcon src={Icons.Calendar} width={20} height={20} />
                        </div>
                        <div className="admin-hotel-booking-details__content-date-value">
                            <p>Check-out</p>
                            <div className="admin-hotel-booking-details__content-date-value-detail">
                                <p className="admin-hotel-booking-details__content-date-value-detail--date">Sept 29, 2022</p>
                                <p className="admin-hotel-booking-details__content-date-value-detail--time">(06:00) - (21:00)</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="admin-hotel-booking-details__separator"></div>
                <div className="admin-hotel-booking-details__content-location">
                    <p className="admin-hotel-booking-details__content-top-desc-item">Location</p>
                    <div className="admin-hotel-booking-details__content-location-wrap">
                        <div className="admin-hotel-booking-details__content-location-item">
                            <p className="admin-hotel-booking-details__content-date-value-detail--date">King Abdulaziz International Airport - Jeddah</p>
                            <div className="admin-hotel-booking-details__content-location-desc">
                                <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
                                <p>318, Federal circle, JFK Airport, USA 11432</p>
                            </div>
                        </div>
                        <button className="admin-hotel-booking-details__content-location-btn btn btn-sm btn-success">Open in Google Map</button>
                    </div>
                </div>
                <div className="admin-hotel-booking-details__content-information">
                    <p className="admin-hotel-booking-details__content-information-value">Additional Information</p>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
            </div>
            <div className="admin-hotel-booking-details__content-bottom">
                <h5>Detail Payment</h5>
                <div className="admin-hotel-booking-details__separator"></div>
                <div className="admin-hotel-booking-details__content-bottom-total">
                    <p className="admin-hotel-booking-details__content-bottom-total-desc">Total Payment</p>
                    <h5>$ 120.000</h5>
                </div>
                <a className="admin-hotel-booking-details__content-bottom-link">Show More</a>
            </div>
        </div>
    )
}

const BookingHotelDetailsSummary = () => {
    return (
        <div className="admin-hotel-booking-details__summary">
            <div className="admin-hotel-booking-details__summary-action">
                <button className="admin-hotel-booking-details__summary-action btn btn-md btn-success">
                    <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
                    Complete
                </button>
                <button className="admin-hotel-booking-details__summary-action btn btn-md btn-warning">
                    <SVGIcon src={Icons.Disabled} width={20} height={20} />
                    Pending
                </button>
                <button className="admin-hotel-booking-details__summary-action btn btn-md btn-danger">
                    <SVGIcon src={Icons.Cancel} width={20} height={20} />
                    Cancel
                </button>
            </div>
            <div className="admin-hotel-booking-details__summary-box">
                <div className="admin-hotel-booking-details__summary-row">
                    <h5>Customer</h5>
                    <a className="admin-hotel-booking-details__summary-row-link">See details</a>
                </div>
                <div className="admin-hotel-booking-details__summary-content">
                    <div className="admin-hotel-booking-details__summary-content-rounded"></div>
                    <div className="admin-hotel-booking-details__summary-content-wrapper">
                        <p className="admin-hotel-booking-details__summary-content-desc admin-hotel-booking-details__summary-content-desc--value">John Doe</p>
                        <p className="admin-hotel-booking-details__summary-content-desc">Johndoe@gmail.com</p>
                        <p className="admin-hotel-booking-details__summary-content-desc">+1 888 888 888</p>

                    </div>
                </div>
            </div>
            <div className="admin-hotel-booking-details__summary-box">
                <div className="admin-hotel-booking-details__summary-row">
                    <h5>Business Hotel</h5>
                    <a className="admin-hotel-booking-details__summary-row-link">See details</a>
                </div>
                <div className="admin-hotel-booking-details__summary-content">
                    <div className="admin-hotel-booking-details__summary-content-rounded"></div>
                    <div className="admin-hotel-booking-details__summary-content-wrapper">
                        <p className="admin-hotel-booking-details__summary-content-desc admin-hotel-booking-details__summary-content-desc--value">Makkah Hotel</p>
                        <p className="admin-hotel-booking-details__summary-content-desc">Johndoe@gmail.com</p>
                        <p className="admin-hotel-booking-details__summary-content-desc">+1 888 888 888</p>

                    </div>
                </div>
            </div>
        </div>
    )
}


