import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelBookingHeader from '@/components/pages/booking/header'
import HotelBookingSummary from '@/components/pages/booking/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'

const BookingDetails = () => {
  return (
    <main className="booking-hotel">
      <HotelBookingHeader />
      <div className="container">
        <div className="booking-hotel__wrapper">
          <form action="#" className="booking-hotel__inner">
            <BannerSection />
            <ContactSection />
            <GuestSection />
            <SpecialRequestSection />
            <AdditionalServiceSection />
            <AggreementSection />
            <FooterSection />
          </form>
          <HotelBookingSummary />
        </div>
      </div>
      
    </main>
  )
}

const BannerSection = () => {
  const bannerInfo = 
    {
      title: '',
      description: 'In response to Coronavirus (COVID-19), additional safety and sanitation measures are in effect at this property.',
      icon: Icons.FaceMask,
      linkText: 'Learn More',
      linkURL: '#'
    }

  return (
    <div className="">
      <BannerInfo {...bannerInfo} />      
    </div>
  )
}

const ContactSection = () => {
  return (
    <div className="booking-hotel__card">
      <p className="booking-hotel__card-title">Contact Details</p>
      <div className="booking-hotel__contact ">
        <div className="booking-hotel__contact-row">
          <div className="booking-hotel__contact-block">
            <label htmlFor="contact-title">Title</label>
            <select name="contact-title" id="contact-title" placeholder="Your title">
              <option value="owner">Owner</option>
              <option value="manager">Manager</option>
              <option value="member">Member</option>
            </select>            
          </div>
          <div className="booking-hotel__contact-block w-100">
            <label htmlFor="contact-name">Full name</label>
            <input type="text" name="contact-name" id="contact-name" placeholder="Enter your full name"/>
          </div>
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-country">Country/Region</label>
          <select name="contact-title" id="contact-title" placeholder="Select your country">
            <option value="asia">Asia</option>
            <option value="europe">Europe</option>
            <option value="rusia">Rusia</option>
          </select> 
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-phone">Phone Number</label>
          <div className="booking-hotel__contact-combobox">
            <select name="contact-title" id="contact-title" placeholder="Select your country" defaultValue="us">
              <option value="id">+62</option>
              <option value="us">+1</option>
              <option value="arab">+966</option>
            </select> 
            <div className="booking-hotel__contact-combobox-separator"></div>
            <input type="number" name="contact-phone" id="contact-phone" placeholder="(888) 888-8888"/>
          </div>
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-email">Email Address</label>
          <input type="email" name="contact-email" id="contact-email" placeholder="Enter your email address"/>
        </div>
        <div className="booking-hotel__contact-banner">
          <div className="booking-hotel__contact-banner-icon">
            <SVGIcon src={Icons.Lamp} width={20} height={20} /> 
          </div>
          <p className="booking-hotel__contact-banner-text">Enjoy special discounts & other benefits! <a href="#" className="booking-hotel__contact-banner-link">Log in</a> or <a href="#" className="booking-hotel__contact-banner-link">register</a> now.</p>
        </div>
      </div>
    </div>
  )
}

const GuestSection = () => {
  return (
    <div className="booking-hotel__card">
      <p className="booking-hotel__card-title">Guest Details</p>
      <div className="booking-hotel__guest">
        <div className="booking-hotel__guest-toggle">
          <input type="checkbox" name="same-contact" id="same-contact" />
          <p>Same as contact details</p>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block">
            <label htmlFor="guest-title">Title</label>
            <select name="guest-title" id="guest-title" placeholder="Your title">
              <option value="owner">Owner</option>
              <option value="manager">Manager</option>
              <option value="member">Member</option>
            </select>            
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="guest-name">Full name</label>
            <input type="text" name="guest-name" id="guest-name" placeholder="Enter your full name"/>
          </div>
        </div>
      </div>
    </div>
  )
}

const SpecialRequestSection = () => {
  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__card-header">
        <a className="booking-hotel__card-header-toggle" data-bs-toggle="collapse" href="#SepecialRequestSection" role="button" aria-expanded="false" aria-controls="SepecialRequestSection">
          <p>Special Request <span className="booking-hotel__card-header-toggle--optional">(optional)</span></p>
          <SVGIcon src={Icons.ArrowDown} width={20} height={20} /> 
        </a>
        <div className="booking-hotel__card-header-desc">Have any requests to make your stay more comfortable? Ask here! The requests are subject to availability and might cause additional charges.</div>
      </div>
      <div className="booking-hotel__special collapse" id="SepecialRequestSection">
        <div className="booking-hotel__special-question">
          <p className="booking-hotel__special-question-title">Do you have a smoking preference?</p>
          <div className="booking-hotel__special-question-row">
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="special-smoking" id="special-nosmoking"  className="form-check-input" defaultChecked/>
              <label htmlFor="special-nosmoking">Non-smoking</label>
            </div>
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="special-smoking" id="special-smoking" className="form-check-input"/>
              <label htmlFor="special-smoking">Smoking</label>
            </div>
          </div>
        </div>
        <div className="booking-hotel__special-question">
          <p className="booking-hotel__special-question-title">What bed configuration do you prefer?</p>
          <div className="booking-hotel__special-question-row">
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="special-bed" id="special-bedLarge" className="form-check-input" defaultChecked/>
              <label htmlFor="special-bedLarge">I’d like a large bed</label>
            </div>  
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="special-bed" id="special-bedTwin" className="form-check-input"/>
              <label htmlFor="special-bedTwin">I’d like a twin beds</label>
            </div>
          </div>
        </div>
        <div className="booking-hotel__special-separator"></div>
        <a className="booking-hotel__special-toggle" data-bs-toggle="collapse" href="#MoreRequestSection" role="button" aria-expanded="false" aria-controls="MoreRequestSection">
          Hide more requests
          <SVGIcon src={Icons.ArrowDown} width={20} height={20} /> 
        </a>
        <div className="booking-hotel__special-inner collapse" id="MoreRequestSection"> 
          <div className="booking-hotel__special-question">
            <p className="booking-hotel__special-question-title">We'll make sure your property or host gets your request quickly.</p>
            <div className="booking-hotel__special-question-row">
              <div className="booking-hotel__special-question-block form-check">
                <input type="checkbox" name="more-request" id="more-high" className="form-check-input" defaultChecked/>
                <label htmlFor="more-high">I’d like a room on high floor</label>
              </div>  
              <div className="booking-hotel__special-question-block form-check">
                <input type="checkbox" name="more-request" id="more-coat" className="form-check-input"/>
                <label htmlFor="more-coat">I’d like to have a baby cot (additional charges may apply)</label>
              </div>
            </div>
            <div className="booking-hotel__special-question-row">
              <div className="booking-hotel__special-question-block form-check">
                <input type="checkbox" name="more-request" id="more-quiet" className="form-check-input"/>
                <label htmlFor="more-quiet">I’d like a quiet room</label>
              </div>  
              <div className="booking-hotel__special-question-block form-check">
                <input type="checkbox" name="more-request" id="more-connecting" className="form-check-input"/>
                <label htmlFor="more-connecting">I’d like connecting room</label>
              </div>
            </div>
          </div>
          <div className="booking-hotel__special-question">
            <p className="booking-hotel__special-question-title">Any personal requests? Let us know in English or Arabic</p>
            <textarea name="text-request" id="text-request" className="form-control" rows={5} placeholder="Write your request here.."></textarea>              
          </div>
        </div>
      </div>
    </div>
  )
}

const AdditionalServiceSection = () => {
  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__card-header">
        <a className="booking-hotel__card-header-toggle" data-bs-toggle="collapse" href="#AdditionalServiceSection" role="button" aria-expanded="false" aria-controls="AdditionalServiceSection">
          <p>Additional Request <span className="booking-hotel__card-header-toggle--optional">(optional)</span></p>
          <SVGIcon src={Icons.ArrowDown} width={20} height={20} /> 
        </a>        
      </div>
      <div className="booking-hotel__additional collapse" id="AdditionalServiceSection">
        <div className="booking-hotel__additional-question">
          <p className="booking-hotel__additional-question-title">Do you need additional transportation services for your trip?</p>
          <div className="booking-hotel__additional-question-row">
            <div className="booking-hotel__additional-question-block form-check">
              <input type="radio" name="additional-transportation" id="transportation-need"  className="form-check-input" defaultChecked/>
              <label htmlFor="transportation-need">Yes, I do</label>
            </div>
            <div className="booking-hotel__additional-question-block form-check">
              <input type="radio" name="additional-transportation" id="transportation-noneed" className="form-check-input"/>
              <label htmlFor="transportation-noneed">No, I do not</label>
            </div>
          </div>
        </div>        
        <div className="booking-hotel__additional-banner">
          <div className="booking-hotel__additional-banner-icon">
            <SVGIcon src={Icons.Car} width={20} height={20} /> 
          </div>
          <p className="booking-hotel__additional-banner-text">No transports booked</p>
          <a href="#" className="booking-hotel__additional-banner-link">
            Book transport
            <SVGIcon src={Icons.ArrowRight} width={20} height={20} /> 
          </a>
        </div>
        <div className="booking-hotel__additional-question">
          <p className="booking-hotel__additional-question-title">Do you also want to book flights?</p>
          <div className="booking-hotel__additional-question-row">
            <div className="booking-hotel__additional-question-block form-check">
              <input type="radio" name="additional-flight" id="flight-need" className="form-check-input" defaultChecked/>
              <label htmlFor="flight-need">Yes, I do</label>
            </div>  
            <div className="booking-hotel__additional-question-block form-check">
              <input type="radio" name="additional-flight" id="flight-noneed" className="form-check-input"/>
              <label htmlFor="flight-noneed">No, I do not</label>
            </div>
          </div>
        </div>
        <div className="booking-hotel__additional-banner">
          <div className="booking-hotel__additional-banner-icon">
            <SVGIcon src={Icons.Flight} width={20} height={20} /> 
          </div>
          <p className="booking-hotel__additional-banner-text">No flight booked</p>
          <a href="#" className="booking-hotel__additional-banner-link">
            Book flight
            <SVGIcon src={Icons.ArrowRight} width={20} height={20} /> 
          </a>
        </div>
      </div>
    </div>
  )
}

const AggreementSection = () => {
  return (
    <div className="booking-hotel__aggreement form-check">
      <input type="checkbox" className="form-check-input"/>
      <p>By clicking the button below, you have agreed to our <a href="#" className="booking-hotel__aggreement-link">Privacy Policy</a> and <a href="#" className="booking-hotel__aggreement-link">Terms & Conditions.</a></p>
    </div>
  )
}

const FooterSection = () => {
  return(
    <div className="booking-hotel__card">
      <div className="booking-hotel__footer">
        <div className="booking-hotel__footer-total">
          <p>Total :</p>
          <div className="booking-hotel__footer-price">
            <h5>$ 2,350.00</h5>
            <a href="#" className="booking-hotel__footer-details">See pricing details</a>
          </div>
        </div>
        <a href="/booking/payment" className="btn btn-lg btn-success">Continue to Payment</a>
      </div>
    </div>
  )
}

export default BookingDetails