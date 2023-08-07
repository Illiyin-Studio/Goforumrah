import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconInfo from 'assets/images/alert_info.svg'
import iconPlus from 'assets/images/icon_plus.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'

const AddLocation = () => {
  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <header>
        <div className="car-dashboard__header">
          <div className="container car-dashboard__content-header">
            <Link href={"/business/book-transfer/car-dashboard/"}>
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            </Link>
            <h4 className='car-dashboard__content-title-heading'>Add your location</h4>
          </div>
        </div>
      </header>
      <div className="add-location">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='add-location__content-container'>
                <form>
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12">
                      <div className="goform-alert__box">
                        <BlurPlaceholderImage className='' alt='image' src={iconInfo} width={28} height={28} />
                        <div className="add-location__content-flag-form">
                          <p className="add-location__content-title add-location__content-title--alert-info">This is important</p>
                          <div className="add-location__content-flag-desc">
                            <p className='add-location__content-caption'>
                              This is where you can tell us about your 1 location(s). Top tip - when you choose a name for each location, use the name your customers are likely to use when searching for cars in your area.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="add-location__content-form col-xl-8 col-lg-8 col-md-8 col-sm-12">
                      <p className="add-location__content-title">Your location</p>
                      <div className='goform-group row'>
                        <div className='col-xl-12 col-lg-12 col-md-12 col-sm-12 add-location__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Address Line 1</label>
                          <input type="text" placeholder='Enter your address line 1' className="form-control goform-input" id="addressLine1" aria-describedby="addressLine1Help" />
                        </div>
                        <div className='col-xl-12 col-lg-12 col-md-12 col-sm-12 add-location__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Address Line 2</label>
                          <input type="text" placeholder='Enter your address line 2' className="form-control goform-input" id="addressLine2" aria-describedby="addressLine2Help" />
                        </div>
                        <div className='col-xl-12 col-lg-12 col-md-12 col-sm-12 add-location__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Direction to location</label>
                          <input type="text" placeholder='Ex : Our reception desk is on the left hand side of the car park as you come in the main gate' className="form-control goform-input goform-input__desc" id="directionLocation" aria-describedby="directionLocationHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 add-location__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Town/City/Region</label>
                          <input type="text" placeholder='Enter your Town/City/Region' className="form-control goform-input" id="location" aria-describedby="locationHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 add-location__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Postcode</label>
                          <input type="text" placeholder='Enter your Postcode' className="form-control goform-input" id="postcode" aria-describedby="postcodeHelp" />
                        </div>
                        <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6 add-location__content-label">
                          <label htmlFor="userName" className="form-label goform-label signup-business__form-label">Phone number</label>
                          <div className="input-group goform-dropdown-phone signup-business__form-dropdown">
                            <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                            <ul className="dropdown-menu">
                              <li><a className="dropdown-item" href="#">+974</a></li>
                              <li><a className="dropdown-item" href="#">+971</a></li>
                            </ul>
                            <input type="text" placeholder='(888) 888-8888' className="form-control" aria-label="Phone Number" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12"></div>
                    <div className="add-location__content-form add-location__content-form--time col-xl-8 col-lg-8 col-md-8 col-sm-12">
                      <p className="add-location__content-title">Working time</p>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Monday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checkone" />
                                <label htmlFor="checkone">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">tuesday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checktwo" />
                                <label htmlFor="checktwo">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Wednesday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checkthree" />
                                <label htmlFor="checkthree">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Thursday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checkfour" />
                                <label htmlFor="checkfour">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Friday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checkfive" />
                                <label htmlFor="checkfive">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Saturday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checksix" />
                                <label htmlFor="checksix">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Sunday</p>
                          <div className="add-location__content-radio">
                            <div className="add-location__radio-button">
                              <div className='goform-switches hotel-registration__poli-switch'>
                                <input className='goform-switches__check' type="checkbox" id="checkseven" />
                                <label htmlFor="checkseven">
                                  <span></span>
                                  <span></span>
                                </label>
                              </div>
                            </div>
                            <p className='add-location__radio-status'>Open</p>
                          </div>
                        </div>
                        <div className="add-location__time-input">
                          <div className="add-location__content-label--wrapper">
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='from' className="form-control goform-input" id="workingTimeFrom" aria-describedby="workingTimeFromHelp" />
                            </div>
                            <div className='add-location__content-label--time'>
                              <input type="text" placeholder='to' className="form-control goform-input" id="workingTimeTo" aria-describedby="workingTimeToHelp" />
                            </div>
                          </div>
                          <button type='button' className='goform-plus'>
                            <BlurPlaceholderImage className='add-loaction__icon-plus' alt='image' src={iconPlus} width={48} height={44} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12"></div>
                    <div className='add-location__button-list add-location__button-list--payment col-xl-8 col-lg-8 col-md-8 col-sm-12'>
                      <div className='add-location__button-list-group'>
                        <a href="#popup">
                          <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text add-location__button-list-item'>Complete registration</button>
                        </a>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="company-detail__popup" id='popup'>
            <div className="company-detail__popup-form">
              <div className="company-detail__popup-form-content">
                <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
                <div className="company-detail__popup-content">
                  <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Mark this step as complete?</h3>
                  <p className="company-detail__content-caption--popup">Once marked as complete you will not be able to update the information until your registration is complete and your account is live.</p>
                </div>
              </div>
              <div className='company-detail__button-list-group row'>
                <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                  <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Save & Close</button>
                </a>
                <Link href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                  <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item '>Yes, Complete step</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default AddLocation