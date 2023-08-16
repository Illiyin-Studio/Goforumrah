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

const Amenities = () => {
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/amenities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>4</span> Amenities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item">
                  <span className='hotel-registration__step-number'>5</span> Photos
                </li>
                <li className="hotel-registration__step-list-item">
                  <span className='hotel-registration__step-number'>6</span> Policies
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
                <h3 className='hotel-registration__content-title-heading'>Amenities</h3>
                <p className='hotel-registration__content-title-caption'>You're almost done! We just need a few more details about the extra bed options you provide, plus any amenities or specific features and services available.</p>
              </div>
              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>
              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Extra Bed Option</p>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>These are the options for beds that can be added upon request.</p>
                  </div>
                  <label htmlFor="propertyName" className="form-label goform-label">Can you provide extra beds?</label>
                  <div className='goform-group'>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="extrabedRadioOptions" id="hotelregRadio1" defaultValue="yes" />
                      <label className="form-check-label" htmlFor="extrabedRadio1">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="extrabedRadioOptions" id="hotelregRadio2" defaultValue="no" />
                      <label className="form-check-label" htmlFor="extrabedRadio2">No</label>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Amenities</p>
                  <div className='hotel-registration__content-inner'>
                    <p className='hotel-registration__content-inner-title'>Most requested by Guest</p>
                    <div className='hotel-registration__content-inside'>
                      <div className='hotel-registration__content-inside-header'>
                        <div className="form-check form-check-inline">
                          <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                          <label className="form-check-label" htmlFor="allroomCheck">Air conditioning</label>
                        </div>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="all" />
                        <label className="form-check-label" htmlFor="acRadio1">All room</label>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Some room</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Bathub</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className='hotel-registration__content-inside-header'>
                        <div className="form-check form-check-inline">
                          <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                          <label className="form-check-label" htmlFor="allroomCheck">Spa tub</label>
                        </div>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="all" />
                        <label className="form-check-label" htmlFor="acRadio1">All room</label>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Some room</label>
                      </div>
                      <p className='hotel-registration__amenities-radio-help'>Select where this amenity is available.</p>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Budget single room</label>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Deluxe Double Room (2 Adults + 1 Child)</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Flat-screen TV</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Electric kattle</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Balcony</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">View</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Terrace</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Back</button>
                    <Link href='/business/hotel/registration/photos/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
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

export default Amenities