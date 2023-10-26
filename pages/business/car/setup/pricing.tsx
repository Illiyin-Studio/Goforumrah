import Layout from '@/components/layout'
import React, { useState } from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import iconCheck from 'assets/images/icon_check_soft.svg'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconInfo from 'assets/images/alert_info.svg'
import carImage from 'assets/images/car_details_image_2.png'
import Link from 'next/link';

const GettingPricing = () => {

  const [formInput, setFormInput] = useState(null)

  const onChangeData = (e) => {
    setFormInput((prevState) => {
      return { ...prevState, [e.target.name]: e.target.value }
    })
  }

  // console.log(formInput)
  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <header>
        <div className="car-dashboard__header">
          <div className="container car-dashboard__content-header">
            <Link href={"/business/car/setup"} className='car-dashboard__content-header car-dashboard__content-header--link'>
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
              <h4 className='car-dashboard__content-title-heading'>Getting your pricing</h4>
            </Link>
          </div>
        </div>
      </header>
      <div className='car-finishing'>
        <div className='container'>
          <div className='row'>
            <div className='col'>
              <div className='car-finishing__content-container'>
                <form>
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                      <div className="goform-alert__box company-detail__content-alert">
                        <BlurPlaceholderImage className='' alt='image' src={iconInfo} width={28} height={28} />
                        <div className="company-detail__content-flag-form">
                          <div className="company-detail__content-flag-desc">
                            <p className='company-detail__content-caption'>
                              Here you can set the number of vehicles that you allocate to display on the website page
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="car-finishing__content-form col-xl-8 col-lg-8 col-md-12 col-sm-12">
                      <p className="company-detail__content-title">Decide which vehicle you want to allocate</p>
                      <div className="goform-group">
                        <div className="car-finishing__fleet row">
                          <div className="car-finishing__fleet-content col-xl-5 col-lg-6 col-md-5 col-sm-5">
                            <BlurPlaceholderImage className='car-finishing__fleet-img' alt='image' src={carImage} width={48} height={48} />
                            <div className="car-finishing__fleet-text">
                              <p className="car-finishing__content-caption car-finishing__content-caption--bold">BMW 1 Series</p>
                              <div className="car-finishing__fleet-info">
                                <div className="car-finishing__fleet-info--left">
                                  <p className='car-finishing__fleet-caption'>1 1 6i 5dr</p>
                                  <div className="car-finishing__fleet-elipse"></div>
                                </div>
                                <p className="car-finishing__fleet-caption">Automatic</p>
                              </div>
                            </div>
                          </div>
                          <div className='col-xl-7 col-lg-6 col-md-7 col-sm-7 row car-finishing__pricing-wrapper'>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                              <label htmlFor="OnlinePricePerDay" className="form-label goform-label">Online Price per day</label>
                              <div className="input-group goform-dropdown-phone">
                                <div className="goform-dollar" aria-expanded="false">$</div>
                                <input type="number"
                                  placeholder='00.00'
                                  className={formInput?.input1 ? "car-finishing__pricing-form form-control has-value" : "car-finishing__pricing-form form-control"}
                                  aria-label="OnlinePricePerDay"
                                  onChange={onChangeData}
                                  name="input1" />
                              </div>
                            </div>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                              <label htmlFor="OnlinePricePerDay" className="form-label goform-label">What we pay you</label>
                              <div className="car-finishing__pricing-content">
                                <div className="car-finishing__pricing-text">$</div>
                                <div className={formInput?.input1 ? "car-finishing__pricing-text has-value" : "car-finishing__pricing-text"}>{formInput?.input1 || "00.00"}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="car-finishing__fleet row">
                          <div className="car-finishing__fleet-content col-xl-5 col-lg-6 col-md-5 col-sm-5">
                            <BlurPlaceholderImage className='car-finishing__fleet-img' alt='image' src={carImage} width={48} height={48} />
                            <div className="car-finishing__fleet-text">
                              <p className="car-finishing__content-caption car-finishing__content-caption--bold">BMW 1 Series</p>
                              <div className="car-finishing__fleet-info">
                                <div className="car-finishing__fleet-info--left">
                                  <p className='car-finishing__fleet-caption'>1 1 6i 5dr</p>
                                  <div className="car-finishing__fleet-elipse"></div>
                                </div>
                                <p className="car-finishing__fleet-caption">Automatic</p>
                              </div>
                            </div>
                          </div>
                          <div className='col-xl-7 col-lg-6 col-md-7 col-sm-7 row car-finishing__pricing-wrapper'>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                              <label htmlFor="OnlinePricePerDay" className="form-label goform-label">Online Price per day</label>
                              <div className="input-group goform-dropdown-phone">
                                <div className="goform-dollar" aria-expanded="false">$</div>
                                <input
                                  type="number"
                                  onChange={onChangeData}
                                  name="input2"
                                  placeholder='00.00'
                                  className={formInput?.input2 ? "car-finishing__pricing-form form-control has-value" : "car-finishing__pricing-form form-control"}
                                  aria-label="OnlinePricePerDay" />
                              </div>
                            </div>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                              <label htmlFor="OnlinePricePerDay" className="form-label goform-label">What we pay you</label>
                              <div className="car-finishing__pricing-content">
                                <div className="car-finishing__pricing-text">$</div>
                                <div className={formInput?.input2 ? "car-finishing__pricing-text has-value" : "car-finishing__pricing-text"}>{formInput?.input2 || "00.00"}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="car-finishing__fleet row">
                          <div className="car-finishing__fleet-content col-xl-5 col-lg-6 col-md-5 col-sm-5">
                            <BlurPlaceholderImage className='car-finishing__fleet-img' alt='image' src={carImage} width={48} height={48} />
                            <div className="car-finishing__fleet-text">
                              <p className="car-finishing__content-caption car-finishing__content-caption--bold">BMW 1 Series</p>
                              <div className="car-finishing__fleet-info">
                                <div className="car-finishing__fleet-info--left">
                                  <p className='car-finishing__fleet-caption'>1 1 6i 5dr</p>
                                  <div className="car-finishing__fleet-elipse"></div>
                                </div>
                                <p className="car-finishing__fleet-caption">Automatic</p>
                              </div>
                            </div>
                          </div>
                          <div className='col-xl-7 col-lg-6 col-md-7 col-sm-7 row car-finishing__pricing-wrapper'>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                              <label htmlFor="OnlinePricePerDay" className="form-label goform-label">Online Price per day</label>
                              <div className="input-group goform-dropdown-phone">
                                <div className="goform-dollar" aria-expanded="false">$</div>
                                <input
                                  type="number"
                                  name="input3"
                                  placeholder='00.00'
                                  className={formInput?.input3 ? "car-finishing__pricing-form form-control has-value" : "car-finishing__pricing-form form-control"}
                                  aria-label="OnlinePricePerDay"
                                  onChange={onChangeData} />
                              </div>
                            </div>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                              <label htmlFor="OnlinePricePerDay" className="form-label goform-label">What we pay you</label>
                              <div className="car-finishing__pricing-content">
                                <div className="car-finishing__pricing-text">$</div>
                                <div className={formInput?.input3 ? "car-finishing__pricing-text has-value" : "car-finishing__pricing-text"}>{formInput?.input3 || "00.00"}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='col-xl-12 col-lg-12 col-md-12 col-sm-12 hotel-registration__button-list hotel-registration__button-list--payment'>
                      <div className='hotel-registration__button-list-group'>
                        <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item hotel-registration__button-list-item'>Save & Close</button>
                        <button className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Complete</button>
                      </div>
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

export default GettingPricing