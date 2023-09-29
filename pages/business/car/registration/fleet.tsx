import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconInfo from 'assets/images/alert_info.svg'
import iconPlus from 'assets/images/icon_plus_soft.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'

const addFleet = () => {
  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <header>
        <div className="car-dashboard__header">
          <Link href={"./"}>
            <div className="container car-dashboard__content-header">
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
              <h4 className='car-dashboard__content-title-heading'>Add your car</h4>
            </div>
          </Link>
        </div>
      </header>
      <div className="add-fleet">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='add-fleet__content-container'>
                <form>
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                      <div className="goform-alert__box">
                        <BlurPlaceholderImage className='' alt='image' src={iconInfo} width={28} height={28} />
                        <div className="add-location__content-flag-form">
                          <p className="add-location__content-title add-location__content-title--alert-info">This is important</p>
                          <div className="add-location__content-flag-desc">
                            <p className='add-location__content-caption'>
                              This is where you can list the cars you’d like to make available on Marketplace.
                            </p>
                            <p className='add-location__content-caption'>
                              We use industry standard ACRISS codes to classify cars. The four letters reflect the size and features of each car group. You can find out more about what each code means at the <a href="#">ACRISS</a> website
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="add-location__content-form col-xl-8 col-lg-8 col-md-12 col-sm-12">
                      <p className="add-location__content-title">Add car</p>
                      <div className='goform-group row'>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="fuelType" className="form-label goform-label">Fuel type : </label>
                          <select className="form-select goform-select-white goform-select" aria-label="star rating select">
                            <option value={0}>Fuel type</option>
                            <option value={1}>Hydrogen</option>
                            <option value={2}>Hydrogen</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="carBrand" className="form-label goform-label">Car Brand</label>
                          <select className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option value={0}>Car Brand</option>
                            <option value={1}>BMW</option>
                            <option value={2}>BMW</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="model" className="form-label goform-label">Model </label>
                          <select className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option value={0}>Model</option>
                            <option value={1}>1 Series</option>
                            <option value={2}>1 Series</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="edition" className="form-label goform-label">Edition</label>
                          <select className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option value={0}>Edition</option>
                            <option value={1}>1 1 6i 5dr</option>
                            <option value={2}>1 1 6i 5dr</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="transmission" className="form-label goform-label">Transmission</label>
                          <select className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option value={0}>Transmission</option>
                            <option value={1}>Automatic</option>
                            <option value={2}>Manual</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="propertyName" className="form-label goform-label">Aircon :</label>
                          <select className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option value={0}>Aircon</option>
                            <option value={1}>Yes</option>
                            <option value={2}>No</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-4 col-sm-4 company-detail__content-label'>
                          <label htmlFor="Quantity" className="form-label goform-label">Quantity</label>
                          <input type="text" placeholder='Enter your Quantity' className="form-control goform-input goform-input--active" id="Quantity" aria-describedby="QuantityHelp" />
                        </div>
                      </div>
                      <button className='add-fleet__button-car'>
                        <BlurPlaceholderImage className='' alt='image' src={iconPlus} width={24} height={24} />
                        <p className="add-fleet__button-caption">Add another car</p>
                      </button>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12"></div>
                    <div className='add-location__button-list add-location__button-list--payment col-xl-8 col-lg-8 col-md-12 col-sm-12'>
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

export default addFleet