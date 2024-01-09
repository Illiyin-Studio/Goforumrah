import React from "react";
import Link from "next/link";
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Layout from "@/components/layout";
import Navbar from "@/components/layout/navbar";
import InnerLayout from "@/components/business/hotel/layout"
import { Icons, Images } from "@/types/enums"
import SVGIcon from "@/components/elements/icons"

export default function CarReservationDetails() {
    return (
        <Layout>
            <div className="sticky-top">
                {/* <Navbar lightMode={true} showNotification={true} loggedIn={true} /> */}
                <HeaderReservation />
            </div>

            <div className="car-dashboard">
                <div className="car-dashboard__content-container">
                    <div className="container">
                        <div className="admin-latest-business__top-header">
                            <div className="admin-latest-business__top-header-wrapper">
                                <h4 className="admin-latest-business__top-header-title">Reservation Detail</h4>
                            </div>
                            <button type="button" className="btn btn-md btn-outline-success"> Export <SVGIcon src={Icons.Download} width={18} height={18} /> </button>
                        </div>
                        <div className='admin-reservation__content-container'>
                            <div className="admin-reservation__form row">
                                <div className="company-detail__content-form admin-reservation__content-form">
                                    <div className="admin-reservation__guest">
                                        <div className="admin-reservation__profile">
                                            <p className="admin-reservation__title-content">Customer Name</p>
                                            <div className="admin-reservation__profile-content">
                                                <div className="admin-reservation__profile-person">
                                                    <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                                                    <h4 className="admin-reservation__title-content--bold">Abdul Somad</h4>
                                                </div>
                                                <div className="admin-reservation__profile-region">
                                                    <SVGIcon src={Icons.countryFlagIndonesia} width={20} height={20} />
                                                    <p className="admin-reservation__caption-content--black">Indonesia</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-reservation__booking-number">
                                            <p className="admin-reservation__title-content">Booking number :</p>
                                            <p className="admin-reservation__booking-id">#123213</p>
                                        </div>
                                    </div>
                                    <div className="cancelation__car-summary mb-5">
                                        <BlurPlaceholderImage className="cancelation__car-summary-image" src={Images.Placeholder} alt="Hotel Preview" width={120} height={100} />
                                        <div className="cancelation__car-summary-text">
                                            <p className="cancelation__car-summary-name">
                                                BMW F34
                                            </p>
                                            <div className="cancelation__car-summary-brand">
                                                <img className="cancelation__car-summary-brand--image" src={Images.Placeholder} alt="Hotel Preview" width={24} height={24} />
                                                <p>PT hello rental 2</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="admin-reservation__date">
                                        <div className="admin-reservation__date-check">
                                            <div className="admin-reservation__date-icon">
                                                <SVGIcon src={Icons.CalendarGray} width={20} height={20} className="" />
                                            </div>
                                            <div className="admin-reservation__date-wrapper">
                                                <div className="admin-reservation__title-content">Pickup Time</div>
                                                <div className="admin-reservation__date-content">
                                                    <p className="admin-reservation__title-semibold">Fri,</p>
                                                    <p className="admin-reservation__caption-time">
                                                        Dec 20, 2023
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-reservation__date-check">
                                            <div className="admin-reservation__date-icon">
                                                <SVGIcon src={Icons.CalendarGray} width={20} height={20} className="" />
                                            </div>
                                            <div className="admin-reservation__date-wrapper">
                                                <div className="admin-reservation__title-content">Drop-Off Time</div>
                                                <div className="admin-reservation__date-content">
                                                    <p className="admin-reservation__title-semibold">Sat,</p>
                                                    <p className="admin-reservation__caption-time">
                                                        Dec 21, 2023
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="admin-reservation__content-wrapper">
                                        <div className="admin-reservation__content row">
                                            <div className="admin-reservation__content-card">
                                                <div className="admin-reservation__title-content">Duration</div>
                                                <div className="admin-reservation__info-content">
                                                    <SVGIcon src={Icons.Sun} width={20} height={20} />
                                                    <p className="admin-reservation__title-semibold">1 Day</p>
                                                </div>
                                            </div>
                                            <div className="admin-reservation__content-card">
                                                <div className="admin-reservation__title-content">Car Specs</div>
                                                <div className="admin-reservation__info-content">
                                                    <SVGIcon src={Icons.Car} width={20} height={20} />
                                                    <p className="admin-reservation__title-semibold">4 door, 4 Seats</p>
                                                </div>
                                            </div>
                                            <div className="admin-reservation__content-card">
                                                <div className="admin-reservation__title-content">Mail/Contact</div>
                                                <div className="admin-reservation__info-content">
                                                    <SVGIcon src={Icons.Mail} width={20} height={20} />
                                                    <p className="admin-reservation__title-semibold">solikin@mail.co</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cancelation__car-facility mb-5">
                                        <p className="cancelation__car-facility fw-semibold">Fasilities</p>
                                        <div className="cancelation__car-facility-list">
                                            <div className="cancelation__car-facility-item">
                                                <SVGIcon src={Icons.Automatic} width={20} height={20} />
                                                <p>Automatic</p>
                                            </div>
                                            <div className="cancelation__car-facility-item">
                                                <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                                                <p>4 Small Bags</p>
                                            </div>
                                            <div className="cancelation__car-facility-item">
                                                <SVGIcon src={Icons.GasPump} width={20} height={20} />
                                                <p>Hydrogen</p>
                                            </div>
                                            <div className="cancelation__car-facility-item">
                                                <SVGIcon src={Icons.AirConditioner} width={20} height={20} />
                                                <p>Air Conditioning</p>
                                            </div>

                                        </div>
                                    </div>
                                    <div className="admin-reservation__info">
                                        <div className="admin-reservation__info-title">
                                            <p className="admin-reservation__title-semibold">Additional information</p>
                                        </div>
                                        <div className="admin-reservation__info-content">
                                            <span>There are no special requests from customer</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="company-detail__content-form admin-reservation__form-right">
                                    <div className="admin-reservation__form-button">
                                        <div className={`admin-reservation__form-reservation`}>
                                            <p className="admin-reservation__title-bold">Update this reservation</p>
                                            <button type="button" className={` btn btn-md btn-outline-success admin-reservation__button-reservation`} data-bs-toggle="modal" data-bs-target="#CheckInModal"> Mark as Check-in </button>
                                            <button type="button" className={` btn btn-md btn-outline-success admin-reservation__button-reservation`}> Mark as Check-out </button>

                                            {/* <button type="button" className={` btn btn-md btn-outline-success admin-reservation__button-reservation ${statusReservation === 'Check-In' || statusReservation === 'Check-Out' ? 'd-none' : null} ${statusReservation === 'No-Show' ? 'admin-reservation__button-reservation--disabled' : null}`} disabled={statusReservation === 'No-Show'}>Change reservation date & price</button>
                      <button type="button" className={` btn btn-md btn-outline-success admin-reservation__button-reservation ${statusReservation === 'Check-In' || statusReservation === 'Check-Out' ? 'd-none' : null} ${statusReservation === 'No-Show' ? 'admin-reservation__button-reservation--disabled' : null}`} disabled={statusReservation === 'No-Show'}>Report guest misconduct</button> */}
                                            <button type="button" className=" btn btn-md btn-outline-success admin-reservation__button-reservation">Print this page</button>
                                        </div>
                                        {/* {statusReservation === 'Check-In' ? null : <div className="separator"></div>} */}
                                        <div className={`admin-reservation__form-reservation`}>
                                            <p className="admin-reservation__title-bold">Payment</p>
                                            <button type="button" className={`btn btn-md btn-outline-success admin-reservation__button-reservation`}>Mark credit card as invalid</button>
                                            <button type="button" className={`btn btn-md btn-outline-success admin-reservation__button-reservation`}>View credit card details</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className=""></div>
                        </div>
                    </div>
                </div>
            </div>
            <PopupCheckIn />
        </Layout>
    )
}

const HeaderReservation = () => {
    return (
        <header>
            <div className="car-dashboard__header">
                <div className="container car-dashboard__content-header">
                    <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
                        <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
                        <h4 className='car-dashboard__content-title-heading'>All Reservation</h4>
                    </Link>
                </div>
            </div>
        </header>
    )
}

const PopupCheckIn = () => {
    // console.log("Pop Up Check In : ", idHotelBooking);

    // //Forms
    // const [formData, setFormData] = useState({
    //   id_hotel_booking: idHotelBooking ?? null,
    // });

    // const handleSubmit = async (event) => {
    //   event.preventDefault();

    //   try {
    //     const { status, data, ok, error } = await callAPI('/hotel-business-reservation/mark-as-checkin', 'POST', formData, true);

    //     if (ok) {
    //       // console.log("Success: Booking marked as checked-in");
    //       // Update the status
    //       onStatusUpdate('Check-In');
    //       // console.log("Current Status:", statusReservation); // Log the current status prop value
    //     } else {
    //       console.log("Error: Failed to mark booking as checked-in");
    //       // Handle the error condition if the API call was not successful
    //     }
    //   } catch (error) {
    //     console.log("API Error: ", error);
    //     // Handle API error
    //   }
    // };
    return (
        <div className="modal fade" id="CheckInModal" tabIndex={-1} aria-labelledby="CheckInModalLabel" aria-hidden="true">
            <div className="modal-dialog cancelation__modal admin-reservation__modal">
                <div className="modal-content admin-reservation__modal-content">
                    <div className="admin-reservation__modal-wrapper">
                        <div className="admin-reservation__notification-icon admin-reservation__notification-icon--success">
                            <SVGIcon src={Icons.CheckRoundedGreen} width={48} height={48} />
                        </div>
                        <div className="company-detail__popup-contents">
                            <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Mark as Check-In ?</h3>
                            <p className="company-detail__content-caption--popup">You want to mark this booking that the customer has checked-in</p>
                        </div>
                    </div>
                    <div className='company-detail__button-list-group row'>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                            <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                            <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Yes, Mark as Check-In</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


