import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business"
import { useState } from "react"
import OpenAndCloseRoomCalendar from "@/components/fullcalendar/openAndCloseRoom"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"

export default function RateAvailabilityBusiness() {
    const [showMonthDropdown, setShowMonthDropdown] = useState<boolean>(false)
    const [showTimeSpanDropdown, setShowTimeSpanDropdown] = useState<boolean>(false)


    return (
        <Layout>
            <AdminLayout>
                <div className="admin-rate-availability__top">
                    <div className="admin-rate-availability__top-header">
                        <h4>Calendar</h4>
                        <div className="custom-dropdown">
                            <div onClick={() => setShowMonthDropdown(true)} className="custom-dropdown-toggle">
                                <div style={{ whiteSpace: "nowrap" }}>November 2023</div>
                                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                            </div>
                            <DropdownMenu show={showMonthDropdown} setShow={setShowMonthDropdown} className="admin-guestreview-business__dropdown-menu-option" style={{ marginTop: 8, width: 194 }}>
                                <div className="admin-guestreview-business__guest-rating-dropdown custom-dropdown-menu__options">
                                    <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                        November 2023
                                        <SVGIcon src={Icons.Check} width={16} height={16} className="admin-guestreview-business__dropdown dropdown-toggle-arrow" />
                                    </Link>
                                    <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                        November 2023
                                    </Link>
                                    <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                        November 2023
                                    </Link>
                                </div>
                            </DropdownMenu>
                        </div>
                    </div>
                    <div className="custom-dropdown">
                        <div onClick={() => setShowTimeSpanDropdown(true)} className="custom-dropdown-toggle">
                            <div style={{ whiteSpace: "nowrap" }}>Monthly view</div>
                            <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                        </div>
                        <DropdownMenu show={showTimeSpanDropdown} setShow={setShowTimeSpanDropdown} className="admin-guestreview-business__dropdown-menu-option" style={{ marginTop: 8, width: 194 }}>
                            <div className="admin-guestreview-business__guest-rating-dropdown custom-dropdown-menu__options">
                                <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                    Monthly view
                                    <SVGIcon src={Icons.Check} width={16} height={16} className="admin-guestreview-business__dropdown dropdown-toggle-arrow" />
                                </Link>
                                <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                    Monthly view
                                </Link>
                                <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                    Monthly view
                                </Link>
                            </div>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="container container-rate-availability my-5">
                    <div className="row">
                        <div className="col">
                            <OpenAndCloseRoomCalendar />
                        </div>
                    </div>
                    <div className="col-xl-4 admin-rate-availability__summary">
                        <div className="admin-rate-availability__summary-date">
                            <p className="admin-rate-availability__summary-date-desc">Selected Date</p>
                            <div className="tour-booking-details__ticket-block">
                                <label htmlFor="payment-expiryDate">Start Date</label>
                                <div className="tour-booking-details__payment-input">
                                    <input type="text" name="payment-expiryDate" id="payment-expiryDate" placeholder="3 - 11 - 2023" />
                                    <SVGIcon className="tour-booking-details__payment-input--icon" src={Icons.Calendar} width={20} height={20} />
                                </div>
                            </div>
                            <div className="tour-booking-details__ticket-block">
                                <label htmlFor="payment-expiryDate">End Date</label>
                                <div className="tour-booking-details__payment-input">
                                    <input type="text" name="payment-expiryDate" id="payment-expiryDate" placeholder="5 - 11 - 2023" />
                                    <SVGIcon className="tour-booking-details__payment-input--icon" src={Icons.Calendar} width={20} height={20} />
                                </div>
                            </div>
                        </div>
                        <div className="admin-rate-availability__summary-room">
                            <div className="admin-rate-availability__summary-room-desc">
                                <p className="admin-rate-availability__summary-room-desc--title">Room to Sell</p>
                                <p className="admin-rate-availability__summary-room-desc--subtitle">Update the number of rooms to sell this room type</p>
                            </div>
                            <div className="admin-rate-availability__summary-room-input">
                                <div className="tour-booking-details__ticket-block">
                                    <div className="tour-booking-details__payment-input">
                                        <input type="number" name="payment-expiryDate" id="payment-expiryDate" placeholder="1" />
                                    </div>
                                </div>
                                <p className="admin-rate-availability__summary-room-input--label">Room</p>
                            </div>
                        </div>
                        <div className="admin-rate-availability__summary-status">
                            <p className="admin-rate-availability__summary-status-desc">Room Status</p>
                            <div className="admin-rate-availability__summary-status-form">
                                <div className="admin-rate-availability__summary-status-form--check">
                                    <div className="search-tour-package__sidemenu-filter-item form-check">
                                        <input type="radio" id="filterSort1" name="filterSort" className="form-check-input" defaultChecked />
                                        <label htmlFor="filterSort1" className="form-check-label">Open</label>
                                    </div>
                                    <div className="search-tour-package__sidemenu-filter-item form-check">
                                        <input type="radio" id="filterSort1" name="filterSort" className="form-check-input" />
                                        <label htmlFor="filterSort1" className="form-check-label">Closed</label>
                                    </div>
                                </div>
                                <div className="admin-rate-availability__summary-status-price">
                                    <div className="admin-rate-availability__summary-status-price--form">
                                        <div className="admin-rate-availability__summary-status-price--icon-wrap">
                                            <div className="admin-rate-availability__summary-status-price--icon">
                                                <p className="admin-rate-availability__summary-status-price--icon">$</p>
                                            </div>
                                            <div className="search-bar__separator"></div>
                                        </div>
                                        <div className="admin-rate-availability__summary-status-price--input">
                                            <input type="text" name="payment-expiryDate" id="payment-expiryDate" placeholder="100" />
                                        </div>
                                    </div>
                                </div>
                                <div className="search-tour-package__sidemenu-filter-item form-check">
                                    <input type="checkbox" id="filterInputAll" className="form-check-input" />
                                    <label htmlFor="filterInputAll" className="form-check-label">Non-Refundable</label>
                                </div>
                            </div>
                            <div className="admin-rate-availability__summary-status-dropdown">
                                <label htmlFor="payment-expiryDate">Minimal lenght of stay</label>
                                <div className="custom-dropdown">
                                    <div onClick={() => setShowMonthDropdown(true)} className="admin-rate-availability__summary-status-dropdown custom-dropdown-toggle">
                                        <div style={{ whiteSpace: "nowrap" }}>1 Night</div>
                                        <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                                    </div>
                                    <DropdownMenu show={showMonthDropdown} setShow={setShowMonthDropdown} className="admin-guestreview-business__dropdown-menu-option" style={{ marginTop: 8, width: 194 }}>
                                        <div className="admin-guestreview-business__guest-rating-dropdown custom-dropdown-menu__options">
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                1 Night
                                                <SVGIcon src={Icons.Check} width={16} height={16} className="admin-guestreview-business__dropdown dropdown-toggle-arrow" />
                                            </Link>
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                1 Night
                                            </Link>
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                1 Night
                                            </Link>
                                        </div>
                                    </DropdownMenu>
                                </div>
                            </div>
                            <div className="admin-rate-availability__summary-footer">
                                <Link href={'#'} className="btn btn-md btn-outline-success text-black w-100">Cancel</Link>
                                <Link href={'#'} className="btn btn-md btn-success text-white w-100">Save</Link>
                            </div>
                            <p className="admin-rate-availability__summary-footer-desc">Change will be made to the following date : 3 November</p>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    )
}