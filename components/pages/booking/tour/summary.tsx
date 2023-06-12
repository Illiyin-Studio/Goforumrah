import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import SVGIcon from '@/components/elements/icons'
import { BlurPlaceholderImage } from '@/components/elements/images'

const TourBookingSummary = () => {
  return (
    <div className="booking-tour__summary">
      <div className="booking-tour__summary-title">Booking Details</div>
      <div className="booking-tour__summary-preview">
        <BlurPlaceholderImage className="booking-tour__summary-preview-image" src={Images.Placeholder} alt="Choosed Hotel" width={92} height={92} />
        <div className="booking-tour__summary-preview-content">
          <div className="booking-tour__summary-preview-content-title">Pullman ZamZam Makkah </div>
          <div className="booking-tour__summary-preview-content-time">
            <div className="booking-tour__summary-preview-content-date">
            Fri, 05 Oct 22
            </div>
            <div className="booking-tour__summary-preview-content-date">
              10:00
            </div>
          </div>
          <div className="booking-tour__summary-preview-content-desc">1 X Plan A</div>
        </div>
      </div>
      <div className="booking-tour__summary-separator"></div>
      <div className="booking-tour__summary-type">
        <div className="booking-tour__summary-type-people">
          <SVGIcon src={Icons.User} width={20} height={20} />
          Adult (Age 1-80)
        </div>
        <div className="booking-tour__summary-type-desc">1 x Adult</div>
      </div>
      <div className="booking-tour__summary-separator"></div>
      <div className="booking-tour__summary-total">
        <div className="booking-tour__summary-total-title">Total</div>
        <div className="booking-tour__summary-total-price">
          <div className="booking-tour__summary-total-price--text">$ 2,350.00</div>
          <a href="#" className="booking-tour__summary-total-price--link">See pricing details</a>
        </div>
      </div>
    </div>
  )
}



export default TourBookingSummary