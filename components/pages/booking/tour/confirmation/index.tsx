import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'

const BookingConfirmation = () => {
  return (
    <div className="container">
      <div className="booking-tour__confirmation">
        <div className="booking-tour__confirmation-top">
          <div className="booking-tour__confirmation-top-header">
            <div className="booking-tour__confirmation-top-image">
              <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
            </div>
            <div className="booking-tour__confirmation-top-title">
              <p className="booking-tour__confirmation-top-title--name">Thanks, John!</p>
              <h4>Your booking is confirmed.</h4>
            </div>
          </div>
          <div className="booking-tour__confirmation-top-buttons">
            <button className="btn btn-lg btn-outline-success">See detail order</button>
            <button className="btn btn-lg btn-success">
              <SVGIcon src={Icons.Printer} width={20} height={20} />
              Print Confirmation</button>
          </div>
        </div>
        <div className="booking-tour__confirmation-separator"></div>
        <div className="booking-tour__confirmation-details">
          <div className="booking-tour__confirmation-content">
            <div className="booking-tour__confirmation-content__title">
              <h5>Saudi Arabia Explore Riyadh, Al Ula and Jeddah </h5>
              <div className="booking-tour__confirmation-content__title-location">
                <div className="booking-tour__confirmation-content__title-pin">
                  <SVGIcon src={Icons.MapPin} width={24} height={24} />
                </div>
                  <p className="booking-tour__confirmation-content__title-location">Riyadh, Saudi Arabia</p>
              </div>
              <div className="booking-tour__confirmation-content__title-rating">
                <SVGIcon src={Icons.Star} width={24} height={24} />
                <SVGIcon src={Icons.Star} width={24} height={24} />
                <SVGIcon src={Icons.Star} width={24} height={24} />
                <SVGIcon src={Icons.Star} width={24} height={24} />
                <SVGIcon src={Icons.Star} width={24} height={24} />
              </div>
            </div>
            <div className="booking-tour__confirmation-content__details">
              <p>1 X Plan A</p>
              <div className="booking-tour__confirmation-content__details-schedule">
                <div className="booking-tour__confirmation-content__details-schedule-type">
                  <SVGIcon src={Icons.Users} width={20} height={20} />
                  <p>Adult (1-80) </p>
                </div>
                <p>1 X Adult </p>
              </div>
              <div className="booking-tour__confirmation-content__details-schedule">
                <div className="booking-tour__confirmation-content__details-schedule-type">
                  <SVGIcon src={Icons.Calendar} width={20} height={20} />
                  <p>Date </p>
                </div>
                <p>Fri, 05 Oct 2022 </p>
              </div>
              <div className="booking-tour__confirmation-separator"></div>
            </div>
            <div className="booking-tour__confirmation-content__info">
              <div className="booking-tour__confirmation-content__info-rows">
                <SVGIcon className="booking-tour__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                <div className="booking-tour__confirmation-content__info-text">
                  We’ve sent your confirmation email to
                  <span className="booking-tour__confirmation-content__info-text--highlighted"> johnmaulana@gmail.com.</span>
                  <a href="#" className="booking-tour__confirmation-content__info-text--link"> Change email</a>
                </div>
              </div>
              <div className="booking-tour__confirmation-content__info-rows">
                <SVGIcon className="booking-tour__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                <div className="booking-tour__confirmation-content__info-text">
                  You can <span className="booking-tour__confirmation-content__info-text--highlighted">modify or cancel</span> your booking until check-in.
                </div>
              </div>
            </div>
          </div>
          <BlurPlaceholderImage className="booking-tour__confirmation-image" src={Images.Placeholder} alt="Hotel Preview" width={400} height={400} />
        </div>

      </div>
    </div>
  )
}



export default BookingConfirmation