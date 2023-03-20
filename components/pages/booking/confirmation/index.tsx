import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelBookingHeader from '@/components/pages/booking/header'

const BookingConfirmation = () => {
  return (
    <main className="booking-hotel">
      <HotelBookingHeader />
      <div className="container">
        <div className="booking-hotel__confirmation">
          <div className="booking-hotel__confirmation-top">
            <div className="booking-hotel__confirmation-top-header">
              <div className="booking-hotel__confirmation-top-image">
                <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
              </div>
              <div className="booking-hotel__confirmation-top-title">
                <p className="booking-hotel__confirmation-top-title--name">Thanks, John!</p>
                <h4>Your booking is confirmed.</h4>
              </div>
            </div>
            <div className="booking-hotel__confirmation-top-buttons">
              <button className="btn btn-lg btn-outline-success">Contact Hotel</button>
              <button className="btn btn-lg btn-success">
                <SVGIcon src={Icons.Printer} width={20} height={20} />
                Contact Hotel</button>
            </div>            
          </div>
          <div className="booking-hotel__confirmation-separator"></div>
          <div className="booking-hotel__confirmation-details">
            <div className="booking-hotel__confirmation-content">
              <div className="booking-hotel__confirmation-content__title">
                <h5>Pullman ZamZam Makkah </h5>
                <div className="booking-hotel__confirmation-content__title-location">
                  <SVGIcon src={Icons.MapPin} width={24} height={24} />
                  <p className="booking-hotel__confirmation-content__title-location">Hotel in Ayjad, Makkah</p>
                </div>
                <div className="booking-hotel__confirmation-content__title-rating">
                  <SVGIcon src={Icons.Star} width={24} height={24} />
                  <SVGIcon src={Icons.Star} width={24} height={24} />
                  <SVGIcon src={Icons.Star} width={24} height={24} />
                  <SVGIcon src={Icons.Star} width={24} height={24} />
                  <SVGIcon src={Icons.Star} width={24} height={24} />
                </div>
              </div>
              <div className="booking-hotel__confirmation-content__details">
                <p>1x Twin Room (Standard)</p>
                <div className="booking-hotel__confirmation-content__details-row">
                  <div className="booking-hotel__confirmation-content__details-row">
                    <SVGIcon src={Icons.Moon} width={20} height={20} />
                    <p>2 nights</p>
                  </div>
                  <div className="booking-hotel__confirmation-content__details-dot"></div>
                  <div className="booking-hotel__confirmation-content__details-row">
                    <SVGIcon src={Icons.Users} width={20} height={20} />
                    <p>2 people</p>
                  </div>
                </div>
                <div className="booking-hotel__confirmation-content__details-schedule">
                  <div className="booking-hotel__confirmation-content__details-schedule-type">
                    <SVGIcon src={Icons.CircleTimeIcon} width={20} height={20} />
                    <p>Check-in Time : </p>
                  </div>
                  <p>Thu, 29 Sept 2022</p>
                </div>
                <div className="booking-hotel__confirmation-content__details-schedule">
                  <div className="booking-hotel__confirmation-content__details-schedule-type">
                    <SVGIcon src={Icons.CircleTimeIcon} width={20} height={20} />
                    <p>Check-out Time : </p>
                  </div>
                  <p>Thu, 1 Oct 2022</p>
                </div>
                <div className="booking-hotel__confirmation-separator"></div>
              </div>
              <div className="booking-hotel__confirmation-content__info">
                <div className="booking-hotel__confirmation-content__info-rows">
                  <SVGIcon className="booking-hotel__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                  <div className="booking-hotel__confirmation-content__info-text">
                    We’ve sent your confirmation email to
                    <span className="booking-hotel__confirmation-content__info-text--highlighted"> johnmaulana@gmail.com.</span> 
                    <a href="#" className="booking-hotel__confirmation-content__info-text--link"> Change email</a>
                  </div>
                </div>
                <div className="booking-hotel__confirmation-content__info-rows">
                  <SVGIcon className="booking-hotel__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                  <div className="booking-hotel__confirmation-content__info-text">
                    You can <span className="booking-hotel__confirmation-content__info-text--highlighted">modify or cancel</span> your booking until check-in.                    
                  </div>
                </div>
                <div className="booking-hotel__confirmation-content__info-rows">
                  <SVGIcon className="booking-hotel__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                  <div className="booking-hotel__confirmation-content__info-text">
                    Your payment will be handled by 
                    <span className="booking-hotel__confirmation-content__info-text--handler"> Pullman ZamZam Makkah.</span>
                    <a href="#" className="booking-hotel__confirmation-content__info-text--link"> Click here </a>
                    for the  payment details. 
                  </div>
                </div>
              </div>
            </div>
            <BlurPlaceholderImage className="booking-hotel__confirmation-image" src={Images.Placeholder} alt="Hotel Preview" width={400} height={400}/>
          </div>
          
        </div>
      </div>
      
    </main>
  )
}



export default BookingConfirmation