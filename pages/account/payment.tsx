import React from 'react'
import Link from 'next/link'
import { Icons, Images, Services } from '@/types/enums'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import ManageCardList from '@/components/pages/manage/manageCard'
import SVGIcon from '@/components/elements/icons'


export default function Home() {
  return (
    <>
      <Layout>
        <Navbar showCurrency={true} loggedIn={true} />
        <main className="manage-account">
          <AccountHeader />
          <div className="container">
            <div className="search-hotel__wrapper">
              <MenuBar />
              <form className="search-hotel__content">                
                <ManageContent />
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </Layout>
    </>
  )
}

const AccountHeader = () => {
  return (
    <div className="booking-hotel__header">
      <div className="container">
        <div className="booking-hotel__header-wrapper">
          <Link href="/manage-account" className="booking-hotel__header-title">
            <div className="booking-hotel__header-title-button">
              <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
            </div>
            <h4>Account settings</h4>
          </Link>
        </div>
      </div>
    </div>
  )
}

const MenuBar = () => {
  return (
    <div className="manage__menu">      
      <div className="manage__menu-list">
        <Link href="/account/personal" className="manage__menu-item">
          <SVGIcon className="manage__menu-item--icon" src={Icons.User} width={20} height={20} />
          <p>Personal details</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/payment" className="manage__menu-item active">
          <SVGIcon className="manage__menu-item--icon" src={Icons.Box} width={20} height={20} />
          <p>Payment details</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/security" className="manage__menu-item">
          <SVGIcon className="manage__menu-item--icon" src={Icons.StarOutline} width={20} height={20} />
          <p>Security settings</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/email" className="manage__menu-item ">
          <SVGIcon className="manage__menu-item--icon" src={Icons.Setting} width={20} height={20} />
          <p>Email notification</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>        
      </div>
    </div>
  )
}

const ManageContent = () => {  

  return (
    <>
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
    </>
  )
}