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
            <h4>Security settings</h4>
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
        <Link href="/account/payment" className="manage__menu-item ">
          <SVGIcon className="manage__menu-item--icon" src={Icons.Box} width={20} height={20} />
          <p>Payment details</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/security" className="manage__menu-item active">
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
          <h5>Security settings</h5>
          <p className="manage-account__card-header-desc">Add or remove payment methods securely to make it easier when you order.</p>
        </div>
        <div>
          <div className="manage-account__security">
            <div className="manage-account__security-text">
              <p className="manage-account__security-text-title">Password</p>
              <p className="manage-account__security-text-desc">Reset your password regularly to keep your account secure</p>              
            </div>
            <Link href="#" className="manage-account__security-link">Reset password</Link>
          </div>
          <div className="manage-account__security">
            <div className="manage-account__security-text">
              <p className="manage-account__security-text-title">Active session</p>
              <p className="manage-account__security-text-desc">You will sign you out from all devices except this one. This can take up to 10 minutes</p>              
            </div>
            <Link href="#" className="manage-account__security-link">Signup all account</Link>
          </div>
          <div className="manage-account__security">
            <div className="manage-account__security-text">
              <p className="manage-account__security-text-title">Delete account</p>
              <p className="manage-account__security-text-desc">Permanently delete your GoForUmrah account</p>              
            </div>
            <Link href="#" className="manage-account__security-link--delete">Delete account</Link>
          </div>
        </div>
      </div>      
    </>
  )
}