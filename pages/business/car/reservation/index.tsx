import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import CustomFullCalendar from '@/components/fullcalendar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useState } from "react"
import carImage from 'assets/images/car_details_image_2.png'

export default function LocationManagement() {
  return (
    <Layout>
      <div className="sticky-top">
        <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
        <HeaderReservation />
      </div>
      <div className="add-location">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='add-location__content-container'>
                <div className="car-dashboard__content-form">
                  <CustomFullCalendar />
                </div>
                <ReservationContent />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Popup />
    </Layout>
  )
};

const HeaderReservation = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            <h4 className='car-dashboard__content-title-heading'>All Reservation</h4>
          </Link>
        </div>
      </div>
    </header>
  )
}

const ReservationContent = () => {
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const handleFilterToggle = () => {
    setShowFilterDropdown(!showFilterDropdown);
  };

  return (
    <div className="car-reservation__content">
      <div className="car-reservation__content-wrapper">
        <div className="car-reservation__content-header">
          <div className="car-reservation__date">
            <div className="car-reservation__date-caption">
              <p>Selected Date:</p>
              <SVGIcon src={Icons.Calendar} width={20} height={20} color="#1B1B1BF5" className='car-dashboard__svg-button' />
              <span>10 Jan 2021</span>
            </div>
            <div className="car-reservation__date-order">3 Order</div>
          </div>
          <div className="custom-dropdown">
            <div onClick={handleFilterToggle} className="custom-dropdown-toggle">
              <div style={{ whiteSpace: "nowrap" }}>All Location</div>
              <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
            </div>
            {showFilterDropdown && (
              <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px' }}>
                <div className="custom-dropdown-menu__options">
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                    Today
                  </Link>
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                    This Week
                  </Link>
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                    This Month
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="car-reservation__content-wrapper">
        <div className="car-dashboard__content-form">
          <div className="car-reservation__car-list">
            <div className="car-reservation__car-header">
              <div className="car-reservation__car-profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5" fill="white" stroke="#1CB78D" stroke-width="4" />
                </svg>
                <p className="car-reservation__caption-bold">John Doe</p>
                <p className='car-reservation__caption-id--large'>0123456789</p>
              </div>
              <div className="car-reservation__info">
                <p className="car-reservation__info-danger">Car wasn’t picked up</p>
                <a data-bs-toggle="modal" data-bs-target="#downloadModal">
                  <button type="button" className="car-reservation__top-header-btn btn btn-md btn-outline-success">
                    Download
                    <SVGIcon src={Icons.Download} width={18} height={18} color='#1CB78D' />
                  </button>
                </a>
              </div>
            </div>
            <div className="car-reservation__car-list-content">
              <BlurPlaceholderImage className='' alt='image' src={carImage} width={104} height={104} />
              <div className="car-reservation__content-list">
                <div className="car-reservation__car-list-wrapper">
                  <p className="car-reservation__caption-id">Car name</p>
                  <p className="car-reservation__caption-content">Mercedez-Benz E-Class Estate</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Seats} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">4 Seats</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Door} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">4 Doors</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Compas} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">Manual</div>
                    </div>
                    <Link href="#" className="dashboard__data-link">See More</Link>
                  </div>
                </div>
                <div className="car-reservation__car-list-wrapper car-reservation__car-list-wrapper--var">
                  <p className="car-reservation__caption-id">Pick-up</p>
                  <p className="car-reservation__caption-content">King Abdulaziz International Airport - Jeddah</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">Fri, 05 Oct 22</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">10:00</div>
                    </div>
                  </div>
                </div>
                <div className="car-reservation__car-list-wrapper car-reservation__car-list-wrapper--var">
                  <p className="car-reservation__caption-id">Drop - off</p>
                  <p className="car-reservation__caption-content">Makkah Station - Mekkah</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">Mon, 8 Oct 22</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">02:40</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="car-dashboard__content-form">
          <div className="car-reservation__car-list">
            <div className="car-reservation__car-header">
              <div className="car-reservation__car-profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5" fill="white" stroke="#1CB78D" stroke-width="4" />
                </svg>
                <p className="car-reservation__caption-bold">John Doe</p>
                <p className='car-reservation__caption-id--large'>0123456789</p>
              </div>
              <div className="car-reservation__info">
                <p className="car-reservation__info-danger">Car wasn’t picked up</p>
                <a data-bs-toggle="modal" data-bs-target="#downloadModal">
                  <button type="button" className="car-reservation__top-header-btn btn btn-md btn-outline-success">
                    Download
                    <SVGIcon src={Icons.Download} width={18} height={18} color='#1CB78D' />
                  </button>
                </a>
              </div>
            </div>
            <div className="car-reservation__car-list-content">
              <BlurPlaceholderImage className='' alt='image' src={carImage} width={104} height={104} />
              <div className="car-reservation__content-list">
                <div className="car-reservation__car-list-wrapper">
                  <p className="car-reservation__caption-id">Car name</p>
                  <p className="car-reservation__caption-content">Mercedez-Benz E-Class Estate</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Seats} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">4 Seats</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Door} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">4 Doors</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Compas} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">Manual</div>
                    </div>
                    <Link href="#" className="dashboard__data-link">See More</Link>
                  </div>
                </div>
                <div className="car-reservation__car-list-wrapper car-reservation__car-list-wrapper--var">
                  <p className="car-reservation__caption-id">Pick-up</p>
                  <p className="car-reservation__caption-content">King Abdulaziz International Airport - Jeddah</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">Fri, 05 Oct 22</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">10:00</div>
                    </div>
                  </div>
                </div>
                <div className="car-reservation__car-list-wrapper car-reservation__car-list-wrapper--var">
                  <p className="car-reservation__caption-id">Drop - off</p>
                  <p className="car-reservation__caption-content">Makkah Station - Mekkah</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">Mon, 8 Oct 22</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">02:40</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="car-dashboard__content-form">
          <div className="car-reservation__car-list">
            <div className="car-reservation__car-header">
              <div className="car-reservation__car-profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5" fill="white" stroke="#1CB78D" stroke-width="4" />
                </svg>
                <p className="car-reservation__caption-bold">John Doe</p>
                <p className='car-reservation__caption-id--large'>0123456789</p>
              </div>
              <div className="car-reservation__info">
                <p className="car-reservation__info-danger">Car wasn’t picked up</p>
                <a data-bs-toggle="modal" data-bs-target="#downloadModal">
                  <button type="button" className="car-reservation__top-header-btn btn btn-md btn-outline-success">
                    Download
                    <SVGIcon src={Icons.Download} width={18} height={18} color='#1CB78D' />
                  </button>
                </a>
              </div>
            </div>
            <div className="car-reservation__car-list-content">
              <BlurPlaceholderImage className='' alt='image' src={carImage} width={104} height={104} />
              <div className="car-reservation__content-list">
                <div className="car-reservation__car-list-wrapper">
                  <p className="car-reservation__caption-id">Car name</p>
                  <p className="car-reservation__caption-content">Mercedez-Benz E-Class Estate</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Seats} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">4 Seats</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Door} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">4 Doors</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <SVGIcon src={Icons.Compas} width={16} height={16} color='' />
                      <div className="car-reservation__caption-id--small">Manual</div>
                    </div>
                    <Link href="#" className="dashboard__data-link">See More</Link>
                  </div>
                </div>
                <div className="car-reservation__car-list-wrapper car-reservation__car-list-wrapper--var">
                  <p className="car-reservation__caption-id">Pick-up</p>
                  <p className="car-reservation__caption-content">King Abdulaziz International Airport - Jeddah</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">Fri, 05 Oct 22</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">10:00</div>
                    </div>
                  </div>
                </div>
                <div className="car-reservation__car-list-wrapper car-reservation__car-list-wrapper--var">
                  <p className="car-reservation__caption-id">Drop - off</p>
                  <p className="car-reservation__caption-content">Makkah Station - Mekkah</p>
                  <div className="car-reservation__car-list-wrapper--row">
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">Mon, 8 Oct 22</div>
                    </div>
                    <div className="car-reservation__ellipse"></div>
                    <div className="car-reservation__car-list-desc">
                      <div className="car-reservation__caption-id--small">02:40</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const Popup = () => {
  return (

    <div className="modal fade" id="downloadModal" tabIndex={-1} aria-labelledby="reviewLabel" aria-hidden="true">
      <div className="modal-dialog car-reservation__modal">
        <div className="modal-content car-reservation__modal-body">
          <div className="car-reservation__modal-header">
            <div>
              <h4 className="">Car wasn’t pickup</h4>
            </div>
            <button type="button" className="car-reservation__popup-btn btn-close" data-bs-dismiss="modal">
              <SVGIcon src={Icons.Cancel} width={21} height={21} color="#616161" className='car-dashboard__svg-button' />
            </button>
          </div>
          <div className="car-reservation__popup-content">
            <div className="car-reservation__radio-list">
              <div className="car-reservation__popup-radio form-check form-check-inline">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="all" />
                <label className="car-reservation__popup-wrapper" htmlFor='acRadio1'>
                  <p className="car-reservation__caption-bold">No show</p>
                  <p>The customer didn’t arrive to pick up their car</p>
                </label>
              </div>
              <div className="car-reservation__popup-radio form-check form-check-inline">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="all" />
                <label className="car-reservation__popup-wrapper" htmlFor='acRadio2'>
                  <p className="car-reservation__caption-bold">Fleet Fail</p>
                  <p>We didn’t have a car for the customercar</p>
                </label>
              </div>
              <div className="car-reservation__popup-radio form-check form-check-inline">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio3" defaultValue="all" />
                <label className="car-reservation__popup-wrapper" htmlFor='acRadio3'>
                  <p className="car-reservation__caption-bold">Other</p>
                </label>
              </div>
            </div>
            <div className="add-location__content-label">
              <label htmlFor="smookingPolicy" className="form-label goform-label">Please explain</label>
              <input type="text" placeholder='---' className="form-control goform-input goform-input__desc" id="directionLocation" aria-describedby="directionLocationHelp" />
            </div>
          </div>
          <div className='company-detail__button-list-group row'>
            <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item' data-bs-dismiss="modal">Cancel</button>
            </a>
            <Link href={"/admin_business/reservation-checkin/"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Confirm</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}