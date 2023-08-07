import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconInfo from 'assets/images/alert_info.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'
import Link from 'next/link';

const companyDetails = () => {
  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <header>
        <div className="car-dashboard__header">
          <div className="container car-dashboard__content-header">
            <Link href={"/business/book-transfer/car-dashboard/"}>
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            </Link>
            <h4 className='car-dashboard__content-title-heading'>Add your company details</h4>
          </div>
        </div>
      </header>
      <div className="company-detail">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='company-detail__content-container'>
                <form>
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12">
                      <div className="goform-alert__box company-detail__content-alert">
                        <BlurPlaceholderImage className='' alt='image' src={iconInfo} width={28} height={28} />
                        <div className="company-detail__content-flag-form">
                          <p className="company-detail__content-title company-detail__content-title--alert-info">This is important</p>
                          <div className="company-detail__content-flag-desc">
                            <p className='company-detail__content-caption'>
                              We check all our suppliers are reputable businesses. Details you give us here will be used for us to verify your identity and, later, be used to populate documents we send you (or prepare on your behalf so you can send us).
                            </p>
                            <p className='company-detail__content-caption'>
                              Please, make sure it is completed correctly and fully. Once completed you will NOT be able to change this information.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="company-detail__content-form col-xl-8 col-lg-8 col-md-8 col-sm-12">
                      <p className="company-detail__content-title">Company Details</p>
                      <div className='goform-group row'>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Company name</label>
                          <input type="text" placeholder='Enter your company name' className="form-control goform-input" id="companyName" aria-describedby="companyNameHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">Trading as :</label>
                          <input type="text" placeholder='Enter the name' className="form-control goform-input" id="tradingAs" aria-describedby="tradingAs" />
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="propertyName" className="form-label goform-label">Country :</label>
                          <select className="form-select goform-select" aria-label="star rating select">
                            <option value={0}>Choose country</option>
                            <option value={1}>Arab Saudi</option>
                            <option value={2}>Bahrain</option>
                            <option value={3}>Irak</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="propertyName" className="form-label goform-label">Currency</label>
                          <select className="form-select goform-select" aria-label="star rating select">
                            <option value={0}>Choose currency</option>
                            <option value={1}>Riyal Saudi</option>
                            <option value={2}>Dinar Bahrain</option>
                            <option value={3}>DInar Irak</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="propertyName" className="form-label goform-label">Language</label>
                          <select className="form-select goform-select" aria-label="star rating select">
                            <option value={0}>Choose language</option>
                            <option value={1}>English</option>
                            <option value={2}>arabic</option>
                          </select>
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-8 col-sm-6 company-detail__content-label'>
                          <label htmlFor="VATNumber" className="form-label goform-label">VAT Number</label>
                          <input type="text" placeholder='Enter the number' className="form-control goform-input" id="vatNumber" aria-describedby="vatNumberHelp" />
                        </div>
                        <div className='col-xl-6 col-lg-6 col-md-8 col-sm-6 company-detail__content-label'>
                          <label htmlFor="CompanyRegistrationNumber" className="form-label goform-label">Company Registration Number</label>
                          <input type="text" placeholder='Enter your company name' className="form-control goform-input" id="companyRegistrationNumber" aria-describedby="companyRegistrationNumberHelp" />
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12"></div>
                    <div className='company-detail__button-list company-detail__button-list--payment col-xl-8 col-lg-8 col-md-8 col-sm-12'>
                      <div className='company-detail__button-list-group'>
                        <a href={"#popup"} role="button" aria-expanded="false" aria-controls="popup">
                          <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item'>Complete registration</button>
                        </a>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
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
    </Layout>
  )
}

export default companyDetails