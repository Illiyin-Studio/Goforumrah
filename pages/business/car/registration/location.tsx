import Layout from '@/components/layout'
import React from 'react'
import { useState } from "react"
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconInfo from 'assets/images/alert_info.svg'
import iconPlus from 'assets/images/icon_plus.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import PhoneInput from 'react-phone-number-input/input'


interface ToggleSwitchProps {
  id: string;
  label: string;
}

function ToggleSwitch({ id, label }: ToggleSwitchProps) {
  const [isChecked, setIsChecked] = useState(false);

  const toggleSwitch = () => {
    setIsChecked(!isChecked);
  };

  const containerStyle = {
    backgroundColor: isChecked ? '#1CB78D' : '#D9E0E4',
  };

  const contentStyle = {
    transform: isChecked ? 'translateX(-20px)' : 'translateX(0px)', // Adjust the positions
  };

  return (
    <div className="add-location__content-radio">
      <div className="add-location__toggle" onClick={toggleSwitch} style={containerStyle}>
        <div className={`add-location__toggle-switch ${isChecked ? 'add-location__toggle-on' : ''}`}></div>
        <div style={contentStyle} className="add-location__toggle-content">
          {isChecked ? '✔' : '✕'}
        </div>
        <label htmlFor={id}>{label}</label>
      </div>
      <p className='add-location__radio-status'>{isChecked ? 'Open' : 'Closed'}</p>
    </div>
  )
}

const AddLocation = () => {
  const defaultPhoneCountry = 'US'

  const [phoneCountry, setPhoneCountry] = useState<string>()
  const [phone, setPhone] = useState<string>()
  const [error, setError] = useState<string>()

  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <header>
        <div className="car-dashboard__header">
          <Link href={"./"}>
            <div className="container car-dashboard__content-header">
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
              <h4 className='car-dashboard__content-title-heading'>Add your location</h4>
            </div>
          </Link>
        </div>
      </header>
      <div className="add-location">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='add-location__content-container'>
                <form>
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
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
                    <div className="company-detail__content-form col-xl-8 col-lg-8 col-md-12 col-sm-12">
                      <h4 className='mb-5'>Your Location</h4>
                      <div className='goform-group row'>
                        <div className='col-xl-12 col-xl-12 col-lg-12 col-md-12 col-sm-12 company-detail__content-label'>
                          <label htmlFor="locationName" className="form-label goform-label">Address Line 1</label>
                          <input type="text" placeholder='Enter your address line 1' className="form-control goform-input goform-input--active" id="addressLine1" aria-describedby="locationNameHelp" />
                        </div>
                        <div className='col-xl-12 col-lg-12 col-md-12 col-sm-12 company-detail__content-label'>
                          <label htmlFor="addressLine" className="form-label goform-label">Address Line 2</label>
                          <input type="text" placeholder='Enter your address line 2' className="form-control goform-input goform-input--active" id="addressLine2" aria-describedby="addressLineHelp" />
                        </div>
                        <div className='col-xl-12 col-lg-12 col-md-12 col-sm-12 company-detail__content-label'>
                          <label htmlFor="addressLine" className="form-label goform-label">Direction to location</label>
                          <textarea rows={6} placeholder='Ex : Our reception desk is on the left hand side of the car park as you come in the main gate' className="form-control goform-input goform-input--active" id="directLocation" aria-describedby="addressLineHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="city" className="form-label goform-label">Town / City / Region</label>
                          <input type="text" placeholder='Jeddah' className="form-control goform-input goform-input--active" id="city" aria-describedby="cityHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="Passcode" className="form-label goform-label">Postcode</label>
                          <input type="text" placeholder='23415' className="form-control goform-input goform-input--active" id="postcode" aria-describedby="passcodeHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="city" className="form-label goform-label">Emergency contact number</label>
                          <div className="PhoneInput form-control-wrapper">
                            <div className={`form-control-field `}>
                              <div className="PhoneInputCountry">
                                <select
                                  value={phoneCountry}
                                  onChange={event => setPhoneCountry(event.target.value || null)}
                                  name="phone-code">
                                  {getCountries().map((country) => (
                                    <option key={country} value={country}>
                                      {countryLabels[country]} +{getCountryCallingCode(country)}
                                    </option>
                                  ))}
                                </select>
                                <div className={`PhoneInputSelectedValue ${phoneCountry ? 'HasValue' : ''}`}>+{getCountryCallingCode((phoneCountry || defaultPhoneCountry) as CountryCode)}</div>
                              </div>
                              <PhoneInput international={true} country={(phoneCountry || defaultPhoneCountry) as CountryCode} value={phone} onChange={setPhone} placeholder="(888) 888-8888" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="add-location__map">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d475323.9790895042!2d39.2111492!3d21.450123!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d01fb1137e59%3A0xe059579737b118db!2sJeddah%20Arab%20Saudi!5e0!3m2!1sid!2sid!4v1686900578131!5m2!1sid!2sid" width="787" height="285" loading="lazy"></iframe>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12"></div>
                    <div className="add-location__content-form add-location__content-form--time col-xl-8 col-lg-8 col-md-12 col-sm-12 ">
                      <p className="add-location__content-title">Working time</p>
                      <div className="add-location__content-time">
                        <div className="add-location__content-time--left">
                          <p className="add-location__content-title add-location__content-title--time">Monday</p>
                          <ToggleSwitch id="switchMonday" label="" />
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
                          <p className="add-location__content-title add-location__content-title--time">Tuesday</p>
                          <ToggleSwitch id="switchTuesday" label="" />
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
                          <ToggleSwitch id="switchWednesday" label="" />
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
                          <ToggleSwitch id="switchThursday" label="" />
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
                          <ToggleSwitch id="switchFriday" label="" />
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
                          <ToggleSwitch id="switchSaturday" label="" />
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
                          <ToggleSwitch id="switchSunday" label="" />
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
                          <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text'>Complete registration</button>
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