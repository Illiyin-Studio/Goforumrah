import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'

export default function ReviewLocation() {
  return (
    <Layout>
      <div className="add-location">
        <Navbar showHelp={false} hideAuthButtons={true} lightMode={true} showNotification={true} loggedIn={true} />
        <HeaderLocation />
        <div className="container">
          <div className='add-location__content-container'>
            <ContentReview />
          </div>
        </div>
      </div>
      <Popup />
      <Popupp />
    </Layout>
  )
};

const HeaderLocation = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            <h4 className='car-dashboard__content-title-heading'>Location Management</h4>
          </Link>
        </div>
      </div>
    </header>
  )
}

const ContentReview = () => {
  return (
    <div className="row ">
      <div className="company-detail__content-form col-xl-9 col-lg-9 col-md-9 col-sm-12">
        <div className='goform-group row'>
          <div className='col-xl-5 col-lg-5 col-md-5 col-sm-5 company-detail__content-label'>
            <label htmlFor="locationName" className="form-label goform-label">Location name</label>
            <input type="text" placeholder='Enter your location' className="form-control goform-input" id="locationName" aria-describedby="locationNameHelp" />
          </div>
          <div className="col-xl-7 col-lg-7 col-md-7 col-sm-7"></div>
          <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
            <label htmlFor="addressLine" className="form-label goform-label">Address line</label>
            <input type="text" placeholder='Ex : Corniche Street, Al Shatie District' className="form-control goform-input" id="addressLine" aria-describedby="addressLineHelp" />
          </div>
          <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
            <label htmlFor="city" className="form-label goform-label">City</label>
            <input type="text" placeholder='Enter your city' className="form-control goform-input" id="city" aria-describedby="cityHelp" />
          </div>
          <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
            <label htmlFor="Passcode" className="form-label goform-label">Passcode</label>
            <input type="text" placeholder='Enter the number' className="form-control goform-input" id="passcode" aria-describedby="passcodeHelp" />
          </div>
          <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 company-detail__content-label'>
            <label htmlFor="city" className="form-label goform-label">City</label>
            <input type="text" placeholder='Enter your city' className="form-control goform-input" id="city" aria-describedby="cityHelp" />
          </div>
        </div>
        <div className="add-location__map">
          <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d475323.9790895042!2d39.2111492!3d21.450123!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d01fb1137e59%3A0xe059579737b118db!2sJeddah%20Arab%20Saudi!5e0!3m2!1sid!2sid!4v1686900578131!5m2!1sid!2sid" width="787" height="285" loading="lazy"></iframe>
        </div>
      </div>
      <div className="col-xl-3 col-lg-3 col-md-3 col-sm-12">
        <div className='add-location__button-list-group'>
          <a href={"#"}>
            <button type='button' className='btn btn-success btn-md w-100'>Submit Change</button>
          </a>
          <a href={"#"}>
            <button type='button' className='btn btn-outline-success btn-md w-100'>Save Change as Draft</button>
          </a>
          <a data-bs-toggle="modal" data-bs-target="#downloadModal">
            <button type='button' className='add-location__button-delete btn btn-outline-danger btn-md w-100'>Delete Location</button>
          </a>
        </div>
      </div>
    </div>
  )
}

const Popup = () => {
  return (
    <div className="company-detail__popup" id='popup'>
      <div className="company-detail__popup-form">
        <div className="company-detail__popup-form-content">
          <SVGIcon src={Icons.CircleCancel} width={72} height={72} color="#FFF9F9" className='goform-close' />
          <div className="company-detail__popup-content">
            <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Delete this location</h3>
            <p className="company-detail__content-caption--popup">As soon as you hit ‘Delete’ it will dissapear from marketplace and from your account</p>
          </div>
        </div>
        <div className='company-detail__button-list-group row'>
          <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
            <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
          </a>
          <Link href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
            <button type='button' className='button goform-button goform-button--fill-red goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Delete</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

const Popupp = () => {
  return (
    <div className="modal fade" id="downloadModal" tabIndex={-1} aria-labelledby="reviewLabel" aria-hidden="true">
      <div className="modal-dialog add-location__modal">
        <div className="modal-content add-location__modal-body">
          <div className="add-location__popup-form-content">
            <SVGIcon src={Icons.CircleCancel} width={72} height={72} color="#FFF9F9" className='goform-close' />
            <div className="add-location__popup-content">
              <h3 className="add-location__popup-form-title ">Delete this location</h3>
              <p className="company-detail__content-caption--popup">As soon as you hit ‘Delete’ it will dissapear from marketplace and from your account</p>
            </div>
          </div>
          <div className='company-detail__button-list-group row'>
            <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item' data-bs-dismiss="modal">Cancel</button>
            </a>
            <Link href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' className='button goform-button goform-button--fill-red goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Delete</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}