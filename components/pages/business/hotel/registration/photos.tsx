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

const Photos = () => {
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/photos/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>5</span> Photos
                  </Link>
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
                <h3 className='hotel-registration__content-title-heading'>Property Photos</h3>
                <p className='hotel-registration__content-title-caption'>
                  Great photos invite guests to get the full experience of your property, so upload some high-resolution photos that
                  represent all your property has to offer. We'll display these photos on your property's page on the Booking.com website.
                </p>
              </div>

              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>

              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Photo Gallery</p>
                  <div className='goform-drag-upload'>
                    <p className='goform-drag-upload__title'>Drag and drop your photos here</p>
                    <p className='goform-drag-upload__caption'>You’ll also be able to upload more after registration</p>
                    <p className='goform-drag-upload__caption'>Or</p>
                    <button type='button' className='button goform-button goform-button--fill-green goform-drag-upload__button'>
                      <SVGIcon className='goform-drag-upload__button-icon' src={Icons.Plus} width={20} height={20} /> Add photos</button>
                  </div>
                  <div className='goform-tips'>
                    <div className='goform-tips__icon'>
                      <SVGIcon src={Icons.Lamp} width={24} height={24} />
                    </div>
                    <div className='goform-tips__text'>
                      <h6 className='goform-tips__text-title'>Tips</h6>
                      <p className='goform-tips__text-caption'>Guests love photos! Here are some tips to help you take great photos of your property</p>
                    </div>
                    <a href='#' className='goform-tips__text-link'>See tips</a>
                  </div>
                </div>
                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Back</button>
                    <Link href='/business/hotel/registration/policies/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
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

export default Photos