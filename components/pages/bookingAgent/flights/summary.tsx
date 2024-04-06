import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import SVGIcon from '@/components/elements/icons'
import { BlurPlaceholderImage } from '@/components/elements/images'
import airlineQatarAirways from '@/assets/images/airline_partner_qatar_airways.png'

const HotelBookingSummary = () => {
  return (
    <div className="booking-hotel__summary">
      <div className="booking-hotel__summary-title">Flight Details</div>
      <div className="booking-flight__summary-item">
        <div className="booking-flight__summary-item-brand">
          <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
        </div>
        <div>
          <div className="booking-flight__summary-item-title">Jakarta (JKTC) - Jeddah (JED)</div>
          <div className="booking-flight__summary-item-details">
            <div>Fri, 05 Oct 22</div>
            <div className="booking-flight__summary-item-details-bullet" />
            <div>14:50</div>
          </div>
          <div className="booking-flight__summary-item-cta">
            <a href="#" className="link link-green-01">See Details</a>
          </div>
        </div>
      </div>
      <div className="booking-hotel__summary-separator"></div>
      <div className="booking-flight__summary-item">
        <div className="booking-flight__summary-item-brand">
          <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
        </div>
        <div>
          <div className="booking-flight__summary-item-title">Jeddah (JED) - Jakarta (JKTC)</div>
          <div className="booking-flight__summary-item-details">
            <div>Fri, 10 Oct 22</div>
            <div className="booking-flight__summary-item-details-bullet" />
            <div>02:40</div>
          </div>
          <div className="booking-flight__summary-item-cta">
            <a href="#" className="link link-green-01">See Details</a>
          </div>
        </div>
      </div>
      <div className="booking-hotel__summary-separator"></div>
      <div className="booking-hotel__summary-total">
        <div className="booking-hotel__summary-total-title">Total</div>
        <div className="booking-hotel__summary-total-price">
          <div className="booking-hotel__summary-total-price--text">$ 2,350.00</div>
          <a href="#" className="booking-hotel__summary-total-price--link">See pricing details</a>
        </div>
      </div>
    </div>
  )
}

export default HotelBookingSummary