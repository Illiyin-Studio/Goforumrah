import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import alertInfo from '@/assets/images/alert_info.svg'
import Link from 'next/link'

const basicInfo = () => {
  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <div className='hotel-registration'>
        <div className='hotel-registration__step'>
          <div className='container hotel-registration__step-container'>
            <div className='row'>
              <div className='col'>
                <ul className="hotel-registration__step-list">
                  <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                    <Link href='/business/hotel/registration/basicinfo/'>
                      <span className='hotel-registration__step-number hotel-registration__step-number--active'>1</span> Basic info
                    </Link>
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>2</span> Layout
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>3</span> Facilities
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
                  <h3 className='hotel-registration__content-title-heading'>Welcome michael !</h3>
                  <p className='hotel-registration__content-title-caption'>Start by telling us your property's name, contact details, and address.</p>
                </div>
                <div className='goform-alert hotel-registration__content-alert'>
                  <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                  <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
                </div>
                <form>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Property Name</p>
                    <div className='goform-group'>
                      <label htmlFor="propertyName" className="form-label goform-label">Property Name</label>
                      <input type="text" placeholder='Enter your property name' className="form-control goform-input" id="propertyName" aria-describedby="propertyNameHelp" />
                      <p className='form-text goform-input-help'>Guests will see this name when they search for a place to stay.</p>
                    </div>
                    <div className='admin-customer__modal-block-input w-100'>
                      <label htmlFor="propertyName" className="form-label goform-label">Description</label>
                      <input type="text" placeholder='Type your tagline here' className="form-control goform-input goform-input--info-description" id="directionLocation" aria-describedby="directionLocationHelp"/>
                    </div>
                    <div className='goform-group'>
                      <label htmlFor="propertyName" className="form-label goform-label">Star Rating</label>
                      <select className="form-select goform-select" aria-label="star rating select">
                        <option value={0}>N/A</option>
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={4}>4</option>
                        <option value={5}>5</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Contact Details</p>
                    <div className='goform-group'>
                      <label htmlFor="contactName" className="form-label goform-label">Contact Name</label>
                      <input type="text" placeholder='Enter your Contact name' className="form-control goform-input" id="contactName" aria-describedby="contactNameHelp" />
                      <p className='form-text goform-input-help'>Contact number (so we can assist with your registration when needed)</p>
                    </div>
                    <div className='goform-group row'>
                      <div className='col-xl-6 col-lg-6'>
                        <label htmlFor="phoneNumber" className="form-label goform-label">Phone Number</label>
                        <div className="input-group goform-dropdown-phone">
                          <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                          <ul className="dropdown-menu">
                            <li><a className="dropdown-item" href="#">+974</a></li>
                            <li><a className="dropdown-item" href="#">+971</a></li>
                          </ul>
                          <input type="text" placeholder='(888) 888-8888' className="form-control" aria-label="Phone Number" />
                        </div>
                      </div>
                      <div className='col-xl-6 col-lg-6'>
                        <label htmlFor="phoneNumber2" className="form-label goform-label">Alternative Phone Number <span className='goform-label__caption'>(optional)</span></label>
                        <div className="input-group goform-dropdown-phone">
                          <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                          <ul className="dropdown-menu">
                            <li><a className="dropdown-item" href="#">+974</a></li>
                            <li><a className="dropdown-item" href="#">+971</a></li>
                          </ul>
                          <input type="text" placeholder='(888) 888-8888' className="form-control" aria-label="Phone Number 2" />
                        </div>
                      </div>
                    </div>
                    <div className='goform-group row'>
                      <div className='col-xl-6 col-xl-offset-6 col-lg-6'>
                        <label htmlFor="contactName" className="form-label goform-label goform-label--text-bold">Do you own multiple hotels, or are you part of a property management company or group?</label>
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
                    <p className='hotel-registration__content-form-title'>Property Location</p>
                    <div className='goform-group'>
                      <label htmlFor="streetAddress" className="form-label goform-label">Street Address</label>
                      <input type="text" placeholder='Enter street address' className="form-control goform-input" id="streetAddress" aria-describedby="streetAddressHelp" />
                    </div>
                    <div className='goform-group'>
                      <label htmlFor="streetAddress" className="form-label goform-label">Street Address 2</label>
                      <input type="text" placeholder='Enter street address 2' className="form-control goform-input" id="streetAddress" aria-describedby="streetAddressHelp" />
                    </div>
                    <div className='goform-group'>
                      <label htmlFor="streetAddress" className="form-label goform-label">Country/Region</label>
                      <select className="form-select goform-select" aria-label="star rating select">
                        <option value={0}>----</option>
                        <option value={1}>Argentina</option>
                        <option value={2}>Bangladesh</option>
                        <option value={3}>Chile</option>
                        <option value={4}>Denmark</option>
                        <option value={5}>England</option>
                        <option value={6}>Finland</option>
                        <option value={7}>Saudi Arabia</option>
                        <option value={8}>Indonesia</option>
                      </select>
                    </div>
                    <div className='goform-group row'>
                      <div className='col-xl-6 col-lg-6'>
                        <label htmlFor="city" className="form-label goform-label">City</label>
                        <input type="text" placeholder='E.g district 12' className="form-control goform-input" id="city" aria-describedby="cityHelp" />
                      </div>
                      <div className='col-xl-6 col-lg-6'>
                        <label htmlFor="zipcode" className="form-label goform-label">Zipcode</label>
                        <input type="text" placeholder='XXXXXXXX' className="form-control goform-input" id="zipcode" aria-describedby="zipcodeHelp" />
                      </div>
                    </div>
                  </div>
                  <div className='hotel-registration__button-list'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                    <Link href='/business/hotel/registration/layoutpricing/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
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
  
export default basicInfo