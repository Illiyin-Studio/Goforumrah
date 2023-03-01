import Layout from '@/components/layout'
import React from 'react'
import businessImage from '@/assets/images/business_login_img.jpg'
import { BlurPlaceholderImage } from '@/components/elements/images'

const Signup = () => {
  return (
    <Layout footer={false}>
      <div className="signup-business">
        <div className='container signup-business__container'>
          <div className='row'>
            <div className='col-xl-offset-6 col-xl-6 col-lg-5 col-lg-offset-7 signup-business__left'>
              <div className='signup-business__left-content'>
                <h1 className='signup-business__left-heading'>Create your partner account</h1>
                <p className='signup-business__left-subheading'>Create an account to list and manage your property.</p>
                <form className='signup-business__form'>
                  <label htmlFor="exampleInputEmail1" className="form-label signup-business__form-label">Email address</label>
                  <input type="email" className="form-control signup-business__form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                  <input type="submit" className="btn signup-business__form-submit" id="submitForm" />
                </form>
                <a href='#' className='btn signup-business__form-button'>Login</a>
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

export default Signup