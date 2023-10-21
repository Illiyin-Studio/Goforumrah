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
import { useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import { useRouter } from 'next/router'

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
  const router = useRouter()

  const { data: session, status } = useSession();
  const id_car_business = (status === 'authenticated' || session) ? Number(session.user.id) : null

  const [formData, setFormData] = useState({
    id_car_business: id_car_business,
    location_name: '',
    address_line: '',
    city: '',
    region: '',
    postcode: '',
    lat: '',
    long: ''
  })

  const [errorMessage, setErrorMessage] = useState({
    locationValidation: '',
    addressValidation: '',
    cityValidation: '',
    passcodeValidation: '',
    regionValidation: '',
  })

  const onMutate = (e) => {
    let boolean = null

    if (e.target.value === 'true') {
      boolean = true
    }
    if (e.target.value === 'false') {
      boolean = false
    }

    setFormData((prevState) => ({
      ...prevState,
      [e.target.id]: boolean ?? e.target.value,
    }))
  }

  let hasError = false

  const onSubmit = async (e) => {
    e.preventDefault()

    console.log('Form Data : ', formData);

    if (formData.location_name === '') {
      errorMessage.locationValidation = 'Location name is required';
      hasError = true
    } else {
      errorMessage.locationValidation = '';
    }

    if (formData.address_line === '') {
      errorMessage.addressValidation = 'Address line is required';
      hasError = true
    } else {
      errorMessage.addressValidation = '';
    }

    if (formData.city === '') {
      errorMessage.cityValidation = 'City is required';
      hasError = true
    } else {
      errorMessage.cityValidation = '';
    }

    if (formData.postcode === '') {
      errorMessage.passcodeValidation = 'Passcode is required';
      hasError = true
    } else {
      errorMessage.passcodeValidation = '';
    }

    if (formData.region === '') {
      errorMessage.regionValidation = 'Region is required';
      hasError = true
    } else {
      errorMessage.regionValidation = '';
    }

    setErrorMessage({
      locationValidation: errorMessage.locationValidation,
      addressValidation: errorMessage.addressValidation,
      cityValidation: errorMessage.cityValidation,
      passcodeValidation: errorMessage.passcodeValidation,
      regionValidation: errorMessage.regionValidation
    })

    if (!hasError) {
      hasError = false
    }

    if (!hasError) {
      // const { ok, error } = await callAPI('/car-business/location/store', 'POST', formData, true)

      // if (ok) {
      //   console.log('Success');
      //   router.push(`/business/car/registration`)
      // } else {
      //   console.log(error);

      // }
    }
  }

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
      <form onSubmit={onSubmit}>
        <div className="add-location">
          <div className="container">
            <div className="row">
              <div className="col">
                <div className='add-location__content-container'>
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
                        <div className='col-xl-5 col-lg-5 col-md-5 col-sm-5 company-detail__content-label'>
                          <label htmlFor="location_name" className="form-label goform-label">Location name</label>
                          <input type="text" placeholder='Jeddah' className="form-control goform-input goform-input--active" id="location_name" aria-describedby="locationNameHelp"
                            onChange={(e) => {
                              const newValue = e.target.value
                              setFormData((prevData) => ({
                                ...prevData,
                                location_name: newValue,
                              }))
                              if (!newValue.trim()) {
                                errorMessage.locationValidation = 'Location name is required'
                              } else {
                                errorMessage.locationValidation = ''
                              }
                            }}
                          />
                          <div className="form-control-message form-control-message--error">
                            {errorMessage.locationValidation}
                          </div>
                        </div>
                        <div className="col-xl-7 col-lg-7 col-md-7 col-sm-7"></div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="address_line" className="form-label goform-label">Address line</label>
                          <input type="text" placeholder='Corniche Street, Al Shatie District' className="form-control goform-input goform-input--active" id="address_line" aria-describedby="addressLineHelp"
                            onChange={(e) => {
                              const newValue = e.target.value
                              setFormData((prevData) => ({
                                ...prevData,
                                address_line: newValue,
                              }))
                              if (!newValue.trim()) {
                                errorMessage.addressValidation = 'Address line is required'
                              } else {
                                errorMessage.addressValidation = ''
                              }
                            }}
                          />
                          <div className="form-control-message form-control-message--error">
                            {errorMessage.addressValidation}
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="city" className="form-label goform-label">City</label>
                          <input type="text" placeholder='Jeddah' className="form-control goform-input goform-input--active" id="city" aria-describedby="cityHelp"
                            onChange={(e) => {
                              const newValue = e.target.value
                              setFormData((prevData) => ({
                                ...prevData,
                                city: newValue,
                              }))
                              if (!newValue.trim()) {
                                errorMessage.cityValidation = 'City is required'
                              } else {
                                errorMessage.cityValidation = ''
                              }
                            }}
                          />
                          <div className="form-control-message form-control-message--error">
                            {errorMessage.cityValidation}
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="postcode" className="form-label goform-label">Passcode</label>
                          <input type="text" placeholder='23415' className="form-control goform-input goform-input--active" id="postcode" aria-describedby="passcodeHelp"
                            onChange={(e) => {
                              const newValue = e.target.value
                              setFormData((prevData) => ({
                                ...prevData,
                                postcode: newValue,
                              }))
                              if (!newValue.trim()) {
                                errorMessage.passcodeValidation = 'Passcode is required'
                              } else {
                                errorMessage.passcodeValidation = ''
                              }
                            }}
                          />
                          <div className="form-control-message form-control-message--error">
                            {errorMessage.passcodeValidation}
                          </div>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="region" className="form-label goform-label">Region</label>
                          <input type="text" placeholder='Jeddah' className="form-control goform-input goform-input--active" id="region" aria-describedby="cityHelp"
                            onChange={(e) => {
                              const newValue = e.target.value
                              setFormData((prevData) => ({
                                ...prevData,
                                region: newValue,
                              }))
                              if (!newValue.trim()) {
                                errorMessage.regionValidation = 'Region is required'
                              } else {
                                errorMessage.regionValidation = ''
                              }
                            }}
                          />
                          <div className="form-control-message form-control-message--error">
                            {errorMessage.regionValidation}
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
                        {/* <a href="#popup">
                          <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text'>Complete registration</button>
                        </a> */}
                        <button type="button" className="btn btn-success" data-bs-toggle="modal" data-bs-target="#postModal">Complete registration</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="company-detail__popup" id='popup'>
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
                  <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                    <button type='submit' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item '>Yes, Complete step</button>
                  </div>
                </div>
              </div>
            </div> */}

            <div className="modal fade" id="postModal" tabIndex={-1} aria-labelledby="postLabel" aria-hidden="true">
              <div className="modal-dialog admin-blog__modal">
                <div className="modal-content admin-blog__modal-body">
                  <div className="admin-blog__modal-content">
                    <div className="admin-blog__modal-image">
                      <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
                    </div>
                    <div className="admin-blog__modal-text">
                      <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Mark this step as complete?</h3>
                      <p className="company-detail__content-caption--popup">Once marked as complete you will not be able to update the information until your registration is complete and your account is live.</p>
                    </div>
                  </div>
                  <div className="admin-blog__modal-footer">
                    <button type="button" className="btn btn-outline-secondary admin-blog__modal-button" data-bs-dismiss="modal">Save & Close</button>
                    <button type="submit" className="btn btn-success admin-blog__modal-button" data-bs-dismiss="modal">Yes, Complete step</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </form>
    </Layout>
  )
}

export default AddLocation