import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import iconCheck from 'assets/images/icon_check_soft.svg'

export default function ReservationDetails() {
  return (
    <Layout>
      <InnerLayout>
        <div className="admin_business">
          <div className="container">
            <div className="admin-business__top-header">
              <div className="admin-business__top-header-wrapper">
                <h4 className="admin-business__top-header-title">Reservation Details</h4>
              </div>
              <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success">
                Export
                <SVGIcon src={Icons.Download} width={18} height={18} />
              </button>
            </div>
            <div className='admin-reservation__content-container'>
              <div className="">
                <div className="admin-reservation__form row">
                  <div className="company-detail__content-form admin-reservation__content-form">
                    <div className="admin-reservation__guest">
                      <div className="admin-reservation__profile">
                        <p className="admin-reservation__title-content">Guest name</p>
                        <div className="admin-reservation__profile-content">
                          <div className="admin-reservation__profile-person">
                            <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                            <h4 className="admin-reservation__title-content--bold">Courtney Henry</h4>
                          </div>
                          <div className="admin-reservation__profile-region">
                            <SVGIcon src={Icons.countryFlagIndonesia} width={20} height={20} />
                            <p className="admin-reservation__caption-content--black">Indonesia</p>
                          </div>
                        </div>
                      </div>
                      <div className="admin-reservation__booking-number">
                        <p className="admin-reservation__title-content">Booking number :</p>
                        <p className="admin-reservation__booking-id">312312312321</p>
                      </div>
                    </div>
                    <div className="admin-reservation__date">
                      <div className="admin-reservation__date-check">
                        <div className="admin-reservation__date-icon">
                          <SVGIcon src={Icons.CalendarGray} width={20} height={20} className="" />
                        </div>
                        <div className="admin-reservation__date-wrapper">
                          <div className="admin-reservation__title-content">Check-in</div>
                          <div className="admin-reservation__date-content">
                            <p className="admin-reservation__title-semibold">Fri, Sept 28, 2022</p>
                            <p className="admin-reservation__caption-time">(06:00) - (21:00)</p>
                          </div>
                        </div>
                      </div>
                      <div className="admin-reservation__date-check">
                        <div className="admin-reservation__date-icon">
                          <SVGIcon src={Icons.CalendarGray} width={20} height={20} className="" />
                        </div>
                        <div className="admin-reservation__date-wrapper">
                          <div className="admin-reservation__title-content">Check-out</div>
                          <div className="admin-reservation__date-content">
                            <p className="admin-reservation__title-semibold">Sat, Sept 29, 2022</p>
                            <p className="admin-reservation__caption-time">(06:00) - (21:00)</p>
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
                            <p className="admin-reservation__title-semibold">1 day</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Room</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Calendar} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">1 Room</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Guest</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Users} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">2 guest</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Received</div>
                          <div className="admin-reservation__info-content">
                            <p className="admin-reservation__title-semibold">Fri, Sept 28, 2022</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Preffered language</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Globe} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">English (UK)</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Mail/Contact</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Mail} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">Courtneyhenry@gmail.com</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Channel</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Mail} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">Booking.com</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Commissionable amount</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Mail} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">$. 20.00</p>
                          </div>
                        </div>
                        <div className="admin-reservation__content-card">
                          <div className="admin-reservation__title-content">Commission</div>
                          <div className="admin-reservation__info-content">
                            <SVGIcon src={Icons.Mail} width={20} height={20} />
                            <p className="admin-reservation__title-semibold">$. 20.00</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="admin-reservation__info">
                      <div className="admin-reservation__info-title">
                        <p className="admin-reservation__title-semibold">Additional information</p>
                        <button type="button" className="admin-reservation__button-info">Edit note</button>
                      </div>
                      <div className="admin-reservation__info-content">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
                    </div>
                  </div>
                  <div className="company-detail__content-form admin-reservation__form-right">
                    <div className="admin-reservation__form-button">
                      <div className="admin-reservation__form-reservation">
                        <p className="admin-reservation__title-bold">Update this reservation</p>
                        <a href="#popup">
                          <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation"> Mark as Check-in </button>
                        </a>
                        <a href="#popupNoShow">
                          <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation">Mark as no-show</button>
                        </a>
                        <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation">Change reservation date & price</button>
                        <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation">Report guest misconduct</button>
                        <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation">Print this page</button>
                      </div>
                      <div className="admin-reservation__form-reservation">
                        <p className="admin-reservation__title-bold">Update this reservation</p>
                        <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation">Mark credit card as invalid</button>
                        <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success admin-reservation__button-reservation">View credit card details</button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="admin-reservation__form row">
                  <div className="company-detail__content-form admin-reservation__content-form">
                    <div className="admin-reservation__info-title admin-reservation__info-title--summary">
                      <h5 className="">Deluxe family room (Five bed room)</h5>
                      <h5 className="">$ 305.000</h5>
                    </div>
                    <div className="admin-reservation__button-center">
                      <button type="button" className="admin-reservation__button-info">Edit note</button>
                    </div>
                  </div>
                  <div className='goform-tips--mini goform-tips__properties admin-reservation__form-right'>
                    <div className='goform-tips__icon goform-tips__icon-property'>
                      <SVGIcon src={Icons.Info} width={24} height={24} />
                    </div>
                    <div className="goform-tips__text">
                      <p className='admin-reservation__caption-title'>Guest didn’t show up ?</p>
                    </div>
                    <button type="button" className="admin-reservation__button-info--green">Edit note</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PopupCheckIn />
        <PopupNoShow />
      </InnerLayout>
    </Layout>
  )
}

const PopupCheckIn = () => {
  return (
    <div className="company-detail__popup" id='popup'>
      <div className="company-detail__popup-form">
        <div className="company-detail__popup-form-content">
          <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
          <div className="company-detail__popup-contents">
            <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Mark as Check-In ?</h3>
            <p className="company-detail__content-caption--popup">You want to mark this booking that the customer has checked-in</p>
          </div>
        </div>
        <div className='company-detail__button-list-group row'>
          <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
            <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
          </a>
          <Link href={"/admin_business/reservation-checkin/"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
            <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Yes, Mark as Check-In</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

const PopupNoShow = () => {
  return (
    <div className="company-detail__popup" id='popupNoShow'>
      <div className="company-detail__popup-form company-detail__popup-form--lg">
        <div className="company-detail__popup-content company-detail__popup-content--border">
          <div className="company-detail__popup-header">
            <h4 className="company-detail__content-title-heading
            ">Mark No-Show</h4>
            <SVGIcon src={Icons.Cancel} width={20} height={20} className="" color="#616161" />
          </div>
          <div className="company-detail__popup-content-form">
            <p className="company-detail__caption-popup">Deluxe family room (five bedroom)</p>
            <p className="company-detail__caption-popup--semibold">Do you want to waive the no-show fee for this reservation</p>
            <div className="company-detail__popup-radio">
              <div className="form-check">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="yes" />
                <label className="form-check-label" htmlFor="acRadio2">Yes</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="no" />
                <label className="form-check-label" htmlFor="acRadio2">No</label>
              </div>
            </div>
          </div>
        </div>
        <div className='company-detail__button-list-group company-detail__button-list-group--no-show row'>
          <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
            <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
          </a>
          <Link href={"/admin_business/reservation-checkin/"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
            <button type='button' className='button goform-button goform-button--fill-red goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Yes, Mark as no-show</button>
          </Link>
        </div>
      </div>
    </div>
  )
}