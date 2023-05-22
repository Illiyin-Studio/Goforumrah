import React, { useState } from 'react'
import SVGIcon from '../elements/icons'
import { Icons } from '@/types/enums'
import { getCsrfToken } from 'next-auth/react'
import useFetch from '@/hooks/useFetch'
import { UseFormRegisterReturn, useForm } from 'react-hook-form'
import { callAPI } from '@/lib/axiosHelper'

type wizardStep = 'email' | 'password'

const CreateAccountModal = () => {
  const [activeStep, setActiveStep] = useState<wizardStep>('email')
  const [isSignupSuccess, setIsSignupSuccess] = useState<boolean>(false)
  const { register, handleSubmit, formState: { errors, isLoading } } = useForm()

  const handleNextStep = () => {
    const nextSteps = {
      'email': 'password'
    }

    const nextStep = nextSteps[activeStep]
    nextStep && setActiveStep(nextStep)
  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'password': 'email'
    }

    const previousStep = previousSteps[activeStep]
    previousStep && setActiveStep(previousStep)
  }

  const handleFormSubmission = async (values) => {
    const payload = {
      type_login: 1,
      social_ids: null,
      email: values.email,
      password: values.password,
      phone: values.phone,
      status: null,
      soft_delete: 0
    }

    const { data, status, ok } = await callAPI('/customer/store', 'POST', payload)

    if (ok && status == 200) {
      setIsSignupSuccess(true)
    }
  }

  return (
    <div className="modal create-account-modal fade" id="create-account-modal" aria-hidden="true" tabIndex={-1}>
      <div className="modal-dialog modal-md">
        <div className="modal-content">
          <div className="modal-header">
            <div>
            </div>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <div className="modal-body">
            {isSignupSuccess ? (
              <div className="create-account-modal__success">
                <div className="create-account-modal__success-icon">
                  <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
                </div>
                <div>
                  <h4 className="create-account-modal__title">Salam, <br />Welcome to GoForUmrah.com!</h4>
                  <div className="create-account-modal__subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </div>
                </div>
                <div className="align-self-stretch d-flex flex-column align-items-stretch">
                  <button type="button" /* onClick={() => setIsSignupSuccess(false)} */ className="btn btn-success" data-bs-dismiss="modal">Ok, Got it</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(handleFormSubmission)}>
                {activeStep === 'email' && (
                  <>
                    <h4 className="create-account-modal__title">Create account</h4>
                    <div className="create-account-modal__subtitle">Fill in the following data to register as a travel agent.</div>

                    <div className="create-account-modal__form">
                      <div>
                        <label className="form-label">Agency Name</label>
                        <input {...register('name', { required: true })} type="text" placeholder="Enter your agency name" className="form-control" />
                      </div>
                      <div>
                        <label className="form-label">Email Address</label>
                        <input {...register('email', { required: true })} type="email" placeholder="Enter your email here" className="form-control" />
                      </div>
                      <div>
                        <label className="form-label">Phone Number</label>
                        <div className="input-group goform-dropdown-phone">
                          <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                          <ul className="dropdown-menu">
                            <li><a className="dropdown-item" href="#">+974</a></li>
                            <li><a className="dropdown-item" href="#">+971</a></li>
                          </ul>
                          <input {...register('phone', { required: true })} type="text" placeholder='(888) 888-8888' className="form-control" aria-label="Phone Number" />
                        </div>
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="button" onClick={handleNextStep} className="btn btn-success">Continue</button>
                      </div>
                    </div>
                  </>
                )}
                {activeStep === 'password' && (
                  <>
                    <h4 className="create-account-modal__title">Create password</h4>
                    <div className="create-account-modal__subtitle">Use a minimum of 10 characters, including uppercase letters, lowercase letters and numbers.</div>

                    <div className="create-account-modal__form">
                      <div>
                        <label className="form-label">Password</label>
                        <PasswordField value={''} onChange={() => { }} placeholder="Enter your password" register={register('password', { required: true })} />
                      </div>
                      <div>
                        <label className="form-label">Confirm Password</label>
                        <PasswordField value={''} onChange={() => { }} placeholder="Repeat your password" register={register('confirmPassword', { required: true })} />
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="submit" className="btn btn-success">Create Account</button>
                      </div>
                    </div>
                  </>
                )}
              </form>
            )}
            {!isSignupSuccess && (
              <div className="create-account-modal__footer">By signing in or creating an account, you agree with our <a href="#">Terms & conditions</a> and <a href="#">Privacy statement</a></div>
            )}
          </div>
        </div>
      </div>
    </div >
  )
}

interface PasswordFieldProps {
  value: any
  onChange: () => void
  placeholder: string
  register: UseFormRegisterReturn
}

const PasswordField = (props: PasswordFieldProps) => {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <div className="form-control-wrapper">
      <div onClick={() => setOpen(prevState => !prevState)} className="form-control-icon">
        <SVGIcon src={open ? Icons.Eye /* Icons.EyeSlash */ : Icons.Eye} width={20} height={20} />
      </div>
      <input {...props.register} type={open ? 'text' : 'password'} placeholder={props.placeholder} /* value={props.value} onChange={props.onChange} */ className="form-control" />
    </div>
  )
}

export async function getServerSideProps(context) {
  const csrfToken = await getCsrfToken(context)
  console.log(csrfToken);

  return {
    props: {
      csrfToken: await getCsrfToken(context),
    },
  };
}

export default CreateAccountModal