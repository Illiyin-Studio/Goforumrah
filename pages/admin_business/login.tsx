import Layout from "@/components/layout"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Images } from '@/types/enums'
import brandLogo from '@/assets/images/logo_admin_text_dark.svg'
import passIcon from '@/assets/images/icon_eye_pass.svg'


export default function Dashboard() {
  return (
    <Layout>
      <div className="admin-login">
        <div className="admin-login__header">
          <BlurPlaceholderImage className='' alt='image' src={brandLogo} width={208} height={32} />
        </div>
        <div className="container">
          <div className="admin-login__wrapper">
            <form className="admin-login__form">
              <div className="admin-login__form-header">
                <h3 className="admin-login__form-header-title">Admin Login</h3>
                <p className="admin-login__form-header-subtitle">Enter your details to get sign in to your account</p>
              </div>
              <div className="admin-login__form-group">
                <label htmlFor="username" className="form-label goform-label signup-business__form-label">Email address / Username</label>
                <input type="text" placeholder="Enter your full name" className="form-control goform-input" id="username" aria-describedby="emailHelp" />
              </div>
              <div className="admin-login__form-group">
                <label className="form-label goform-label signup-business__form-label">Password</label>
                <div className="signup-business__password-group">
                  <input type="password" placeholder="Enter your password" className="form-control goform-input" />
                  <BlurPlaceholderImage className='signup-business__pass-icon' alt='image' src={passIcon} width={20} height={20} />
                </div>
              </div>
              <div className="form-check admin-login__form-checklist">
                <input type="checkbox" placeholder="" className="form-check-input" id="rememberMe" aria-describedby="rememberMe" />
                <label htmlFor="rememberMe" className="form-check-label">Remember Me</label>
              </div>
              <button type="button" className="btn goform-button goform-button--fill-green ">Continue</button>
            </form>
          </div> 
        </div>
        <p className="admin-login__footer">All rights reserved. Copyright 2022 – GoForUmrah.com™</p>
      </div>
    </Layout>
  )
}