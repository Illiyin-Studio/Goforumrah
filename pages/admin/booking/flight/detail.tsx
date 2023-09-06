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
import airlineEmirates from '@/assets/images/airline_partner_emirates.png'

export default function BookingHotelDetails() {

    const [isComplete, setIsComplete] = useState<boolean>(false);
    const [isSuspended, setIsSuspended] = useState<boolean>(false);
    const [isCanceled, setIsCanceled] = useState<boolean>(false);

    return (
        <Layout>
            <AdminLayout pageTitle="Booking Details" enableBack={true}>
                <div className="container admin-booking-flight-details__container">
                    {isComplete && <BannerComplete />}
                    {isSuspended && <BannerSuspended />}
                    {isCanceled && <BannerCanceled />}
                    <div className="admin-booking-flight-details">
                        <FlightBookingDetails />
                        <BookingFlightDetailsSummary isComplete={isComplete} isSuspended={isSuspended} isCanceled={isCanceled} />
                    </div>
                </div>
            </AdminLayout>
            <PopupComplete handleComplete={() => {setIsComplete(true); setIsSuspended(false); setIsCanceled(false);}} />
            <PopupSuspend handleSuspended={() => {setIsSuspended(true); setIsComplete(false); setIsCanceled(false);}} />
            <PopupCancel handleCanceled={() => {setIsCanceled(true); setIsSuspended(false); setIsComplete(false);}} />
            <PopupNote />
        </Layout>


    )
}

const FlightBookingDetails = () => {
    const [isShow, setIsShow] = useState<boolean>(false);

    return (
        <div className="admin-booking-flight-details__content-wrapper">
            <div className="admin-booking-flight-details__content">
                <div className="content-top-header">
                    <div className="content-top-header__flight-brand">
                        <BlurPlaceholderImage src={airlineEmirates} width={68} height={48} alt="Qatar Airways" />
                    </div>
                    <div className="flight-card__routes">
                        <div className="flight-card__route-times">
                            <h4 className="flight-card__route-time">16.30</h4>
                            <div className="flight-card__route-code">CGK</div>
                        </div>
                        <div className="flight-card__route-details">
                            <div className="flight-card__route-details-inner">
                                <div className="flight-card__route-details-duration">2 Days 12 Hours</div>
                                <SVGIcon src={Icons.AirplaneLineLong} width={''} height={''} className="flight-card__route-details-line" />
                                <div className="flight-card__route-details-transit">2 Transit</div>
                            </div>
                            <SVGIcon src={Icons.Airplane} width={16} height={16} className="flight-card__route-details-line" />
                        </div>
                        <div>
                            <div className="flight-card__route-times">
                                <h4 className="flight-card__route-time">17:30</h4>
                                <div className="flight-card__route-code">CGK</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="content-header">
                    <div className="content-header-details">
                        <div className="content-header-details__item content-header-details__item--solid-line">
                            <div className="content-header-details__item-left">
                                <div className="content-header-details__time">17:10</div>
                                <div className="content-header-details__date">5 Oct</div>
                            </div>
                            <div className="content-header-details__item-right">
                                <div>
                                    <div>
                                        <div className="content-header-details__airport-name">Soekarno Hatta (CGK)</div>
                                        <div className="content-header-details__airport-description">Terminal 3 International</div>
                                    </div>
                                    <div className="content-header-details__facilities">
                                        <div className="content-header-details__facility">
                                            <SVGIcon src={Icons.Suitcase} width={20} height={20} className="content-header-details__facility-icon" />
                                            <div>Baggage: 35 kg, without cabin</div>
                                        </div>
                                        <div className="content-header-details__facility">
                                            <SVGIcon src={Icons.ForkKnife} width={20} height={20} className="content-header-details__facility-icon" />
                                            <div>Meals</div>
                                        </div>
                                        <div className="content-header-details__facility">
                                            <SVGIcon src={Icons.WifiHigh} width={20} height={20} className="content-header-details__facility-icon" />
                                            <div>Free Wifi</div>
                                        </div>
                                        <div className="content-header-details__facility content-header-details__facility--large">3+</div>
                                    </div>
                                </div>
                                <div className="content-header-details__flight">
                                    <div className="content-header-details__flight-brand">
                                        <BlurPlaceholderImage src={airlineEmirates} alt="Qatar Airways" />
                                    </div>
                                    <div>
                                        <div className="content-header-details__flight-code">GA-980</div>
                                        <div className="content-header-details__flight-class">Economy</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="content-header-details__item">
                            <div className="content-header-details__item-left">
                                <div className="content-header-details__time">22:55</div>
                                <div className="content-header-details__date">5 Oct</div>
                            </div>
                            <div className="content-header-details__item-right">
                                <div>
                                    <div>
                                        <div className="content-header-details__airport-name">Abu Dhabi International Apt (AUH)</div>
                                        <div className="content-header-details__airport-description">Terminal 1 </div>
                                    </div>
                                    {(isShow) && (
                                        <div className="content-header-details__facilities-wrap">
                                            <div className="content-header-details__facilities">
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                                                    <div>Baggage: 35 kg, without cabin</div>
                                                </div>
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.ForkKnife} width={20} height={20} />
                                                    <div>Meals</div>
                                                </div>
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                                                    <div>Free Wifi</div>
                                                </div>
                                                <div className="content-header-details__facility content-header-details__facility--large">3+</div>
                                            </div>
                                            <div className="content-header-details__optional-description">
                                                <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                                                <div>Layover 6h 25m</div>
                                            </div>
                                        </div>
                                    )
                                    }
                                </div>
                                <div className="content-header-details__flight">
                                    <div className="content-header-details__flight-brand">
                                        <BlurPlaceholderImage src={airlineEmirates} alt="Qatar Airways" width={34} height={24} />
                                    </div>
                                    <div>
                                        <div className="content-header-details__flight-code">EY-475</div>
                                        <div className="content-header-details__flight-class">Economy</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {(isShow) && (
                            <div className="tes">
                                <div className="content-header-details__item content-header-details__item--solid-line">
                                    <div className="content-header-details__item-left">
                                        <div className="content-header-details__time">01:30</div>
                                        <div className="content-header-details__date">6 Oct</div>
                                    </div>
                                    <div className="content-header-details__item-right">
                                        <div>
                                            <div>
                                                <div className="content-header-details__airport-name">Abu Dhabi International Apt (AUH)</div>
                                                <div className="content-header-details__airport-description">Terminal 3 </div>
                                            </div>
                                            <div className="content-header-details__facilities">
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                                                    <div>Baggage: 35 kg, without cabin</div>
                                                </div>
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.ForkKnife} width={20} height={20} />
                                                    <div>Meals</div>
                                                </div>
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                                                    <div>Free Wifi</div>
                                                </div>
                                                <div className="content-header-details__facility content-header-details__facility--large">3+</div>
                                            </div>
                                        </div>
                                        <div className="content-header-details__flight">
                                            <div className="content-header-details__flight-brand">
                                                <BlurPlaceholderImage src={airlineEmirates} alt="Qatar Airways" width={34} height={24} />
                                            </div>
                                            <div>
                                                <div className="content-header-details__flight-code">EY-475</div>
                                                <div className="content-header-details__flight-class">Economy</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="content-header-details__item">
                                    <div className="content-header-details__item-left">
                                        <div className="content-header-details__time">01:30</div>
                                        <div className="content-header-details__date">6 Oct</div>
                                    </div>
                                    <div className="content-header-details__item-right">
                                        <div>
                                            <div>
                                                <div className="content-header-details__airport-name">Jeddah (JED)</div>
                                                <div className="content-header-details__airport-description">Terminal 1 </div>
                                            </div>
                                            <div className="content-header-details__facilities">
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                                                    <div>Baggage: 35 kg, without cabin</div>
                                                </div>
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.ForkKnife} width={20} height={20} />
                                                    <div>Meals</div>
                                                </div>
                                                <div className="content-header-details__facility">
                                                    <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                                                    <div>Free Wifi</div>
                                                </div>
                                                <div className="content-header-details__facility content-header-details__facility--large">3+</div>
                                            </div>
                                        </div>
                                        <div className="content-header-details__flight">
                                            <div className="content-header-details__flight-brand">
                                                <BlurPlaceholderImage src={airlineEmirates} alt="Qatar Airways" width={34} height={24} />
                                            </div>
                                            <div>
                                                <div className="content-header-details__flight-code">EY-475</div>
                                                <div className="content-header-details__flight-class">Economy</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )
                        }
                    </div>
                    {(!isShow) &&
                        <a onClick={() => setIsShow(true)} className="content-header-details__flight-link">Show</a>
                    }
                    {(isShow) &&
                        <a onClick={() => setIsShow(false)} className="content-header-details__flight-link">Hide</a>
                    }
                </div>
                <div className="admin-booking-flight-details__separator"></div>
                <div className="admin-booking-flight-details__content-location">
                    <p className="admin-booking-flight-details__content-top-desc-item">Location</p>
                    <div className="admin-booking-flight-details__content-location-wrap">
                        <div className="admin-booking-flight-details__content-location-item">
                            <p className="admin-booking-flight-details__content-date-value-detail--date">King Abdulaziz International Airport - Jeddah</p>
                            <div className="admin-booking-flight-details__content-location-desc">
                                <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
                                <p>318, Federal circle, JFK Airport, USA 11432</p>
                            </div>
                        </div>
                        <button className="admin-booking-flight-details__content-location-btn btn btn-sm btn-success">Open in Google Map</button>
                    </div>
                </div>
                <div className="admin-booking-flight-details__content-information">
                    <p className="admin-booking-flight-details__content-information-value">Additional Information</p>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
            </div>
            <div className="admin-booking-flight-details__content-bottom">
                <div className="admin-booking-flight-details__routes-wrapper">
                    <div className="admin-booking-flight-details__routes">
                        <div className="admin-booking-flight-details__route-times">
                            <h4 className="admin-booking-flight-details__route-time">Jakarta</h4>
                        </div>
                        <div className="admin-booking-flight-details__route-details">
                            <div className="admin-booking-flight-details__route-details-inner">
                                <SVGIcon src={Icons.AirplaneLineMedium} width={''} height={8.1} className="admin-booking-flight-details__route-details-line" />
                            </div>
                            <SVGIcon src={Icons.Airplane} width={16} height={16} className="admin-booking-flight-details__route-details-line" />
                        </div>
                        <div>
                            <div className="admin-booking-flight-details__route-times">
                                <h4 className="admin-booking-flight-details__route-time">Jeddah</h4>
                            </div>
                        </div>
                    </div>

                    <p className="admin-booking-flight-details__routes-order">Order ID : 123456789</p>
                </div>
                <div className="admin-booking-flight-details__separator"></div>
                <div className="admin-booking-flight-details__content-bottom-total">
                    <p className="admin-booking-flight-details__content-bottom-total-desc">Total Payment</p>
                    <h5>$ 120.000</h5>
                </div>
                <a className="admin-booking-flight-details__content-bottom-link">Show More</a>
            </div>
        </div>
    )
}

const BookingFlightDetailsSummary = ({ isComplete, isSuspended, isCanceled }: { isComplete: boolean, isSuspended: boolean, isCanceled: boolean }) => {

    return (
        <div className="admin-booking-flight-details__summary">
            {(!isComplete && !isSuspended && !isCanceled) && (
                <div className="admin-booking-flight-details__summary-action">
                    <button type="button"className="admin-booking-hotel-details__summary-action btn btn-md btn-success" data-bs-toggle="modal" data-bs-target="#popUpComplete">
                        <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
                        Complete
                    </button>               
                    <button type="button" className="admin-booking-hotel-details__summary-action btn btn-md btn-warning" data-bs-toggle="modal" data-bs-target="#popUpSuspend">
                        <SVGIcon src={Icons.Disabled} width={20} height={20} />
                        Pending
                    </button>
                    <button type="button" className="admin-booking-hotel-details__summary-action btn btn-md btn-danger" data-bs-toggle="modal" data-bs-target="#popUpCancel">
                        <SVGIcon src={Icons.Cancel} width={20} height={20} />
                        Cancel
                    </button>
                </div>
            )
            }
            <div className="admin-booking-flight-details__summary-box">
                <div className="admin-booking-flight-details__summary-row">
                    <h5>Customer</h5>
                    <a className="admin-booking-flight-details__summary-row-link">See details</a>
                </div>
                <div className="admin-booking-flight-details__summary-content">
                    <div className="admin-booking-flight-details__summary-content-rounded"></div>
                    <div className="admin-booking-flight-details__summary-content-wrapper">
                        <p className="admin-booking-flight-details__summary-content-desc admin-booking-flight-details__summary-content-desc--value">John Doe</p>
                        <p className="admin-booking-flight-details__summary-content-desc">Johndoe@gmail.com</p>
                        <p className="admin-booking-flight-details__summary-content-desc">+1 888 888 888</p>

                    </div>
                </div>
            </div>
            <div className="admin-booking-flight-details__summary-box">
                <div className="admin-booking-flight-details__summary-row">
                    <h5>Airline</h5>
                </div>
                <div className="admin-booking-flight-details__summary-content">
                    <div className="admin-booking-flight-details__summary-content-rounded"></div>
                    <div className="admin-booking-flight-details__summary-content-wrapper">
                        <p className="admin-booking-flight-details__summary-content-desc admin-booking-flight-details__summary-content-desc--value">Emirates Airline</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

const PopupComplete = ({ handleComplete }: { handleComplete: () => void }) => {
    return (
        <>            
            <div  className="modal fade" id="popUpComplete" tabIndex={-1} aria-labelledby="popUpCompleteLabel" aria-hidden="true">
                <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                    <div className="modal-content admin-customer__add-modal-content">
                        <div className="admin-booking-hotel__popup-form">
                            <div className="admin-booking-hotel__popup-form-content">
                                <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
                                <div className="admin-booking-hotel__popup-contents">
                                    <h3 className="admin-booking-hotel__content-title-heading admin-booking-hotel__content-title-heading--popup">Complete this Booking ?</h3>
                                    <p className="admin-booking-hotel__content-caption--popup">You want to mark this booking that the customer has checked-in</p>
                                </div>
                            </div>
                            <div className="admin-booking-hotel__popup-footer">
                                <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text admin-booking-hotel__button-list-item' data-bs-dismiss="modal">Cancel</button>
                                <button type='button' onClick={handleComplete} className='btn btn-md btn-success' data-bs-dismiss="modal">Yes, Complete</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

const PopupSuspend = ({ handleSuspended }: { handleSuspended: () => void }) => {
    return (
        <div className="modal fade" id="popUpSuspend" tabIndex={-1} aria-labelledby="popUpSuspendLabel" aria-hidden="true">
            <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                <div className="modal-content admin-customer__add-modal-content">
                    <div className="admin-booking-hotel__popup-form">
                        <div className="admin-booking-hotel__popup-form-content">
                            <BlurPlaceholderImage className='' alt='image' src={iconSuspended} width={72} height={72} />
                            <div className="admin-booking-hotel__popup-contents">
                                <h3 className="admin-booking-hotel__content-title-heading admin-booking-hotel__content-title-heading--popup">Suspend this Booking ?</h3>
                                <p className="admin-booking-hotel__content-caption--popup">Please give a reason before to continue suspend this booking</p>
                            </div>
                            <textarea name="#" id="#" cols={10} rows={4} placeholder="Give me a reason"></textarea>
                        </div>
                        <div className="admin-booking-hotel__popup-footer">
                            <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text admin-booking-hotel__button-list-item' data-bs-dismiss="modal">Cancel</button>
                            <button type='button' onClick={handleSuspended} className='btn btn-md btn-success' data-bs-dismiss="modal">Yes, Suspend</button>
                        </div>
                    </div>                
                </div>
            </div>
        </div>
    )
}

const PopupNote = () => {
    return (        
        <div  className="modal fade" id="popUpNote" tabIndex={-1} aria-labelledby="popUpNoteLabel" aria-hidden="true">
            <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                <div className="modal-content admin-customer__add-modal-content admin-booking-hotel__popup-form-note__wrapper">
                    <div className="admin-booking-hotel__popup-form admin-booking-hotel__popup-form-note">
                        <div className="admin-booking-hotel__popup-form-note-header">
                            <h5>Note</h5>
                            <textarea name="#" id="#" cols={10} rows={4}>This order is having a little problem, just waiting for approval from superiors</textarea>
                        </div>
                        <div className="admin-booking-hotel__popup-footer">
                            <button className='btn btn-sm btn-success' data-bs-dismiss="modal">Cancel</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const PopupCancel = ({ handleCanceled }: { handleCanceled: () => void }) => {
    return (        
        <div className="modal fade" id="popUpCancel" tabIndex={-1} aria-labelledby="popUpCancelLabel" aria-hidden="true">
            <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                <div className="modal-content admin-customer__add-modal-content">
                    <div className="admin-booking-hotel__popup-form">
                        <div className="admin-booking-hotel__popup-form-content">
                            <BlurPlaceholderImage className='' alt='image' src={iconCancel} width={72} height={72} />
                            <div className="admin-booking-hotel__popup-contents">
                                <h3 className="admin-booking-hotel__content-title-heading admin-booking-hotel__content-title-heading--popup">Cancel this Booking ?</h3>
                                <p className="admin-booking-hotel__content-caption--popup">Booking that have been cancelled cannot be returned again</p>
                            </div>
                        </div>
                        <div className="admin-booking-hotel__popup-footer">
                            <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text admin-booking-hotel__button-list-item' data-bs-dismiss="modal">Cancel</button>
                            <button onClick={handleCanceled} type='button' className='btn btn-md btn-success' data-bs-dismiss="modal">Yes, Cancel</button>
                        </div>
                    </div>                
                </div>
            </div>
        </div>
    )
}

const BannerComplete = () => {
    return (
        <div className="admin-booking-flight__content-banner admin-booking-flight__content-banner--complete">
            <div className="admin-booking-flight__content-banner-icon admin-booking-flight__content-banner-icon--complete">
                <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
            </div>
            <p className="admin-booking-flight__content-banner-desc">The booking has been completed</p>
        </div>
    )
}

const BannerCanceled = () => {
    return (
        <div className="admin-booking-flight__content-banner admin-booking-flight__content-banner--canceled">
            <div className="admin-booking-flight__content-banner-icon admin-booking-flight__content-banner-icon--canceled">
                <SVGIcon src={Icons.CircleCancelWhite} width={24} height={24} />
            </div>
            <p className="admin-booking-flight__content-banner-desc">The booking has been cancelled</p>
        </div>
    )
}


const BannerSuspended = () => {
    return (
        <div className="admin-booking-flight__content-banner admin-booking-flight__content-banner--suspended">
            <div className="admin-booking-flight__content-banner-icon admin-booking-flight__content-banner-icon--suspended">
                <SVGIcon src={Icons.Disabled} width={24} height={24} />
            </div>
            <div className="admin-booking-flight__content-banner-wrapper">
                <p className="admin-booking-flight__content-banner-desc">Booking has been suspended</p>
                <p className="admin-booking-flight__content-banner-subdesc">You can reactivate it by pressing the “set active” button</p>
            </div>
            <button type="button" data-bs-toggle="modal" data-bs-target="#popUpNote" className="admin-booking-hotel__content-banner-action btn btn-md btn-outline-success">View Note</button>
            <button type="button" data-bs-toggle="modal" data-bs-target="#popUpComplete" className="admin-booking-hotel__content-banner-action btn btn-md btn-success">
                <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
                Set Active
            </button>
        </div>
    )
}

