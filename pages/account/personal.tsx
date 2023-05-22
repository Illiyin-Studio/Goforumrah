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
        <Link href="/account/personal" className="manage__menu-item active">
          <SVGIcon className="manage__menu-item--icon" src={Icons.User} width={20} height={20} />
          <p>Personal details</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/payment" className="manage__menu-item ">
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
          <h5>Personal details</h5>
          <p className="manage-account__card-header-desc">You can set your account details</p>
        </div>        
        <div className="manage-account__form">
          <div className="manage-account__form-row">
            <div className="manage-account__form-block">
              <label htmlFor="personal-title">Title</label>
              <select name="personal-title" id="personal-title" placeholder="Your title">
                <option value="owner">Owner</option>
                <option value="manager">Manager</option>
                <option value="member">Member</option>
              </select>
            </div>
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-name">Full name</label>
              <input type="text" name="personal-name" id="personal-name" placeholder="Enter your full name" />
            </div>
          </div>
          <div className="manage-account__form-row">
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-email">Email Address</label>
              <input type="email" name="personal-email" id="personal-email" placeholder="Enter your email address" />
            </div>
            <div className="manage-account__form-end">
              <button type="button" className="btn btn-lg btn-success">Verify</button>            
            </div>
          </div>
          <div className="manage-account__form-block">
            <label htmlFor="personal-phone">Phone Number</label>
            <div className="manage-account__form-combobox">
              <select name="personal-phone-code" id="personal-phone-code" placeholder="Select your country" defaultValue="us">
                <option value="id">+62</option>
                <option value="us">+1</option>
                <option value="arab">+966</option>
              </select>
              <div className="manage-account__form-combobox-separator"></div>
              <input type="number" name="personal-phone" id="personal-phone" placeholder="(888) 888-8888" />
            </div>
          </div>
          <div className="manage-account__form-row">
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-nationality">Nationality</label>
              <select name="personal-nationality" id="personal-nationality" placeholder="Select your country">
                <option value="asia">Asia</option>
                <option value="europe">Europe</option>
                <option value="rusia">Rusia</option>
              </select>
            </div>
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-dateBirth">Date of Birth</label>
              <div className="manage-account__form-input">
                <input type="text" name="personal-dateBirth" id="personal-dateBirth" placeholder="MM / YY" />
                <SVGIcon className="manage-account__form-input--icon" src={Icons.Calendar} width={20} height={20} />
              </div>
            </div>          
          </div>
          <div className="manage-account__form-row">
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-country">Country / region</label>
              <select name="personal-country" id="personal-country" placeholder="Select your country">
                <option value="asia">Asia</option>
                <option value="europe">Europe</option>
                <option value="rusia">Rusia</option>
              </select>
            </div>
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-gender">Gender</label>
              <select name="personal-gender" id="personal-gender" placeholder="Select your gender">
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div className="manage-account__form-block">
            <label htmlFor="personal-address">Address</label>
            <input type="text" name="personal-address" id="personal-address" placeholder="Your street name and house / apartement number" />
          </div>
          <div className="manage-account__form-row">
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-address">Address</label>
              <input type="text" name="personal-address" id="personal-address" placeholder="Enter your Town/City" />
            </div>
            <div className="manage-account__form-block w-100">
              <label htmlFor="personal-address">Zipcode</label>
              <input type="text" name="personal-address" id="personal-address" placeholder="Enter your zipcode" />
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