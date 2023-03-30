import React, { useState } from 'react'
import Link from 'next/link'
import { Icons } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Layout from '@/components/layout'
import businessImage from '@/assets/images/business_login_img.jpg'
import passIcon from '@/assets/images/icon_eye_pass.svg'
import Navbar from '@/components/layout/navbar'
import SVGIcon from '@/components/elements/icons'
import VerifyAccount from '@/components/pages/business/auth/verifyAccount'
import businessInfo from '@/assets/images/alert_info.svg'

type wizardStep = 'email' | 'contact' | 'password'

const wizardData: {
  [step: string]: {
    title: string
    description: string
  }
} = {
  'email': {
    title: 'Create your partner account',
    description: 'Create an account to list and manage your property.'
  },
  'contact': {
    title: 'Contact details',
    description: 'Create your partner account create an account to list and manage your property'
  },
  'password': {
    title: 'Create password',
    description: 'Use a minimum of 10 characters, including uppercase letters, lowercase letters and numbers.'
  },
}

const Signup = () => {
  const [activeStep, setActiveStep] = useState<wizardStep>('email')
  const [isSignupSuccess, setIsSignupSuccess] = useState<boolean>(false)

  const handleNextStep = () => {
    const nextSteps = {
      'email': 'contact',
      'contact': 'password'
    }

    const nextStep = nextSteps[activeStep]
    nextStep && setActiveStep(nextStep)
  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'password': 'contact',
      'contact': 'email'
    }

    const previousStep = previousSteps[activeStep]
    previousStep && setActiveStep(previousStep)
  }

  const handleFormSubmission = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setIsSignupSuccess(true)
  }

  return (
    <Layout>
      <Navbar showHelp={true} hideAuthButtons={true} />
      {isSignupSuccess
        ? (
          <VerifyAccount />
        ) : (
          <div className="signup-business">
            <div className='container signup-business__container'>
              <div className='row h-100'>
                <div className='col-lg-6 col-lg-offset-6 col-md-12 signup-business__left'>
                  <div className='signup-business__left-content'>
                    {activeStep !== 'email' && (
                      <div className='signup-business__nav'>
                        <a onClick={handlePreviousStep} type="button" className='signup-business__nav-link'>
                          <SVGIcon src={Icons.ArrowLeft} width={24} height={24} className="signup-business__nav-image" />
                          Back
                        </a>
                      </div>
                    )}
                    <h1 className='signup-business__left-heading'>{wizardData[activeStep].title}</h1>
                    <p className='signup-business__left-subheading'>{wizardData[activeStep].description}</p>
                    <form className='signup-business__form' onSubmit={handleFormSubmission}>
                      {activeStep === 'email' && (
                        <>
                          <label htmlFor="emailAddress" className="form-label goform-label signup-business__form-label">Email address</label>
                          <input type="email" placeholder="Enter your email address" className="form-control goform-input signup-business__form-control" id="emailAddress" aria-describedby="emailHelp" />
                        </>
                      )}

                      {activeStep === 'contact' && (
                        <>
                          <label htmlFor="exampleFirstName" className="form-label goform-label signup-business__form-label">First name</label>
                          <input type="text" placeholder='Enter your first name' className="form-control goform-input signup-business__form-control" id="exampleFirstName" aria-describedby="firstnameHelp" />
                          <label htmlFor="exampleLastName" className="form-label goform-label signup-business__form-label">Last name</label>
                          <input type="text" placeholder='Enter your last name' className="form-control goform-input signup-business__form-control" id="exampleLastName" aria-describedby="lastnameHelp" />
                          <label htmlFor="userName" className="form-label goform-label signup-business__form-label">Username</label>
                          <input type="text" placeholder='Enter your username' className="form-control goform-input signup-business__form-control" id="exampleLastName" aria-describedby="lastnameHelp" />
                          <label htmlFor="userName" className="form-label goform-label signup-business__form-label">Phone number</label>
                          <div className="input-group goform-dropdown-phone signup-business__form-dropdown">
                            <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                            <ul className="dropdown-menu">
                              <li><a className="dropdown-item" href="#">+974</a></li>
                              <li><a className="dropdown-item" href="#">+971</a></li>
                            </ul>
                            <input type="text" placeholder='(888) 888-8888' className="form-control" aria-label="Phone Number" />
                          </div>
                          <div className='goform-alert signup-business__form-alert'>
                            <BlurPlaceholderImage className='goform-alert-image signup-business__form-alert-image' alt='image' src={businessInfo} width={28} height={28} />
                            <p>We'll text a two-factor authentication code to this number when you sign in.</p>
                          </div>
                        </>
                      )}

                      {activeStep === 'password' && (
                        <>
                          <label className="form-label goform-label signup-business__form-label">Password</label>
                          <div className="signup-business__password-group">
                            <input type="password" placeholder="Enter your password" className="form-control goform-input signup-business__form-control" />
                            <BlurPlaceholderImage className='signup-business__pass-icon' alt='image' src={passIcon} width={26} height={26} />
                          </div>
                          <label className="form-label goform-label signup-business__form-label">Confirm Password</label>
                          <div className="signup-business__password-group">
                            <input type="password" placeholder="Enter your confirm password" className="form-control goform-input signup-business__form-control" />
                            <BlurPlaceholderImage className='signup-business__pass-icon' alt='image' src={passIcon} width={26} height={26} />
                          </div>
                        </>
                      )}

                      {activeStep !== 'password' && (
                        <button onClick={handleNextStep} type="button" className="btn goform-button goform-button--fill-green signup-business__form-submit" >Continue</button>
                      )}

                      {activeStep === 'password' && (
                        <button type="submit" className="btn goform-button goform-button--fill-green signup-business__form-submit">Create account</button>
                      )}
                    </form>
                    {activeStep === 'email' && (
                      <Link href='/business/signin' className='btn goform-button goform-button--outline-green signup-business__form-button'>Login</Link>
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
        )}
    </Layout>
  )
}

export default Signup