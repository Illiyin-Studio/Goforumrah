import React, { useState } from 'react'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import businessImage from '@/assets/images/icon_check_soft.svg'

const Sendlink = () => {
  return (
    <Layout>
      <Navbar showHelp={true} hideAuthButtons={true} />
      <div className="signup-business signup-business__verify-box">
        <div className='container signup-business__container'>
          <div className='row'>
            <div className='col'>
              <BlurPlaceholderImage className='signup-business__verify-icon' alt='image' src={businessImage} width={72} height={72} />
              <h3 className='signup-business__verify-title'>Check your inbox</h3>
              <p className='signup-business__verify-caption'>
                We just emailed instructions and a reset password link to <strong>f***********@g*****.com.</strong> <br/>
                It might take a few minutes to arrive.
              </p>
              <a href="#" className="btn signup-business__form-submit">Open your email</a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Sendlink