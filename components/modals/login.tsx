import React, { useState } from 'react'
import SVGIcon from '../elements/icons'
import { Icons } from '@/types/enums'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { UseFormRegisterReturn, useForm } from 'react-hook-form'
import { signIn, useSession } from 'next-auth/react'

type wizardStep = 'email' | 'password' | 'forgot' | 'emailAgent' | 'passwordAgent'

const LoginModal = () => {
  const router = useRouter()
  const [activeStep, setActiveStep] = useState<wizardStep>('email')
  const [isSigninSuccess, setIsSigninSuccess] = useState<boolean>(false)
  const [isTravelAgent, setIsTravelAgent] = useState<boolean>(false)
  const { register, handleSubmit, reset, formState, getValues, getFieldState } = useForm()

  const handleNextStep = () => {
    const nextSteps = {
      'email': 'password'
    }

    const { invalid } = getFieldState('email')
    const { email } = getValues()

    const nextStep = nextSteps[activeStep]
    if (nextStep && email && !invalid) setActiveStep(nextStep)
  }
  const handleNextStepAgent = () => {
    const nextSteps = {
      'emailAgent': 'password'
    }

    const nextStep = nextSteps[activeStep]
    nextStep && setActiveStep(nextStep)
  }

  const handleTravelAgent = () => {
    setIsTravelAgent(true)

  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'password': 'email'
    }

    const previousStep = previousSteps[activeStep]
    previousStep && setActiveStep(previousStep)
  }

  const handleLogin = async (values) => {
    const { error, ok, status } = await signIn('credentials', {
      ...values,
      redirect: false
    })

    if (ok && status == 200) {
      reset()
      setIsSigninSuccess(true)
    }
  }

  return (
    <div className="modal login-modal fade" id="login-modal" aria-hidden="true" tabIndex={-1}>
      <div className="modal-dialog modal-md">
        <div className="modal-content">
          <div className="modal-header">
            <div className="flex-grow-1 text-center text-neutral-primary fs-lg fw-bold">
              {activeStep === 'email' && 'Sign in or create an account'}
              {activeStep === 'emailAgent' && 'Sign in or create an account'}
            </div>
            <button
              type="button"
              onClick={() => setTimeout(() => {
                !isSigninSuccess && setActiveStep('email')
              }, 300)}
              className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <div className="modal-body">
            {isSigninSuccess ? (
              <div className="login-modal__success">
                <div className="login-modal__success-icon">
                  <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
                </div>
                <div>
                  <h4 className="login-modal__title">Salam, Welcome to GoForUmrah.com!</h4>
                  <div className="login-modal__subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </div>
                </div>
                <div className="align-self-stretch d-flex flex-column align-items-stretch">
                  <button type="button" onClick={() => setTimeout(() => {
                    setActiveStep('email')
                    setIsSigninSuccess(false)
                  }, 300)} data-bs-dismiss="modal" className="btn btn-success">Ok, Got it</button>
                </div>
              </div>
              // <div className="login-modal__success">
              //   <div className="login-modal__success-icon">
              //     <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
              //   </div>
              //   <div>
              //     <h4 className="login-modal__title">Check your inbox</h4>
              //     <div className="login-modal__subtitle">We've just emailed a verification link to <span className="fw-bold">{(getValues()).email}</span>. Once it arrives, it will be valid for 10 minutes.</div>
              //   </div>
              //   <div className="align-self-stretch d-flex flex-column align-items-stretch">
              //     <button type="button" onClick={() => {
              //       setActiveStep('email')
              //       setIsSigninSuccess(false)
              //     }} className="btn btn-outline-success">Back to sign-in</button>
              //   </div>
              // </div>
            ) : (
              <form onSubmit={handleSubmit(handleLogin)}>
                {activeStep === 'email' && (
                  <>
                    <h4 className="login-modal__title">Welcome to <span className="text-green-01">GoForUmrah</span></h4>
                    <div className="login-modal__subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.</div>

                    <div className="login-modal__form">
                      <div>
                        <label className="form-label">Email Address</label>
                        <input {...register('email', { required: true })} type="email" placeholder="Enter your email here" className="form-control" />
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="button" onClick={handleNextStep} className="btn btn-success">Continue</button>
                      </div>
                      <div className="login-modal__cta-link">
                        <a type="button" onClick={() => setActiveStep('emailAgent')} className="link link-green-01">I’m a Travel Agency</a>
                      </div>
                      <div className="login-modal__or-divider">or use one of these options</div>
                      <div className="login-modal__login-options">
                        <button type="button" className="btn btn-outline-neutral-primary">
                          <SVGIcon src={Icons.GoogleColored} width={20} height={20} />
                          <span>Continue with Google</span>
                        </button>
                        <button type="button" className="btn btn-outline-neutral-primary">
                          <SVGIcon src={Icons.FacebookColored} width={20} height={20} />
                          <span>Continue with Facebook</span>
                        </button>
                        <button type="button" className="btn btn-outline-neutral-primary">
                          <SVGIcon src={Icons.Phone} width={20} height={20} />
                          <span>Continue with Phone Number</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
                {activeStep === 'emailAgent' && (
                  <>
                    <h4 className="login-modal__title">Welcome to <span className="text-green-01">GoForUmrah Agent</span></h4>
                    <div className="login-modal__subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.</div>

                    <div className="login-modal__form">
                      <div>
                        <label className="form-label">Email Address</label>
                        <input type="email" placeholder="Enter your email here" className="form-control" />
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="button" onClick={handleNextStepAgent} className="btn btn-success">Continue</button>
                      </div>
                    </div>
                    <div className="login-modal__cta-link">
                      <a type="button" onClick={() => setActiveStep('email')} className="link link-green-01">I’m a Customer</a>
                    </div>
                    <div className="login-modal__cta-link">
                      <a type="button" onClick={() => setActiveStep('emailAgent')} className="link link-green-01">I’m a Travel Agency</a>
                    </div>
                    <div className="login-modal__or-divider">or use one of these options</div>
                    <div className="login-modal__login-options">
                      <button type="button" className="btn btn-outline-neutral-primary">
                        <SVGIcon src={Icons.GoogleColored} width={20} height={20} />
                        <span>Continue with Google</span>
                      </button>
                      <button type="button" className="btn btn-outline-neutral-primary">
                        <SVGIcon src={Icons.FacebookColored} width={20} height={20} />
                        <span>Continue with Facebook</span>
                      </button>
                      <button type="button" className="btn btn-outline-neutral-primary">
                        <SVGIcon src={Icons.Phone} width={20} height={20} />
                        <span>Continue with Phone Number</span>
                      </button>
                    </div>
                  </>
                )}
                {activeStep === 'emailAgent' && (
                  <>
                    <h4 className="login-modal__title">Welcome to <span className="text-green-01">GoForUmrah Agent</span></h4>
                    <div className="login-modal__subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.</div>

                    <div className="login-modal__form">
                      <div>
                        <label className="form-label">Email Address</label>
                        <input type="email" placeholder="Enter your email here" className="form-control" />
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="button" onClick={handleNextStepAgent} className="btn btn-success">Continue</button>
                      </div>
                    </div>
                    <div className="login-modal__cta-link">
                      <a type="button" onClick={() => setActiveStep('email')} className="link link-green-01">I’m a Customer</a>
                    </div>
                    <div className="login-modal__or-divider">or use one of these options</div>
                    <div className="login-modal__login-options">
                      <button type="button" className="btn btn-outline-neutral-primary">
                        <SVGIcon src={Icons.GoogleColored} width={20} height={20} />
                        <span>Continue with Google</span>
                      </button>
                      <button type="button" className="btn btn-outline-neutral-primary">
                        <SVGIcon src={Icons.FacebookColored} width={20} height={20} />
                        <span>Continue with Facebook</span>
                      </button>
                      <button type="button" className="btn btn-outline-neutral-primary">
                        <SVGIcon src={Icons.Phone} width={20} height={20} />
                        <span>Continue with Phone Number</span>
                      </button>
                    </div>
                  </>
                )}
                {activeStep === 'password' && (
                  <>
                    <h4 className="login-modal__title">Enter your password</h4>
                    <div className="login-modal__subtitle">Please enter your GoForUmrah.com password for <span className="fw-bold">{(getValues()).email}</span>.</div>

                    <div className="login-modal__form">
                      <div>
                        <label className="form-label">Password</label>
                        <PasswordField value={''} onChange={() => { }} placeholder="Enter your password" register={register('password', { required: true })} />
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="submit" className="btn btn-success">Log In</button>
                      </div>
                    </div>
                    <div className="login-modal__or-divider">or use one of these options</div>
                    <div className="login-modal__login-options">
                      <button type="button" className="btn btn-outline-success">Sign in with a verification link</button>
                    </div>
                    <div className="login-modal__cta-link">
                      <a type="button" onClick={() => setActiveStep('forgot')} className="link link-green-01">Forgotten your password?</a>
                    </div>
                  </>
                )}
                {activeStep === 'forgot' && (
                  <>
                    <h4 className="login-modal__title">Forgotten your password?</h4>
                    <div className="login-modal__subtitle">No problem! We'll send you a link to reset it. Please enter the email address you use to sign in to GoForUmrah.com.</div>

                    <div className="login-modal__form">
                      <div>
                        <label className="form-label">Email Address</label>
                        <input type="email" placeholder="Enter your email here" className="form-control" />
                      </div>
                      <div className="d-flex flex-column align-items-stretch">
                        <button type="button" className="btn btn-success">Send reset link</button>
                      </div>
                    </div>
                  </>
                )}
              </form>
            )}
            {!isSigninSuccess && (
              <div className="login-modal__footer">By signing in or creating an account, you agree with our <a href="#">Terms & conditions</a> and <a href="#">Privacy statement</a></div>
            )}
          </div>
        </div>
      </div>
    </div>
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

export default LoginModal