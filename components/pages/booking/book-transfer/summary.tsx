import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import SVGIcon from '@/components/elements/icons'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link'
import kingAbdulazizAirport from '@/assets/images/king_abdulaziz_international_airport.png'

const HotelBookingSummary = () => {
  return (
    <div className="booking-transfer__summary-details">
      <p className="booking-transfer__summary-details-title">Starts from</p>
      <div className="booking-transfer__summary-booking">
        <BlurPlaceholderImage className="booking-transfer__summary-booking-image" src={kingAbdulazizAirport} alt="Booking Details Preview" width={71} height={38} />
        <div className="booking-transfer__summary-booking-desc">
          <p className="booking-transfer__summary-booking-tag">Pick-up</p>
          <p className="booking-transfer__summary-booking-name">King Abdulaziz International Airport - Jeddah</p>
          <div className="booking-transfer__summary-booking-date">
            <p>Fri, 05 Oct 22</p>
            <div className="booking-transfer__summary-booking-date--dots"></div>
            <p>10:00</p>
          </div>
        </div>
      </div>
      <div className="booking-transfer__summary-details-separator"></div>
      <div className="booking-transfer__summary-booking">
        <BlurPlaceholderImage className="booking-transfer__summary-booking-image" src={kingAbdulazizAirport} alt="Booking Details Preview" width={71} height={38} />
        <div className="booking-transfer__summary-booking-desc">
          <p className="booking-transfer__summary-booking-tag">Drop - off</p>
          <p className="booking-transfer__summary-booking-name">Makkah Station - Mekkah</p>
          <div className="booking-transfer__summary-booking-date">
            <p>Mon, 8 Oct 22</p>
            <div className="booking-transfer__summary-booking-date--dots"></div>
            <p>02:40</p>
          </div>
        </div>
      </div>
      <div className="booking-transfer__summary-details-separator"></div>
      <div className="booking-transfer__summary-price">
        <p className="booking-transfer__summary-price-title">Total</p>
        <div className="booking-transfer__summary-price-column">
          <h5>$ 305.00</h5>
          <Link href="#" className="booking-transfer__summary-price-link">See pricing details</Link>
        </div>
      </div>      
    </div>
  )
}

export default HotelBookingSummary