import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelBookingHeader from '@/components/pages/booking/header'
import HotelBookingSummary from '@/components/pages/booking/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'

const BookingPayment = () => {
  return (
    <main className="booking-hotel ">
      <HotelBookingHeader />
      <TimerSection />
      <div className="container">
        <div className="booking-hotel__wrapper">
          <form action="#" className="booking-hotel__inner">
            <BannerSection />
            <PaymentSection />
            <FooterSection />              
          </form>
          <HotelBookingSummary />
        </div>
      </div>              
    </main>
  )
}

const TimerSection = () => {
  return (
    <div className="booking-hotel__timer">
      <div className="container">
        <div className="booking-hotel__timer-wrapper">
          <p>Complete our payment in</p>
          <div className="booking-hotel__timer-countdown">
            <div className="booking-hotel__timer-number">00</div>
            <p>:</p>
            <div className="booking-hotel__timer-number">30</div>
            <p>:</p>
            <div className="booking-hotel__timer-number">59</div>
          </div>
        </div>
      </div>
    </div>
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

const PaymentSection = () => {
  return(
    <div className="booking-hotel__card">
      <div className="booking-hotel__card-row">
        <p className="booking-hotel__card-title">Payment Details</p>
        <div className="booking-hotel__card-icon">
          <SVGIcon src={Icons.PaymentMastercard} width={32} height={24} />
          <SVGIcon src={Icons.PaymentVisa} width={32} height={24} />
          <SVGIcon src={Icons.PaymentAmex} width={32} height={24} />
          <SVGIcon src={Icons.PaymentDci} width={32} height={24} />
          <SVGIcon src={Icons.PaymentJcb} width={32} height={24} />
          <SVGIcon src={Icons.PaymentDiscover} width={32} height={24} />
        </div>
      </div>
      <div className="booking-hotel__payment">
        <div className="booking-hotel__payment-block w-100">
          <label htmlFor="payment-cardHolder">Cardholder's Name</label>
          <input type="text" name="payment-cardHolder" id="payment-cardHolder" placeholder="Enter Cardholder name"/>
        </div>
        <div className="booking-hotel__payment-block w-100">
          <label htmlFor="payment-cardNumber">Card number</label>
          <input type="number" name="payment-cardNumber" id="payment-cardNumber" placeholder="0000 0000 0000 0000"/>
        </div>
        <div className="booking-hotel__payment-block w-100">
          <label htmlFor="payment-cardType">Country/Region</label>
          <select name="payment-cardType" id="payment-cardType" placeholder="Select your card type">
            <option value="asia">Credit Card</option>
            <option value="europe">Debit Card</option>
            <option value="rusia">Regular Bank</option>
          </select> 
        </div>
        <div className="booking-hotel__payment-row w-100">
          <div className="booking-hotel__payment-block w-100">
            <label htmlFor="payment-expiryDate">Expiry Date</label>
            <div className="booking-hotel__payment-input">
              <input type="text" name="payment-expiryDate" id="payment-expiryDate" placeholder="MM / YY"/>
                <SVGIcon className="booking-hotel__payment-input--icon" src={Icons.Calendar} width={20} height={20} />              
            </div>
          </div>
          <div className="booking-hotel__payment-block w-100">
            <label htmlFor="payment-cvv">CVV/CVC</label>
            <input type="number" name="payment-cvv" id="payment-cvv" placeholder="000"/>
          </div>
        </div>
        
      </div>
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
        <a href="/booking/confirmation" className="btn btn-lg btn-success">Complete Booking</a>
      </div>
    </div>
  )
}


export default BookingPayment