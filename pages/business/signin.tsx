import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import businessImage from '@/assets/images/business_login_img.jpg'
import { BlurPlaceholderImage } from '@/components/elements/images'

const Signin = () => {
  return (
    <Layout>
      <Navbar showHelp={true} hideAuthButtons={true} />
      <div className="signup-business">
        <div className='container signup-business__container'>
          <div className='row'>
            <div className='col-lg-6 col-lg-offset-6 col-md-12 signup-business__left'>
              <div className='signup-business__left-content'>
                <h1 className='signup-business__left-heading'>Sign in to manage your property</h1>
                <p className='signup-business__left-subheading'>Create an account to list and manage your property.</p>
                <div className='signup-business__form'>
                  <label htmlFor="exampleFirstName" className="form-label signup-business__form-label">Email Address</label>
                  <input type="email" placeholder='Enter your email address' className="form-control signup-business__form-control" id="exampleFirstName" aria-describedby="firstnameHelp" />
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

export default Signin
