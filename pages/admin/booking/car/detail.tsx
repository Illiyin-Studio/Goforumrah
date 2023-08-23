import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from '@/components/elements/images'
import iconCheck from 'assets/images/icon_check_soft.svg'
import iconSuspended from 'assets/images/icon_suspended_soft.svg'
import iconCancel from 'assets/images/icon_cancel_soft.svg'

export default function BookingHotelDetails() {

    const [isComplete, setIsComplete] = useState<boolean>(false);
    const [isSuspended, setIsSuspended] = useState<boolean>(false);
    const [isCanceled, setIsCanceled] = useState<boolean>(false);
    const [isSetActive, setIsActive] = useState<boolean>(false);


    return (
        <Layout>
            <AdminLayout>
                <div className="container admin-booking-car-details__container">
                    {isComplete && <BannerComplete />}
                    {isSuspended && <BannerSuspended />}
                    {isCanceled && <BannerCanceled />}
                    <div className="admin-booking-car-details">
                        <HotelBookingDetails />
                        <BookingHotelDetailsSummary isComplete={isComplete} isSuspended={isSuspended} isCanceled={isCanceled} />
                    </div>
                </div>
            </AdminLayout>
            <PopupComplete handleComplete={() => setIsComplete(true)} />
            <PopupSuspend handleSuspended={() => setIsSuspended(true)} />
            <PopupCancel handleCanceled={() => setIsCanceled(true)} />
            <PopupNote />
        </Layout>


    )
}

const HotelBookingDetails = () => {
    return (
        <div className="admin-booking-car-details__content-wrapper">
            <div className="admin-booking-car-details__content">
                <div className="admin-booking-car-details__content-top">
                    <BlurPlaceholderImage className="admin-booking-car-details__content-top-image" src={Images.Placeholder} alt="Review Image" width={191} height={160} />
                    <div className="admin-booking-car-details__content-top-wrapper">
                        <div className="admin-booking-car-details__content-top-header">
                            <div className="admin-booking-car-details__content-top-header-value">
                                <p className="admin-booking-car-details__content-top-header-value--number">#5167623623</p>
                                <h5 className="admin-booking-car-details__content-top-header-value--name">Mercedez-Benz E-Class Estate</h5>
                                <p className="admin-booking-car-details__content-top-header-value--type">Twin Room (Standard)</p>
                            </div>
                            <a href="#popUpNote" className="admin-booking-car-details__content-top-header btn btn-sm btn-outline-success">View Note</a>
                        </div>
                        <div className="admin-booking-car-details__content-top-desc">
                            <div className="admin-booking-car-details__content-top-desc-item">
                                <p className="admin-booking-car-details__content-top-desc-item">Driver Name</p>
                                <div className="admin-booking-car-details__content-top-desc-info">
                                    <SVGIcon src={Icons.User} width={20} height={20} />
                                    <p className="admin-booking-car-details__content-top-desc-info">Mr. Michael</p>
                                </div>
                            </div>
                            <div className="admin-booking-car-details__content-top-desc-item">
                                <p className="admin-booking-car-details__content-top-desc-item">Duration</p>
                                <div className="admin-booking-car-details__content-top-desc-info">
                                    <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                                    <p className="admin-booking-car-details__content-top-desc-info">1 Day</p>
                                </div>
                            </div>
                            <div className="admin-booking-car-details__content-top-desc-item">
                                <p className="admin-booking-car-details__content-top-desc-item">Car Specs</p>
                                <div className="admin-booking-car-details__content-top-desc-info">
                                    <SVGIcon src={Icons.Users} width={20} height={20} />
                                    <p className="admin-booking-car-details__content-top-desc-info">2 Guest</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="admin-booking-car-details__separator"></div>
                <div className="admin-booking-car-details__content-date">
                    <div className="admin-booking-car-details__content-date-item">
                        <div className="admin-booking-car-details__content-date-icon">
                            <SVGIcon src={Icons.Calendar} width={20} height={20} />
                        </div>
                        <div className="admin-booking-car-details__content-date-value">
                            <p>Pickup</p>
                            <div className="admin-booking-car-details__content-date-value-wrapper">
                                <div className="admin-booking-car-details__content-date-value-detail">
                                    <p className="admin-booking-car-details__content-date-value-detail--date">Sept 28, 2022</p>
                                    <p className="admin-booking-car-details__content-date-value-detail--time">(06:00)</p>
                                </div>
                                <p className="admin-booking-car-details__content-date-value-detail--location">King Abdulaziz International Airport - Jeddah</p>
                            </div>
                        </div>
                    </div>
                    <div className="admin-booking-car-details__content-date-item">
                        <div className="admin-booking-car-details__content-date-icon">
                            <SVGIcon src={Icons.Calendar} width={20} height={20} />
                        </div>
                        <div className="admin-booking-car-details__content-date-value">
                            <p>Dropoff</p>
                            <div className="admin-booking-car-details__content-date-value-detail">
                                <p className="admin-booking-car-details__content-date-value-detail--date">Sept 29, 2022</p>
                                <p className="admin-booking-car-details__content-date-value-detail--time">(10:00)</p>
                            </div>
                            <p className="admin-booking-car-details__content-date-value-detail--location">King Abdulaziz International Airport - Jeddah</p>
                        </div>
                    </div>
                </div>
                <div className="admin-booking-car-details__separator"></div>
                <div className="admin-booking-car-details__content-location">
                    <p className="admin-booking-car-details__content-top-desc-item">Location</p>
                    <div className="admin-booking-car-details__content-location-wrap">
                        <div className="admin-booking-car-details__content-location-item">
                            <p className="admin-booking-car-details__content-date-value-detail--date">King Abdulaziz International Airport - Jeddah</p>
                            <div className="admin-booking-car-details__content-location-desc">
                                <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
                                <p>318, Federal circle, JFK Airport, USA 11432</p>
                            </div>
                        </div>
                        <a className="admin-booking-car-details__content-location-action-btn btn btn-sm btn-outline-success">
                            <SVGIcon src={Icons.MapPin} width={18} height={18} />
                            Show Map
                        </a>
                    </div>
                </div>
                <div className="admin-booking-car-details__content-information">
                    <p className="admin-booking-car-details__content-information-value">Additional Information</p>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
            </div>
            <div className="admin-booking-car-details__content-bottom">
                <h5>Detail Payment</h5>
                <div className="admin-booking-car-details__separator"></div>
                <div className="admin-booking-car-details__content-bottom-total">
                    <p className="admin-booking-car-details__content-bottom-total-desc">Total Payment</p>
                    <h5>$ 120.000</h5>
                </div>
                <a className="admin-booking-car-details__content-bottom-link">Show More</a>
            </div>
        </div>
    )
}

const BookingHotelDetailsSummary = ({ isComplete, isSuspended, isCanceled }: { isComplete: boolean, isSuspended: boolean, isCanceled: boolean }) => {

    return (
        <div className="admin-booking-car-details__summary">
            {(!isComplete && !isSuspended && !isCanceled) && (
                <div className="admin-booking-car-details__summary-action">
                    <a href="#popUpComplete" className="admin-booking-car-details__summary-action btn btn-md btn-success">
                        <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
                        Complete
                    </a>
                    <a href="#popUpSuspend" className="admin-booking-car-details__summary-action btn btn-md btn-warning">
                        <SVGIcon src={Icons.Disabled} width={20} height={20} />
                        Pending
                    </a>
                    <a href="#popUpCancel" className="admin-booking-car-details__summary-action btn btn-md btn-danger">
                        <SVGIcon src={Icons.Cancel} width={20} height={20} />
                        Cancel
                    </a>
                </div>
            )
            }
            <div className="admin-booking-car-details__summary-box">
                <div className="admin-booking-car-details__summary-row">
                    <h5>Customer</h5>
                    <a className="admin-booking-car-details__summary-row-link">See details</a>
                </div>
                <div className="admin-booking-car-details__summary-content">
                    <div className="admin-booking-car-details__summary-content-rounded"></div>
                    <div className="admin-booking-car-details__summary-content-wrapper">
                        <p className="admin-booking-car-details__summary-content-desc admin-booking-car-details__summary-content-desc--value">John Doe</p>
                        <p className="admin-booking-car-details__summary-content-desc">Johndoe@gmail.com</p>
                        <p className="admin-booking-car-details__summary-content-desc">+1 888 888 888</p>

                    </div>
                </div>
            </div>
            <div className="admin-booking-car-details__summary-box">
                <div className="admin-booking-car-details__summary-row">
                    <h5>Business Car</h5>
                    <a className="admin-booking-car-details__summary-row-link">See details</a>
                </div>
                <div className="admin-booking-car-details__summary-content">
                    <div className="admin-booking-car-details__summary-content-rounded"></div>
                    <div className="admin-booking-car-details__summary-content-wrapper">
                        <p className="admin-booking-car-details__summary-content-desc admin-booking-car-details__summary-content-desc--value">Green Motion Rental</p>
                        <p className="admin-booking-car-details__summary-content-desc">Johndoe@gmail.com</p>
                        <p className="admin-booking-car-details__summary-content-desc">+1 888 888 888</p>
                    </div>
                </div>
                
            </div>
        </div>
    )
}

const PopupComplete = ({ handleComplete }: { handleComplete: () => void }) => {
    return (
        <div className="admin-booking-car__popup" id='popUpComplete'>
            <div className="admin-booking-car__popup-form">
                <div className="admin-booking-car__popup-form-content">
                    <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
                    <div className="admin-booking-car__popup-contents">
                        <h3 className="admin-booking-car__content-title-heading admin-booking-car__content-title-heading--popup">Complete this Booking ?</h3>
                        <p className="admin-booking-car__content-caption--popup">You want to mark this booking that the customer has checked-in</p>
                    </div>
                </div>
                <div className="admin-booking-car__popup-footer">
                    <a href="#" type='button' className='button goform-button goform-button--outline-grey goform-button--large-text admin-booking-car__button-list-item'>Cancel</a>
                    <a href="#" type='button' onClick={handleComplete} className='btn btn-md btn-success'>Yes, Complete</a>
                </div>
            </div>
        </div>
    )
}


const PopupSuspend = ({ handleSuspended }: { handleSuspended: () => void }) => {
    return (
        <div className="admin-booking-car__popup" id='popUpSuspend'>
            <div className="admin-booking-car__popup-form">
                <div className="admin-booking-car__popup-form-content">
                    <BlurPlaceholderImage className='' alt='image' src={iconSuspended} width={72} height={72} />
                    <div className="admin-booking-car__popup-contents">
                        <h3 className="admin-booking-car__content-title-heading admin-booking-car__content-title-heading--popup">Suspend this Booking ?</h3>
                        <p className="admin-booking-car__content-caption--popup">Please give a reason before to continue suspend this booking</p>
                    </div>
                    <textarea name="#" id="#" cols={10} rows={4} placeholder="Give me a reason"></textarea>
                </div>
                <div className="admin-booking-car__popup-footer">
                    <a href="#" type='button' className='button goform-button goform-button--outline-grey goform-button--large-text admin-booking-car__button-list-item'>Cancel</a>
                    <a href="#" type='button' onClick={handleSuspended} className='btn btn-md btn-success' >Yes, Complete</a>
                </div>
            </div>
        </div>
    )
}

const PopupNote = () => {
    return (
        <div className="admin-booking-car__popup" id='popUpNote'>
            <div className="admin-booking-car__popup-form admin-booking-car__popup-form-note">
                <div className="admin-booking-car__popup-form-note-header">
                    <h5>Note</h5>
                    <textarea name="#" id="#" cols={10} rows={4}></textarea>
                </div>
                <div className="admin-booking-car__popup-footer">
                    <a href="#" className='btn btn-sm btn-success' >Cancel</a>
                </div>
            </div>
        </div>
    )
}

const PopupCancel = ({ handleCanceled }: { handleCanceled: () => void }) => {
    return (
        <div className="admin-booking-car__popup" id='popUpCancel'>
            <div className="admin-booking-car__popup-form">
                <div className="admin-booking-car__popup-form-content">
                    <BlurPlaceholderImage className='' alt='image' src={iconCancel} width={72} height={72} />
                    <div className="admin-booking-car__popup-contents">
                        <h3 className="admin-booking-car__content-title-heading admin-booking-car__content-title-heading--popup">Cancel this Booking ?</h3>
                        <p className="admin-booking-car__content-caption--popup">Booking that have been cancelled cannot be returned again</p>
                    </div>
                </div>
                <div className="admin-booking-car__popup-footer">
                    <a href="#" type='button' className='button goform-button goform-button--outline-grey goform-button--large-text admin-booking-car__button-list-item'>Cancel</a>
                    <a href="#" onClick={handleCanceled} type='button' className='btn btn-md btn-success'>Yes, Complete</a>
                </div>
            </div>
        </div>
    )
}

const BannerComplete = () => {
    return (
        <div className="admin-booking-car__content-banner admin-booking-car__content-banner--complete">
            <div className="admin-booking-car__content-banner-icon admin-booking-car__content-banner-icon--complete">
                <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
            </div>
            <p className="admin-booking-car__content-banner-desc">The booking has been completed</p>
        </div>
    )
}

const BannerCanceled = () => {
    return (
        <div className="admin-booking-car__content-banner admin-booking-car__content-banner--canceled">
            <div className="admin-booking-car__content-banner-icon admin-booking-car__content-banner-icon--canceled">
                <SVGIcon src={Icons.CircleCancelWhite} width={24} height={24} />
            </div>
            <p className="admin-booking-car__content-banner-desc">The booking has been cancelled</p>
        </div>
    )
}


const BannerSuspended = () => {
    return (
        <div className="admin-booking-car__content-banner admin-booking-car__content-banner--suspended">
            <div className="admin-booking-car__content-banner-icon admin-booking-car__content-banner-icon--suspended">
                <SVGIcon src={Icons.Disabled} width={24} height={24} />
            </div>
            <div className="admin-booking-car__content-banner-wrapper">
                <p className="admin-booking-car__content-banner-desc">Booking has been suspended</p>
                <p className="admin-booking-car__content-banner-subdesc">You can reactivate it by pressing the “set active” button</p>
            </div>
            <a className="admin-booking-car__content-banner-action btn btn-md btn-outline-success">View Note</a>
            <a href="#popUpComplete" className="admin-booking-car__content-banner-action btn btn-md btn-success">
                <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
                Set Active
            </a>
        </div>
    )
}

