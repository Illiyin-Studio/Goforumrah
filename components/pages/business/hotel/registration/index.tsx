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

interface SelectCategoryProps {
  loading: boolean
  categories: HotelCategory[] | null
  selectedIndex: number
  onUpdateSelectedIndex: (index: number) => void
  onSubmit: () => void
}

const SelectCategory = ({ loading, categories, selectedIndex, onUpdateSelectedIndex, onSubmit }: SelectCategoryProps) => {
  return loading ? (
    <div className='d-flex flex-column align-items-center justify-content-center text-center' style={{ minHeight: 'calc(100vh - 80px)' }}>Loading...</div>
  ) : (
    <div className='hotel-dashboard hotel-dashboard--grey-background hotel-dashboard--remove-height hotel-dashboard__select-category'>
      <div className='hotel-dashboard__select-category-title'>
        <div className='container'>
          <div className='row align-items-center'>
            <div className='col-xl-2 col-lg-2 col-md-3'>
              <div className='hotel-dashboard__nav'>
                <Link className='hotel-dashboard__nav-link' href='/business/hotel/empty'>
                  <BlurPlaceholderImage className='hotel-dashboard__nav-image' alt='image' src={categoryBack} width={20} height={20} />
                  Back
                </Link>
              </div>
            </div>
            <div className='col-xl-10 col-lg-10 col-md-9'>
              <div className='hotel-dashboard__nav-title'>
                <h3 className='hotel-dashboard__nav-title-heading'>Select your category</h3>
                <p>From the list below, which property category is the best fit for your place?</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='hotel-dashboard__select-category-list'>
        <div className='container'>
          <div className='row'>
            {!!categories?.length && categories.map(({ id_hotel_category, name, icon, detail }, index) => (
              <div key={`hotel-category-${index}`} className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div
                  onClick={() => onUpdateSelectedIndex(index)}
                  className={`hotel-category-card__box ${index === selectedIndex ? 'selected' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt={name} src={icon} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>{name}</h5>
                  <p className='hotel-category-card__caption'>{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className='row'>
            <div className='col-12'>
              <div className='hotel-dashboard__button-list'>
                <Link href='/business/hotel/empty' className='button goform-button goform-button--outline-green hotel-dashboard__button-list-item'>Cancel</Link>
                <button
                  onClick={() => onSubmit()}
                  type='button' className='button goform-button goform-button--fill-green hotel-dashboard__button-list-item'>Continue</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SelectCategory