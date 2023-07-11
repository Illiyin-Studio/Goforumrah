import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import UserLayout from '@/components/user/layout'
import React, { useEffect, useState } from 'react'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import Sidebar from '@/components/user/account/sidebar'

const AccountPayment = () => {
  const [loading, setLoading] = useState<boolean>(false)

  return (
    <Layout>
      <Navbar showCurrency={true} hideAuthButtons={true} />
      <UserLayout hideSidebar={true} header={{ title: 'Account Settings', url: '/user/account' }}>
        {loading ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">Loading...</div>
        ) : (
          <div className="search-hotel__wrapper" style={{ padding: 0 }}>
            <Sidebar activeMenu='payment' />
            <form className="search-hotel__content">
              <div className="manage-account__card">
                <div className="manage-account__header">
                  <h5>Payment details</h5>
                  <p className="manage-account__card-header-desc">Add or remove payment methods securely to make it easier when you order.</p>
                </div>
                <div className="manage-account__card-header-row">
                  <p className="manage-account__form-payment-text">Payment Details</p>
                  <div className="manage-account__form-icon">
                    <SVGIcon src={Icons.PaymentMastercard} width={32} height={24} />
                    <SVGIcon src={Icons.PaymentVisa} width={32} height={24} />
                    <SVGIcon src={Icons.PaymentAmex} width={32} height={24} />
                    <SVGIcon src={Icons.PaymentDci} width={32} height={24} />
                    <SVGIcon src={Icons.PaymentJcb} width={32} height={24} />
                    <SVGIcon src={Icons.PaymentDiscover} width={32} height={24} />
                  </div>
                </div>
                <div className="manage-account__form">
                  <div className="booking-hotel__payment-block w-100">
                    <label htmlFor="personal-payment-cardHolder">Cardholder's Name</label>
                    <input type="text" name="personal-payment-cardHolder" id="personal-payment-cardHolder" placeholder="Enter Cardholder name" />
                  </div>
                  <div className="booking-hotel__payment-block w-100">
                    <label htmlFor="personal-payment-cardNumber">Card number</label>
                    <input type="number" name="personal-payment-cardNumber" id="personal-payment-cardNumber" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="booking-hotel__payment-block w-100">
                    <label htmlFor="personal-payment-cardType">Card Type</label>
                    <select name="personal-payment-cardType" id="personal-payment-cardType" placeholder="Select your card type">
                      <option value="asia">Credit Card</option>
                      <option value="europe">Debit Card</option>
                      <option value="rusia">Regular Bank</option>
                    </select>
                  </div>
                  <div className="booking-hotel__payment-row w-100">
                    <div className="booking-hotel__payment-block w-100">
                      <label htmlFor="personal-payment-expiryDate">Expiry Date</label>
                      <div className="booking-hotel__payment-input">
                        <input type="text" name="personal-payment-expiryDate" id="personal-payment-expiryDate" placeholder="MM / YY" />
                        <SVGIcon className="booking-hotel__payment-input--icon" src={Icons.Calendar} width={20} height={20} />
                      </div>
                    </div>
                    <div className="booking-hotel__payment-block w-100">
                      <label htmlFor="personal-payment-cvv">CVV/CVC</label>
                      <input type="number" name="personal-payment-cvv" id="personal-payment-cvv" placeholder="000" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="manage-account__card">
                <div className="manage-account__form-buttons">
                  <button type="button" className="btn btn-lg btn-outline-success">Cancel</button>
                  <button type="submit" className="btn btn-lg btn-success">Save</button>
                </div>
              </div>
            </form>
          </div>
        )}
      </UserLayout>
      <Footer />
    </Layout>
  )
}

export default AccountPayment