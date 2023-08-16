import React, { useState } from 'react'
import { BlurPlaceholderImage } from '@/components/elements/images'
import categoryBack from '@/assets/images/arrow_left_green.svg'
import hotelImage from '@/assets/images/hotel_category.png'
import Link from 'next/link'
import alertInfo from '@/assets/images/alert_info.svg'
import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import payment1 from '@/assets/images/hotel_payment_image_1.svg'
import payment2 from '@/assets/images/hotel_payment_image_2.svg'
import payment3 from '@/assets/images/hotel_payment_image_3.svg'
import payment4 from '@/assets/images/hotel_payment_image_4.svg'
import payment5 from '@/assets/images/hotel_payment_image_5.svg'
import payment6 from '@/assets/images/hotel_payment_image_6.svg'
import payment7 from '@/assets/images/hotel_payment_image_7.svg'
import payment8 from '@/assets/images/hotel_payment_image_8.svg'
import { HotelCategory } from '@/types/types'
import { RFHInput, RFHSelect, RFHSelectAndInput, RFHTextarea } from '@/components/forms/fields'
import PhoneInput, { getCountries, getCountryCallingCode, parsePhoneNumber } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import { callAPI } from '@/lib/axiosHelper'

const Policies = () => {
  return (
    <div className='hotel-registration'>
      <div className='hotel-registration__step'>
        <div className='container hotel-registration__step-container'>
          <div className='row'>
            <div className='col'>
              <ul className="hotel-registration__step-list">
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/basicinfo/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>1</span> Basic info
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>2</span> Layout
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>3</span> Facilities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/amenities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>4</span> Amenities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/photos/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>5</span> Photos
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/policies/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>6</span> Policies
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item">
                  <span className='hotel-registration__step-number'>7</span> Payment
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className='container'>
        <div className='row'>
          <div className='col'>
            <div className='hotel-registration__content-container'>
              <div className='hotel-registration__content-title'>
                <h3 className='hotel-registration__content-title-heading'>Policies</h3>
                <p className='hotel-registration__content-title-caption'>
                  Specify some basic policies. Do you allow children or pets? How flexible are you with cancellations?
                </p>
              </div>

              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>

              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Cancellation</p>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">How many days in advance can guests cancel free of charge?</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>Day of arrival</option>
                      <option value={1}>6 Hours before check-In</option>
                      <option value={2}>1 Day before check-In</option>
                      <option value={3}>2 Day before check-In</option>
                      <option value={4}>3 Day before check-In</option>
                      <option value={5}>7 Day before check-In</option>
                      <option value={6}>14 Day before check-In</option>
                    </select>
                  </div>
                </div>

                <div className='hotel-registration__content-form hotel-registration__content-form--row'>
                  <div className='hotel-registration__content-form-col hotel-registration__poli-left-col'>
                    <p className='hotel-registration__poli-form-title'>Protect Against Accidental Bookings</p>
                    <p className='hotel-registration__content-form-caption'>
                      To save you time handling accidental bookings, we automatically waive cancellation fees for guests who cancel within
                      the first 24 hours of a booking being made. You can change this period of time later in your property management
                      platform.
                    </p>
                  </div>
                  <div className='hotel-registration__content-form-col'>
                    <div className='goform-switches hotel-registration__poli-switch'>
                      <input className='goform-switches__check' type="checkbox" id="checkone" />
                      <label htmlFor="checkone">
                        <span></span>
                        <span></span>
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      {/* <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked" defaultChecked /> */}
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-slice row'>
                  <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                    <div className='hotel-registration__content-form'>
                      <p className='hotel-registration__content-form-title'>Check In</p>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">From :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">To :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                    <div className='hotel-registration__content-form'>
                      <p className='hotel-registration__content-form-title'>Check Out</p>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">From :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">To :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title hotel-registration__poli-child-title'>Children</p>
                  <div className='goform-group row'>
                    <div className='col-xl-6 col-xl-offset-6 col-lg-6 col-md-12'>
                      <label htmlFor="contactName" className="form-label goform-label goform-label--text-bold hotel-registration__poli-child-label">
                        Can you accommodate children? (You can specify the ages and prices later)
                      </label>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="hotelregRadioOptions" id="hotelregRadio1" defaultValue="yes" />
                        <label className="form-check-label" htmlFor="hotelregRadio1">Yes</label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="hotelregRadioOptions" id="hotelregRadio2" defaultValue="no" />
                        <label className="form-check-label" htmlFor="hotelregRadio2">No</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title hotel-registration__poli-child-title'>Children</p>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">Star Rating</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>Yes</option>
                      <option value={1}>No</option>
                    </select>
                  </div>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>Some guests like to travel with their furry friends. Indicate if you allow pets and if any charges apply.</p>
                  </div>
                </div>

                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                    <Link href='/business/hotel/registration/payment/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Policies