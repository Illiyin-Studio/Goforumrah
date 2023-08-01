import React, { useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import businessImage from '@/assets/images/business_login_img.jpg'
import { BlurPlaceholderImage } from '@/components/elements/images'
import passIcon from '@/assets/images/icon_eye_pass.svg'

type wizardStep = 'email' | 'password'

const wizardData: {
  [step: string]: {
    title: string
    description: string
  }
} = {
  'email': {
    title: 'Sign in to manage your property',
    description: 'Sign in to your account to list and manage your property.'
  },
  'password': {
    title: 'Enter your password',
    description: 'Enter your password for '
  },
}

const Signin = () => {
  const [activeStep, setActiveStep] = useState<wizardStep>('email')

  const handleNextStep = () => {
    const nextSteps = {
      'email': 'password',
    }

    const nextStep = nextSteps[activeStep]
    nextStep && setActiveStep(nextStep)
  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'password': 'email',
    }

    const previousStep = previousSteps[activeStep]
    previousStep && setActiveStep(previousStep)
  }

  return (
    <Layout>
      <Navbar showHelp={true} hideAuthButtons={true} />
      <div className="signup-business">
        <div className='container signup-business__container'>
          <div className='row h-100'>
            <div className='col-lg-6 col-lg-offset-6 col-md-12 signup-business__left'>
              <div className='signup-business__left-content'>
                <h1 className='signup-business__left-heading'>{wizardData[activeStep].title}</h1>
                <p className='signup-business__left-subheading'>{wizardData[activeStep].description} {activeStep === 'password' && (<strong>{'fahmiauliyarohman@gmail.com'}</strong>)}</p>
                <form className='signup-business__form'>
                  {activeStep === 'email' && (
                    <>
                      <label htmlFor="emailAddress" className="form-label goform-label signup-business__form-label">Email address</label>
                      <input type="email" placeholder="Enter your email address" className="form-control goform-input signup-business__form-control" id="emailAddress" aria-describedby="emailHelp" />
                    </>
                  )}

                  {activeStep === 'password' && (
                    <>
                      <label className="form-label goform-label signup-business__form-label">Password</label>
                      <div className="signup-business__password-group">
                        <input type="password" placeholder="Enter your password" className="form-control goform-input signup-business__form-control" />
                        <BlurPlaceholderImage className='signup-business__pass-icon' alt='image' src={passIcon} width={26} height={26} />
                      </div>
                      <p className='signup-business__single-link'><Link href='/business/forgot-password'>Forgot Password?</Link></p>
                    </>
                  )}

                  {activeStep !== 'password' && (
                    <button onClick={handleNextStep} type="button" className="btn goform-button goform-button--fill-green signup-business__form-submit" >Continue</button>
                  )}

                  {activeStep === 'password' && (
                    <Link href='/business/hotel/dashboard/' className="btn goform-button goform-button--fill-green signup-business__form-submit">Login</Link>
                  )}
                </form>
                {activeStep === 'email' && (
                  <Link href='/business/signup' className='btn goform-button goform-button--outline-green signup-business__form-button'>Create your partner account</Link>
                )}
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
