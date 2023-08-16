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

const Facilities = () => {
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>3</span> Facilities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item">
                  <span className='hotel-registration__step-number'>4</span> Amenities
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
                <h3 className='hotel-registration__content-title-heading'>Facilities & Services</h3>
                <p className='hotel-registration__content-title-caption'>Now let us know some general details about your property like facilities available, internet, parking, and the languages you speak</p>
              </div>
              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>
              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Parking</p>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>This information is especially important for those traveling to your property by car.</p>
                  </div>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">Available Parking</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>---</option>
                      <option value={1}>10</option>
                      <option value={2}>20</option>
                      <option value={3}>30</option>
                      <option value={4}>40</option>
                      <option value={5}>50</option>
                    </select>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Breakfast</p>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">Available Breakfast</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>---</option>
                      <option value={1}>Breads</option>
                      <option value={2}>French Fries</option>
                      <option value={3}>Coffee</option>
                      <option value={4}>Tea</option>
                      <option value={5}>Fried Rice</option>
                    </select>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Languages Spoken</p>
                  <label htmlFor="propertyName" className="form-label goform-label">Languages</label>
                  <div className='goform-group row hotel-registration__facilities-lang'>
                    <div className='col hotel-registration__facilities-lang-field'>
                      <select className="form-select goform-select" aria-label="star rating select">
                        <option value={0}>---</option>
                        <option value={1}>Breads</option>
                        <option value={2}>French Fries</option>
                        <option value={3}>Coffee</option>
                        <option value={4}>Tea</option>
                        <option value={5}>Fried Rice</option>
                      </select>
                    </div>
                    <div className='col hotel-registration__facilities-lang-colbutton'>
                      <button className='button goform-button goform-button--outline-green hotel-registration__facilities-lang-button'>+ Add another language</button>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Facilities That Are Popular With Guests</p>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>Guests look for these facilities the most when they’re searching for properties.</p>
                  </div>
                  <div className='goform-group row'>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-wifi' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-wifi" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Free wifi</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-smoking' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-smoking" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Non smoking room</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-rest' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-rest" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Restaurant</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-airport' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-airport" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Airport suffle</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-service' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-service" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Room service</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-family' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-family" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Family room</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-bar' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-bar" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Bar</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-spa' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-spa" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Spa</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-front' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-front" className='goform-selection__label hotel-registration__facilities-checkbox-label'>24 - Front desk</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-jacuzzi' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-jacuzzi" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Hot tub/Jacuzzi</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-sauna' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-sauna" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Sauna</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-ac' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-ac" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Air conditioning</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-fitness' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-fitness" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Fitness center</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-waterpark' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-waterpark" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Waterpark</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-garden' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-garden" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Garden</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-terrace' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-terrace" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Terrace</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-terrace-2' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-terrace-2" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Terrace</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                    <Link href='/business/hotel/registration/amenities/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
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

export default Facilities