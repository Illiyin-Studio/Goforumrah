import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import carConfirmationPreview from '@/assets/images/car_details_image_1.png'
import kingAbdulazizAirport from '@/assets/images/king_abdulaziz_international_airport.png'

const BookingConfirmation = () => {
  return (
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
          <BlurPlaceholderImage className="booking-hotel__confirmation-image" src={carConfirmationPreview} alt="Hotel Preview" width={600} height={465} />
          <div className="booking-hotel__confirmation-content">
            <div className="booking-hotel__confirmation-content__title">
              <h5>Mercedez-Benz E-Class Estate </h5>
              <div className="booking-hotel__confirmation-content__title-brand">
                <BlurPlaceholderImage src={Images.Placeholder} className="booking-hotel__confirmation-content__title-brand-image" alt="Trending City" width={24} height={24} />                
                <p>Hotel in Ayjad, Makkah</p>
              </div>
              <div className="booking-hotel__confirmation-content__details-row">
                <div className="booking-hotel__confirmation-content__details-row">
                  <SVGIcon src={Icons.User} width={20} height={20} />
                  <p>4 passengers</p>
                </div>
                <div className="booking-hotel__confirmation-content__details-dot"></div>
                <div className="booking-hotel__confirmation-content__details-row">
                  <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                  <p>2 baggages</p>
                </div>
              </div>              
            </div>
            <div className="booking-hotel__confirmation-separator"></div>
            <div className="booking-hotel__confirmation-preview">
              <div className="booking-hotel__confirmation-preview__booking">
                <BlurPlaceholderImage className="booking-hotel__confirmation-preview__booking-image" src={kingAbdulazizAirport} alt="Booking Details Preview" width={71} height={38} />
                <div className="booking-hotel__confirmation-preview__booking-desc">
                  <p className="booking-hotel__confirmation-preview__booking-tag">Pick-up</p>
                  <p className="booking-hotel__confirmation-preview__booking-name">King Abdulaziz International Airport - Jeddah</p>
                  <div className="booking-hotel__confirmation-preview__booking-date">
                    <p>Fri, 05 Oct 22</p>
                    <div className="booking-hotel__confirmation-preview__booking-date--dots"></div>
                    <p>10:00</p>
                  </div>
                </div>
              </div>              
              <div className="booking-hotel__confirmation-preview__booking">
                <BlurPlaceholderImage className="booking-hotel__confirmation-preview__booking-image" src={kingAbdulazizAirport} alt="Booking Details Preview" width={71} height={38} />
                <div className="booking-hotel__confirmation-preview__booking-desc">
                  <p className="booking-hotel__confirmation-preview__booking-tag">Drop - off</p>
                  <p className="booking-hotel__confirmation-preview__booking-name">Makkah Station - Mekkah</p>
                  <div className="booking-hotel__confirmation-preview__booking-date">
                    <p>Mon, 8 Oct 22</p>
                    <div className="booking-hotel__confirmation-preview__booking-date--dots"></div>
                    <p>02:40</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="booking-hotel__confirmation-separator"></div>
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
                  <span className="booking-hotel__confirmation-content__info-text--handler"> Green Motion Rental.</span>
                  <a href="#" className="booking-hotel__confirmation-content__info-text--link"> Click here </a>
                  for the  payment details.
                </div>
              </div>
            </div>
          </div>          
        </div>

      </div>
    </div>
  )
}



export default BookingConfirmation