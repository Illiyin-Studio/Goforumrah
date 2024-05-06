import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import UserLayout from '@/components/user/layout'
import React, { useEffect, useState, useRef } from 'react'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import Sidebar from '@/components/user/account/sidebar'
import Link from 'next/link'
import { callAPI } from '@/lib/axiosHelper'
import { useRouter } from 'next/router'
import { signOut, useSession } from 'next-auth/react';
import LoadingOverlay from '@/components/loadingOverlay'
import * as bootstrap from 'bootstrap';

const AccountSecurity = () => {
  const { data: session, status } = useSession()
  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>()
  const modalSignoutRef = useRef(null);
  const modalResetPasswordRef = useRef(null);

  const showSuccess = () => {
    if (typeof window !== 'undefined') {
      import('bootstrap').then((bootstrap) => {
        const successModal = document.getElementById('SuccessSignout');

        if (successModal) {
          const toast = new bootstrap.Modal(successModal);
          toast.show();
        }
      });
    }
  };

  useEffect(() => {
    setLoading(true)

    if (!(status === 'authenticated') || !session) return

    setLoading(false)
  }, [status])

  const removeActiveSession = async () => {
    setLoading(true)

    const payload = {
      id_customer: session.user.id
    }

    const { ok, status, error } = await callAPI('/customer/remove-active-session', 'POST', payload, true)

    if (ok) {
      showSuccess();
    } else {
      setError(error || 'Unknown error')
    }

    setLoading(false)
  }

  const permanentDelete = async () => {
    setLoading(true)
    const payload = {
      id_customer: session.user.id
    }
    const { ok, status, error } = await callAPI('/customer/permanent-delete', 'POST', payload, true)
    if (ok) {
      // If successful, navigate to the root route
      signOut({ redirect: true, callbackUrl: '/' })
    } else {
      setError(error || 'Unknown error')
    }
    setLoading(false)
  }

  const showSuccessResetPassword = () => {
    if (typeof window !== 'undefined') {
      import('bootstrap').then((bootstrap) => {
        const successModal = document.getElementById('SuccessResetPassword');
        if (successModal) {
          const toast = new bootstrap.Modal(successModal);
          toast.show();
        }
      });
    }
  };
  const handleResetPassword = async () => {
    setLoading(true)
    const payload = {
      email: session.user.email
    }
    const { ok, status, error } = await callAPI('/customer/forgot-password/request', 'POST', payload, true)
    if (ok) {
      showSuccessResetPassword();
    } else {
      setError(error || 'Unknown error')
    }
    setLoading(false)    
  }

  return (
    <Layout>
      <Navbar showCurrency={true} />
      <UserLayout hideSidebar={true} header={{ title: 'Account Settings', url: '/user/account' }}>
        <div className="search-hotel__wrapper" style={{ padding: 0 }}>
          <Sidebar activeMenu='security' />
          {loading ? (
            <LoadingOverlay />
          ) : (
            <form className="search-hotel__content">
              <div className="manage-account__card">
                <div className="manage-account__header">
                  <h5>Security settings</h5>
                  <p className="manage-account__card-header-desc">Add or remove payment methods securely to make it easier when you order.</p>
                </div>
                <div>
                  <div className="manage-account__security">
                    <div className="manage-account__security-text">
                      <p className="manage-account__security-text-title">Password</p>
                      <p className="manage-account__security-text-desc">Reset your password regularly to keep your account secure</p>
                    </div>
                    <Link href="#" onClick={(e) => {e.preventDefault(); }} data-bs-toggle="modal" data-bs-target="#ResetPassword" className="text-end manage-account__security-link">Reset password</Link>
                  </div>
                  <div className="manage-account__security">
                    <div className="manage-account__security-text">
                      <p className="manage-account__security-text-title">Active session</p>
                      <p className="manage-account__security-text-desc">You will sign you out from all devices except this one. This can take up to 10 minutes</p>
                    </div>
                    <a type='button' onClick={(e) => {e.preventDefault(); }} data-bs-toggle="modal" data-bs-target="#ConfirmSignout" className="text-end manage-account__security-link">Sign out all account</a>
                  </div>
                  <div className="manage-account__security">
                    <div className="manage-account__security-text">
                      <p className="manage-account__security-text-title">Delete account</p>
                      <p className="manage-account__security-text-desc">Permanently delete your GoForUmrah account</p>
                    </div>
                    <Link href="#" data-bs-toggle="modal" data-bs-target="#DeleteAccountModal" className="text-end manage-account__security-link--delete">Delete account</Link>
                  </div>
                </div>
                {error && (
                  <div className="d-flex flex-column align-items-stretch text-danger-main">
                    {error}
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </UserLayout>
      <Footer />

      <div className="modal fade" id="DeleteAccountModal" tabIndex={-1} aria-labelledby="DeleteAccountModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal manage-account__modal">
          <div className="modal-content manage-account__modal-content">
            <div className="manage-account__modal-wrapper">
              <SVGIcon src={Icons.CircleCancel} width={72} height={72} color="#FFF9F9" className='goform-close' />
              <div className="manage-account__modal-text">
                <h3>Do you want to proceed the deleting account</h3>
                <p className='manage-account__modal-caption'>Once your delete, it will permanently delete your account</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
              </div>
              <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                <button type='button' onClick={() => permanentDelete()} data-bs-dismiss="modal" className='button goform-button goform-button--fill-red goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="ResetPassword" tabIndex={-1} aria-labelledby="ResetPasswordLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal manage-account__modal">
          <div className="modal-content manage-account__modal-content">
            <div className="manage-account__modal-wrapper">
              <SVGIcon src={Icons.ShieldCheck} width={72} height={72} color="#1cb78d" className='goform-icon-account-security' />
              <div className="manage-account__modal-text">
                <h3>Are you sure you want to Reset Password?</h3>
                <p className='manage-account__modal-caption'>This action will sent you an email to reset your password.</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
              </div>
              <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                <button type='button' onClick={() => handleResetPassword()} data-bs-dismiss="modal" className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Confirm</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="SuccessResetPassword" tabIndex={-1} aria-labelledby="SuccessResetPasswordLabel" aria-hidden="true" ref={modalResetPasswordRef}>
        <div className="modal-dialog cancelation__modal manage-account__modal">
          <div className="modal-content manage-account__modal-content">
            <div className="manage-account__modal-wrapper">
              <SVGIcon src={Icons.CircleCheckLarge} width={72} height={72} color="#FFF9F9" className='goform-close' />
              <div className="manage-account__modal-text">
                <h3>Success! Please Check Your Email to Reset Password</h3>
              </div>
            </div>
            <div className='row'>
              <button type='button' onClick={(e) => e.preventDefault()} data-bs-dismiss="modal" className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>OK</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="ConfirmSignout" tabIndex={-1} aria-labelledby="ConfirmSignoutLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal manage-account__modal">
          <div className="modal-content manage-account__modal-content">
            <div className="manage-account__modal-wrapper">
              <SVGIcon src={Icons.CircleCancel} width={72} height={72} color="#FFF9F9" className='goform-close' />
              <div className="manage-account__modal-text">
                <h3>Are you sure you want to sign out from all devices?</h3>
                <p className='manage-account__modal-caption'>This action will log you out from all active sessions on all devices. You will need to sign in again to access your account.</p>
              </div>
            </div>
            <div className='row'>
              <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
              </div>
              <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                <button type='button' onClick={() => removeActiveSession()} data-bs-dismiss="modal" className='button goform-button goform-button--fill-red goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Confirm</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="SuccessSignout" tabIndex={-1} aria-labelledby="SuccessSignoutLabel" aria-hidden="true" ref={modalSignoutRef}>
        <div className="modal-dialog cancelation__modal manage-account__modal">
          <div className="modal-content manage-account__modal-content">
            <div className="manage-account__modal-wrapper">
              <SVGIcon src={Icons.CircleCheckLarge} width={72} height={72} color="#FFF9F9" className='goform-close' />
              <div className="manage-account__modal-text">
                <h3>Success Logout from all Devices!</h3>
              </div>
            </div>
            <div className='row'>
              <button type='button' onClick={(e) => e.preventDefault()} data-bs-dismiss="modal" className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>OK</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default AccountSecurity