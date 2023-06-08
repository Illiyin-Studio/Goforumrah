import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import iconCheck from 'assets/images/icon_check_soft.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import iconCompany from 'assets/images/icon_company-detail.svg'
import iconMap from 'assets/images/icon_map_pin.svg'
import iconCar from 'assets/images/icon_car.svg'
import iconRight from 'assets/images/icon_right.svg'


const carDashboardUser = () => {
  return (
    <Layout>
			<Navbar showHelp={false}  hideAuthButtons={true}/>
      <div className='car-dashboard'>
        <div className='container'>
          <div className='row'>
            <div className='col'>
              <div className='car-dashboard__content-container'>
                <form >
                  <div className="car-dashboard__content-form">
                    <div className="car-dashboard__content-user">
                      <div className="car-dashboard__user-title">
                        <SVGIcon src={Icons.DashoardUserIcon} width={48} height={48}/>
                        <div className="car-dashboard__content-text">
                          <h4 className="car-dashboard__title-caption">Big Makkah Hotel</h4>
                          <p className="car-dashboard__content-caption">#10292827</p>
                        </div>
                      </div>
                      <button className="goform-live">
                        <p className="car-dashboard__content-button">See Live</p>
                        <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" />
                      </button>
                    </div>
                  </div>
                  <div className="car-dashboard__content-form">
                    <div className="row">
                      <div className="col-xl-7 col-lg-7 col-md-7 col-sm-7"></div>
                      <div className="col-xl-5 col-lg-5 col-md-5 col-sm-5">
                        <div className="car-dashboard__feedback">
                          <p className="car-dashboard__user-title">Customer Feedback</p>
                          <div className="car-dashboard__feedback-card">
                            <div className="car-dashboard__card-content">
                              <div className="car-dashboard__feedback-card--left">
                                <div className="car-dashboard__content-wrapper">
                                  <SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />
                                  <div className="car-dashboard__feedback-rating">
                                    <h5 className="car-dashboard__rating-active">4.5</h5>
                                    <p className='car-dashboard__rating-default'>/5.0</p>
                                  </div>
                                </div>
                                <p className="car-dashboard__user-caption">Base on 10 Customer review</p>
                              </div>
                              <button className="goform-live goform-live--borderless">
                                <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                                <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                              </button>
                            </div>
                          </div>
                          <p className="car-dashboard__user-title">Quick Menu</p>
                          <div className="car-dashboard__card-menu">
                            <div className="car-dashboard__card-content">
                              <div className="car-dashboard__card-menu--left">
                                <SVGIcon src={Icons.Car} width={20} height={20} color="#1CB78D"/>
                                <p className="car-dashboard__card-menu-title">My Fleet</p>
                              </div>
                              <button className="goform-live goform-live--borderless">
                                <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                                <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                              </button>
                            </div>
                          </div>
                          <div className="car-dashboard__card-menu">
                            <div className="car-dashboard__card-content">
                              <div className="car-dashboard__card-menu--left">
                                <SVGIcon src={Icons.MapPin} width={20} height={20} color="#1CB78D"/>
                                <p className="car-dashboard__card-menu-title">Location Management</p>
                              </div>
                              <button className="goform-live goform-live--borderless">
                                <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                                <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                              </button>
                            </div>
                          </div>
                          <div className="car-dashboard__card-menu">
                            <div className="car-dashboard__card-content">
                              <div className="car-dashboard__card-menu--left">
                                <SVGIcon src={Icons.UserThree} width={20} height={20} color="#1CB78D"/>
                                <p className="car-dashboard__card-menu-title">My Fleet</p>
                              </div>
                              <button className="goform-live goform-live--borderless">
                                <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                                <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                              </button>
                            </div>
                          </div>
                          <div className="car-dashboard__card-menu">
                            <div className="car-dashboard__card-content">
                              <div className="car-dashboard__card-menu--left">
                                <SVGIcon src={Icons.ChartPie} width={20} height={20} color="#1CB78D"/>
                                <p className="car-dashboard__card-menu-title">My Fleet</p>
                              </div>
                              <button className="goform-live goform-live--borderless">
                                <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                                <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                              </button>
                            </div>
                          </div>
                        </div>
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
    
export default carDashboardUser
        