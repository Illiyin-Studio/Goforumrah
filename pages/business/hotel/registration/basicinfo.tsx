import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import alertInfo from '@/assets/images/alert_info.svg'

const basicInfo = () => {
  return (
    <Layout>
      <Navbar showHelp={false}  hideAuthButtons={true} />
      <div className='hotel-registration'>
        <div className='hotel-registration__step'>
          <div className='container'>
            <div className='row'>
              <div className='col'>
                <ul className="hotel-registration__step-list">
                  <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>1</span> Basic info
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
                      <label htmlFor="propertyName" className="form-label goform-label signup-business__form-label">Property Name</label>
                      <input type="text" placeholder='Enter your property name' className="form-control goform-input" id="propertyName" aria-describedby="propertyNameHelp" />
                      <p className='form-text goform-input-help'>Guests will see this name when they search for a place to stay.</p>
                    </div>
                    <div className='goform-group'>
                      <label htmlFor="propertyName" className="form-label goform-label signup-business__form-label">Star Rating</label>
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