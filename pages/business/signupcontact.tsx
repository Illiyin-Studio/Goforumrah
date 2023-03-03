import Layout from '@/components/layout'
import React from 'react'
import businessImage from '@/assets/images/business_login_img.jpg'
import businessInfo from '@/assets/images/alert_info.svg'
import businessBack from '@/assets/images/arrow_left_green.svg'
import { BlurPlaceholderImage } from '@/components/elements/images'

const Signupcontact = () => {
  return (
    <Layout footer={false}>
      <div className="signup-business">
        <div className='container signup-business__container'>
          <div className='row'>
            <div className='col-lg-6 col-lg-offset-6 col-md-12 signup-business__left'>
              <div className='signup-business__left-content'>
                <div className='signup-business__nav'>
                  <a className='signup-business__nav-link' href='#'>
                    <BlurPlaceholderImage className='signup-business__form-alert-image' alt='image' src={businessBack} width={20} height={20} />
                    Back
                  </a>
                </div>
                <h1 className='signup-business__left-heading'>Contact details</h1>
                <p className='signup-business__left-subheading'>Create your partner account create an account to list and manage your property</p>
                <div className='signup-business__form'>
                  <label htmlFor="exampleFirstName" className="form-label signup-business__form-label">First name</label>
                  <input type="text" placeholder='Enter your first name' className="form-control signup-business__form-control" id="exampleFirstName" aria-describedby="firstnameHelp" />
                  <label htmlFor="exampleLastName" className="form-label signup-business__form-label">Last name</label>
                  <input type="text" placeholder='Enter your last name' className="form-control signup-business__form-control" id="exampleLastName" aria-describedby="lastnameHelp" />
                  <label htmlFor="userName" className="form-label signup-business__form-label">Username</label>
                  <input type="text" placeholder='Enter your username' className="form-control signup-business__form-control" id="exampleLastName" aria-describedby="lastnameHelp" />
                  <label htmlFor="userName" className="form-label signup-business__form-label">Phone number</label>
                  <div className="input-group signup-business__form-dropdown">
                    <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                    <ul className="dropdown-menu">
                      <li><a className="dropdown-item" href="#">+974</a></li>
                      <li><a className="dropdown-item" href="#">+971</a></li>
                    </ul>
                    <input type="text" placeholder='(888) 888-8888' className="form-control" aria-label="Phone Number" />
                  </div>
                  <div className='signup-business__form-alert'>
                    <BlurPlaceholderImage className='signup-business__form-alert-image' alt='image' src={businessInfo} width={28} height={28} />
                    <p>We'll text a two-factor authentication code to this number when you sign in.</p>
                  </div>
                  <button type="submit" className="btn signup-business__form-submit" id="submitForm">Continue</button>
                </div>
                <p className='signup-business__left-info'>By signing in or creating an account, you agree with our <a>Terms & conditions</a> and <a>Privacy statement</a></p>
              </div>
              <div className='signup-business__left-footer'>
                <p>All rights reserved. Copyright 2022 – GoForUmrah.com™</p>
              </div>
            </div>
          </div>
        </div>
        <BlurPlaceholderImage className='signup-business__image' alt='image' src={businessImage} width={2100} height={2460} />
      </div>
    </Layout>
  )
}

export default Signupcontact
