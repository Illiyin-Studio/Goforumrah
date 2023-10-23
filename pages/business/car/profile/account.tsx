import Layout from '@/components/layout'
import React, { useState, useRef } from 'react'
import { useRouter } from 'next/router';
import ReactDOM from 'react-dom';
import Navbar from '@/components/layout/navbar'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import placeholder from '@/public/images/placeholder.svg'
import PhoneInput, { getCountries, getCountryCallingCode, parsePhoneNumber } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'

export default function CarAccountProfile() {
  return (
    <Layout>
      <div className="business-profile">
        <Navbar showHelp={false} hideAuthButtons={true} showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
        <ProfileHeader />
        <div className="container">
          <ProfileForm />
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

const ProfileForm = () => {
  const [profilePhoto, setProfilePhoto] = useState(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (event) => {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      setProfilePhoto(URL.createObjectURL(selectedFile));
    }
  };

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const defaultPhoneCountry = 'US'
  const [phoneCountry, setPhoneCountry] = useState<string>()
  const [phone, setPhone] = useState<string>()

  return (
    <div className='account'>
      <div className='account__block'>
        <label htmlFor="">Profile Image</label>
        <div className='account__profile'>
          {profilePhoto ? (
            <img src={profilePhoto} alt="Profile Photo" className="account__profile-preview" />
          ) : (
            <BlurPlaceholderImage src={placeholder} alt="Profile Photo" className="account__profile-preview" />
          )}
          <button onClick={handleButtonClick} className='btn btn-sm btn-outline-success'>Change</button>
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handlePhotoChange} />
        </div>
      </div>
      <div className='account__row'>
        <div className="account__block">
          <label htmlFor="businessCarFirstName">First Name</label>
          <input type="text" name="businessCarFirstName" id="businessCarFirstName" placeholder='Your First Name' />
        </div>
        <div className="account__block">
          <label htmlFor="businessCarlastName">Last Name</label>
          <input type="text" name="businessCarlastName" id="businessCarlastName" placeholder='Your Last Name' />
        </div>
      </div>
      <div className='account__row'>
        <div className="account__block">
          <label htmlFor="businessCarUsername">Username</label>
          <input type="text" name="businessCarUsername" id="businessCarUsername" placeholder='Your Username' />
        </div>
        <div className="account__block">
          <label htmlFor="businessCarlastName">Last Name</label>
          <div className="PhoneInput form-control-wrapper">
            <div className={`form-control-field w-100`}>
              <div className="PhoneInputCountry">
                <select
                  value={phoneCountry}
                  onChange={event => setPhoneCountry(event.target.value || null)}
                  name="phone-code">
                  {getCountries().map((country) => (
                    <option key={country} value={country}>
                      {countryLabels[country]} +{getCountryCallingCode(country)}
                    </option>
                  ))}
                </select>
                <div className={`PhoneInputSelectedValue ${phoneCountry ? 'HasValue' : ''}`}>+{getCountryCallingCode((phoneCountry || defaultPhoneCountry) as CountryCode)}</div>
              </div>
              <PhoneInput international={true} country={(phoneCountry || defaultPhoneCountry) as CountryCode} value={phone} onChange={setPhone} placeholder="(888) 888-8888" />
            </div>
          </div>
        </div>
      </div>
      <div className="account__block">
        <label htmlFor="businessCarEmail">Email Address</label>
        <input type="email" name="businessCarEmail" id="businessCarEmail" placeholder='Your Email' />
      </div>
    </div>
  )
}

