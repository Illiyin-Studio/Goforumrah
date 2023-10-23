import Layout from '@/components/layout'
import React, { useState, useRef } from 'react'
import { useRouter } from 'next/router';
import ReactDOM from 'react-dom';
import Navbar from '@/components/layout/navbar'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import PhoneInput, { getCountries, getCountryCallingCode, parsePhoneNumber } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'

export default function CarCompany() {
  return (
    <Layout>
      <div className="business-profile">
        <Navbar showHelp={false} hideAuthButtons={true} showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
        <ProfileHeader />
        <div className="container">
          <CompanyForm />
          <CompanyDocument />
        </div>
      </div>
    </Layout>
  )
};

const ProfileHeader = () => {
  const router = useRouter();
  return (
    <section className='business-profile__header'>
      <div className='container'>
        <div className='business-profile__header-inner'>
          <button onClick={() => router.back()} className='business-profile__header-back'>
            <SVGIcon src={Icons.ArrowLeft} height={24} width={24} />
            <h4>Back</h4>
          </button>
          <button type='button' className='btn btn-sm btn-success'>Save</button>
        </div>
      </div>
    </section>
  )
}

const CompanyForm = () => {
  const tabs = {
    'Property Profile': '',
    'Policies': '',
  }
  const [selectedTab, setSelectedTab] = useState<String>(Object.keys(tabs)[0])

  const defaultPhoneCountry = 'US'
  const [phoneCountry, setPhoneCountry] = useState<string>()
  const [phone, setPhone] = useState<string>()

  return (
    <div className='company'>
      <div className="company__tab">
        <div className="company__tabs-menu">
          {Object.keys(tabs).map((tab, index) => (
            <button
              key={index}
              className={`btn ${tab === selectedTab ? 'active' : ''}`}
              onClick={() => setSelectedTab(tab)}>
              {tab}
            </button>
          ))}
        </div>
      </div>
      {(selectedTab === 'Property Profile') && (
        <div className='company__tab-content'>
          <div className='company__row'>
            <div className="company__block">
              <label htmlFor="businessCarCompanyName">Company name</label>
              <input type="text" name="businessCarCompanyName" id="businessCarCompanyName" placeholder='Enter your company name' />
            </div>
            <div className="company__block">
              <label htmlFor="businessCarTradingAs">Trading as :</label>
              <input type="text" name="businessCarTradingAs" id="businessCarTradingAs" placeholder='Enter the name' />
            </div>
          </div>
          <div className='company__row'>
            <div className="company__block">
              <label htmlFor="businessCarCompanyCountry">Country :</label>
              <select name="businessCarCompanyCountry" id="businessCarCompanyCountry">
                <option value="USA">USA</option>
                <option value="ID">ID</option>
                <option value="UK">UK</option>
                <option value="AU">AU</option>
              </select>
            </div>
            <div className="company__block">
              <label htmlFor="businessCarCompanyLanguage">Country :</label>
              <select name="businessCarCompanyLanguage" id="businessCarCompanyLanguage">
                <option value="en">English</option>
                <option value="ar">Arabic</option>
                <option value="id">Indonesian</option>
              </select>
            </div>
          </div>
          <div className='company__row'>
            <div className="company__block">
              <label htmlFor="businessCarCompanyVAT">VAT Number</label>
              <input type="text" name="businessCarCompanyVAT" id="businessCarCompanyVAT" placeholder='Enter the number' />
            </div>
            <div className="company__block">
              <label htmlFor="businessCarCompanyRegistrationNumber">Company Registration Number</label>
              <input type="text" name="businessCarCompanyRegistrationNumber" id="businessCarCompanyRegistrationNumber" placeholder='Enter the name' />
            </div>
          </div>
        </div>
      )}
      {(selectedTab === 'Policies') && (
        <div className='company__tab-content'>
          <div className='company__row'>
            <div className="company__block">
              <label htmlFor="businessCarPoliciesName">Policies Name</label>
              <input type="text" name="businessCarPoliciesName" id="businessCarPoliciesName" placeholder='Your Policies Name' />
            </div>
            <div className="company__block">
            </div>
          </div>
          <div className="company__block">
            <label htmlFor="businessCarPoliciesDescription">Policies Description</label>
            <textarea name="businessCarPoliciesDescription" id="businessCarPoliciesDescription" cols={30} rows={10} placeholder="Your Policies Description"></textarea>
          </div>
        </div>
      )}
    </div>
  )
}

const CompanyDocument = () => {
  return (
    <div className='company'>
      <Link href={'/business/car/profile/insurance'} className='company__document'>
        <div className='company__document-icon'>
          <SVGIcon src={Icons.Hotel} height={24} width={24} />
        </div>
        <span className='company__document-text'>Insurance Document</span>
        <SVGIcon src={Icons.ArrowRight} height={24} width={24} />
      </Link>
      <Link href={'/business/car/profile/individual'} className='company__document'>
        <div className='company__document-icon'>
          <SVGIcon src={Icons.Hotel} height={24} width={24} />
        </div>
        <span className='company__document-text'>Individual Identification Document</span>
        <SVGIcon src={Icons.ArrowRight} height={24} width={24} />
      </Link>
      <Link href={'/business/car/profile/identification'} className='company__document'>
        <div className='company__document-icon'>
          <SVGIcon src={Icons.Hotel} height={24} width={24} />
        </div>
        <span className='company__document-text'>Company Identification Details</span>
        <SVGIcon src={Icons.ArrowRight} height={24} width={24} />
      </Link>
    </div>
  )
}

