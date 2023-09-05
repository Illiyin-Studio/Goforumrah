import React, { useState } from 'react'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import BookingSummary from '@/components/pages/booking/flights/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import BookingHeader from '@/components/pages/booking/header'
import airlineQatarAirways from '@/assets/images/airline_partner_qatar_airways.png'

interface IProps {
  handleNextStep: () => void
}

const BookingMystiflyComplete = (props: IProps) => {
  return (
    <Layout>
      <Navbar showCurrency={true} />
      <main className="booking-hotel">
        <BookingHeader current={'confirmation'} handlePreviousStep={() => { }} />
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
                <button className="btn btn-lg btn-success">
                  <SVGIcon src={Icons.Printer} width={20} height={20} />
                  <span>Download E-Ticket</span>
                </button>
              </div>
            </div>
            <div className="booking-hotel__confirmation-separator"></div>
            <div className="booking-flight__confirmation-item">
              <div className="booking-flight__confirmation-item-brand">
                <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
              </div>
              <div>
                <h5 className="booking-flight__confirmation-item-title">Jeddah (JED) - Jakarta (JKTC)</h5>
                <div className="booking-flight__confirmation-item-details">
                  <div>Fri, 10 Oct 22</div>
                  <div className="booking-flight__confirmation-item-details-bullet" />
                  <div>14:50</div>
                </div>
              </div>
            </div>
            <div className="booking-flight__confirmation-item">
              <div className="booking-flight__confirmation-item-brand">
                <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
              </div>
              <div>
                <h5 className="booking-flight__confirmation-item-title">Jeddah (JED) - Jakarta (JKTC) </h5>
                <div className="booking-flight__confirmation-item-details">
                  <div>Fri, 12 Oct 22</div>
                  <div className="booking-flight__confirmation-item-details-bullet" />
                  <div>14:50</div>
                </div>
              </div>
            </div>
            <div className="booking-hotel__confirmation-separator"></div>
            <div className="booking-hotel__confirmation-details">
              <div className="booking-hotel__confirmation-content">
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
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </Layout>
  )
}

export default BookingMystiflyComplete