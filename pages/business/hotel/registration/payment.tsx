import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import payment1 from '@/assets/images/hotel_payment_image_1.svg'
import payment2 from '@/assets/images/hotel_payment_image_2.svg'
import payment3 from '@/assets/images/hotel_payment_image_3.svg'
import payment4 from '@/assets/images/hotel_payment_image_4.svg'
import payment5 from '@/assets/images/hotel_payment_image_5.svg'
import payment6 from '@/assets/images/hotel_payment_image_6.svg'
import payment7 from '@/assets/images/hotel_payment_image_7.svg'
import payment8 from '@/assets/images/hotel_payment_image_8.svg'
import Link from 'next/link'

const payment = () => {
    return (
      <Layout>
        <Navbar showHelp={false}  hideAuthButtons={true} />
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
                    <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                      <Link href='/business/hotel/registration/policies/'>
                        <span className='hotel-registration__step-number hotel-registration__step-number--visited'>6</span> Policies
                      </Link>
                    </li>
                    <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                      <Link href='/business/hotel/registration/payment/'>
                        <span className='hotel-registration__step-number hotel-registration__step-number--active'>7</span> Payment
                      </Link>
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
                    <h3 className='hotel-registration__content-title-heading'>Payments</h3>
                    <p className='hotel-registration__content-title-caption'>
                      Specify the payment types you accept, tax details, and other options like additional charges.
                    </p>
                  </div>
                  <form>
                    <div className='hotel-registration__content-form'>
                      <p className='hotel-registration__content-form-title'>Guest Payment Option</p>
                      <div className='goform-group row'>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment1} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>American express</p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment2} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>Visa </p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment3} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>Euro/Mastercard</p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment4} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>Dinners club</p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment5} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>JCB</p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment6} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>Maestro</p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment7} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>Discover</p>
                            </label>
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                          <div className="form-check goform-selection hotel-registration__payment-checkbox">
                            <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                            <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                              <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment8} width={56} height={32} />
                              <p className='hotel-registration__payment-option-font'>Union credit card</p>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='hotel-registration__content-form'>
                      <p className='hotel-registration__content-form-title'>Commission Payment</p>
                      <div className="hotel-registration__content-comm-payment">
                        <p className='hotel-registration__content-comm-payment__left'>At the beginning of each month, we'll send you an invoice for all complete bookings in the previous month.
                        </p>
                        <p className='hotel-registration__content-comm-payment__right'>Commission presentage 15%</p>
                      </div>
                      <div className='goform-group'>
                        <label htmlFor="Name" className="form-label goform-label hotel-registration__payment-comm-label">What name should be placed on the invoice (e.g. legal/company name)?</label>
                        <input type="text" placeholder='Enter your your name' className="form-control goform-input" id="Name" aria-describedby="NameHelp"/>
                      </div>
                      <div className='col-xl-8 col-lg-6 col-md-12'>
                        <label htmlFor="contactName" className="form-label goform-label goform-label--text-bold hotel-registration__poli-child-label">
                          Does this recipient have the same address as your property?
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
                    <div className="form-check goform-selection hotel-registration__payment-checkbox">
                      <input type="checkbox" id='terms1' className="form-check-input goform-selection__input goform-selection__input-terms" />
                      <label htmlFor="terms1" className='hotel-registration__payment-terms'>
                      <p>I certify that this is a legitimate accommodation business with all necessary licenses and permits, which can be shown upon first request. Booking.com B.V. reserves the right to verify and investigate any details provided in this registration.</p>
                      </label>
                    </div>
                    <div className="form-check goform-selection hotel-registration__payment-checkbox">
                      <input type="checkbox" id='terms1' className="form-check-input goform-selection__input goform-selection__input-terms" />
                      <label htmlFor="terms1" className='hotel-registration__payment-terms'>
                      <p>I have read, accepted, and agreed to the <b>General Delivery Terms</b> and <b>Privacy Statement.</b>
                      Booking.com enables accommodations and guests to communicate through Booking.com, which receives and processes communications in accordance with the Booking.com Privacy Statement and General Delivery Terms.</p>
                      </label>
                    </div>
                    <div className='hotel-registration__button-list hotel-registration__button-list--payment'>
                      <div className='hotel-registration__button-list-group'>
                        <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item hotel-registration__button-list-item'>Complete and open later</button>
                        <Link href={"/business/hotel/dashboard"} className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Complete and open for booking</Link>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    )
}
    
export default payment