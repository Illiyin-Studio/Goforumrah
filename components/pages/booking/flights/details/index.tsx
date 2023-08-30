import React, { Fragment, useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import BookingSummary from '@/components/pages/booking/flights/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import moment from 'moment'

interface IProps {
  data: any
  handleNextStep: () => void
}

const BookingDetails = (props: IProps) => {
  const { data, handleNextStep } = props
  const firstLeg = data?.flights?.OriginDestinationOptions?.length ? data?.flights?.OriginDestinationOptions[0] : null
  const secondLeg = data?.flights?.OriginDestinationOptions?.length > 1 ? data?.flights?.OriginDestinationOptions[1] : null

  // firsleg origin & destination, secondleg origin & destination 
  const firstLegOrigin = firstLeg?.FlightSegments?.length ? firstLeg?.FlightSegments[0] : null
  const firstLegDestination = firstLeg?.FlightSegments?.length ? firstLeg?.FlightSegments[firstLeg?.FlightSegments.length - 1] : null
  const secondLegOrigin = secondLeg ? (secondLeg?.FlightSegments?.length ? secondLeg?.FlightSegments[0] : null) : null
  const secondLegDestination = secondLeg ? (secondLeg?.FlightSegments?.length ? secondLeg?.FlightSegments[secondLeg?.FlightSegments.length - 1] : null) : null

  const firstLegOriginKey = Object.keys(data?.airports || {}).find(key => data?.airports[key]?.iata === firstLegOrigin?.DepartureAirportLocationCode)
  const firstLegDestinationKey = Object.keys(data?.airports || {}).find(key => data?.airports[key]?.iata === firstLegDestination?.ArrivalAirportLocationCode)
  const secondLegOriginKey = Object.keys(data?.airports || {}).find(key => data?.airports[key]?.iata === secondLegOrigin?.DepartureAirportLocationCode)
  const secondLegDestinationKey = Object.keys(data?.airports || {}).find(key => data?.airports[key]?.iata === secondLegDestination?.ArrivalAirportLocationCode)

  const firstLegOriginName = data?.airports?.[firstLegOriginKey]?.name
  const firstLegDestinationName = data?.airports?.[firstLegDestinationKey]?.name
  const secondLegOriginName = data?.airports?.[secondLegOriginKey]?.name
  const secondLegDestinationName = data?.airports?.[secondLegDestinationKey]?.name

  console.log({ data })

  return (
    <div className="container">
      <div className="booking-hotel__wrapper">
        <form action="#" className="booking-hotel__inner">
          <ContactSection />
          <PassengerSection />
          <AggreementSection />
          <div className="booking-hotel__card">
            <div className="booking-hotel__footer">
              <div className="booking-hotel__footer-total">
                <p>Total :</p>
                <div className="booking-hotel__footer-price">
                  <h5>{data?.flights?.AirItineraryPricingInfo?.ItinTotalFare?.TotalFare?.Amount} {data?.flights?.AirItineraryPricingInfo?.ItinTotalFare?.TotalFare?.CurrencyCode}</h5>
                </div>
              </div>
              <button onClick={handleNextStep} type="button" className="btn btn-lg btn-success">Continue to Payment</button>
            </div>
          </div>
        </form>
        <div className="booking-hotel__summary" style={{ flex: 'none', width: 360, whiteSpace: 'normal' }}>
          <div className="booking-hotel__summary-title">Flight Details</div>
          <div className="booking-flight__summary-item">
            <div className="booking-flight__summary-item-brand" style={{ flex: 'none' }}>
              <BlurPlaceholderImage src={Images.Placeholder} alt="Qatar Airways" width={160} height={48} />
            </div>
            <div>
              <div className="booking-flight__summary-item-title">{[`${firstLegOriginName} ${firstLegOrigin?.DepartureAirportLocationCode && `(${firstLegOrigin.DepartureAirportLocationCode})`}`, `${firstLegDestinationName} ${firstLegDestination?.ArrivalAirportLocationCode && `(${firstLegDestination.ArrivalAirportLocationCode})`}`].join(' - ')}</div>
              <div className="booking-flight__summary-item-details">
                <div>{moment(firstLegOrigin?.DepartureDateTime).format('ddd, DD MMM YY')}</div>
                <div className="booking-flight__summary-item-details-bullet" />
                <div>{moment(firstLegOrigin?.DepartureDateTime).format('HH:mm')}</div>
              </div>
            </div>
          </div>
          {secondLeg && (
            <>
              <div className="booking-hotel__summary-separator"></div>
              <div className="booking-flight__summary-item">
                <div className="booking-flight__summary-item-brand" style={{ flex: 'none' }}>
                  <BlurPlaceholderImage src={Images.Placeholder} alt="Qatar Airways" width={160} height={48} />
                </div>
                <div>
                  <div className="booking-flight__summary-item-title">{[`${secondLegOriginName} ${secondLegOrigin?.DepartureAirportLocationCode && `(${secondLegOrigin.DepartureAirportLocationCode})`}`, `${secondLegDestinationName} ${secondLegDestination?.ArrivalAirportLocationCode && `(${secondLegDestination.ArrivalAirportLocationCode})`}`].join(' - ')}</div>
                  <div className="booking-flight__summary-item-details">
                    <div>{moment(secondLegOrigin?.DepartureDateTime).format('ddd, DD MMM YY')}</div>
                    <div className="booking-flight__summary-item-details-bullet" />
                    <div>{moment(secondLegOrigin?.DepartureDateTime).format('HH:mm')}</div>
                  </div>
                </div>
              </div>
            </>
          )}
          <div className="booking-hotel__summary-separator"></div>
          <div className="booking-hotel__summary-total">
            <div className="booking-hotel__summary-total-title">Total</div>
            <div className="booking-hotel__summary-total-price">
              <div className="booking-hotel__summary-total-price--text">{data?.flights?.AirItineraryPricingInfo?.ItinTotalFare?.TotalFare?.Amount} {data?.flights?.AirItineraryPricingInfo?.ItinTotalFare?.TotalFare?.CurrencyCode}</div>
            </div>
          </div>
        </div>
      </div>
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
            <input type="text" name="contact-name" id="contact-name" placeholder="Enter your full name" />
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
            <input type="number" name="contact-phone" id="contact-phone" placeholder="(888) 888-8888" />
          </div>
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-email">Email Address</label>
          <input type="email" name="contact-email" id="contact-email" placeholder="Enter your email address" />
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

const PassengerSection = () => {
  return (
    <div className="booking-hotel__card">
      <p className="booking-hotel__card-title">Passenger Details</p>
      <div className="booking-hotel__guest">
        <div className="booking-hotel__guest-toggle">
          <input type="checkbox" name="same-contact" id="same-contact" />
          <p>Same as contact details</p>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block">
            <label htmlFor="passenger-title">Title</label>
            <select name="passenger-title" id="passenger-title" placeholder="Your title">
              <option value="owner">Owner</option>
              <option value="manager">Manager</option>
              <option value="member">Member</option>
            </select>
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-first-name">First name</label>
            <input type="text" name="passenger-first-name" id="passenger-first-name" placeholder="Enter your first name" />
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-last-name">Last name</label>
            <input type="text" name="passenger-last-name" id="passenger-last-name" placeholder="Enter your last name" />
          </div>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-nationality">Nationality</label>
            <select name="passenger-nationality" id="passenger-nationality" placeholder="Your title">
              <option value="Afghanistan">Afghanistan</option>
              <option value="Albania">Albania</option>
              <option value="Algeria">Algeria</option>
            </select>
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-birth">Date of birth</label>
            <input type="text" name="passenger-birth" id="passenger-birth" placeholder="MM / DD / YYYY" />
          </div>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-passport">Passport No.</label>
            <input type="text" name="passenger-passport" id="passenger-passport" placeholder="Enter your passport number" />
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-passport-date">Issued date</label>
            <input type="text" name="passenger-passport-date" id="passenger-passport-date" placeholder="MM / DD / YYYY" />
          </div>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-country">Issueing Country</label>
            <select name="passenger-country" id="passenger-country" placeholder="Your title">
              <option value="Afghanistan">Afghanistan</option>
              <option value="Albania">Albania</option>
              <option value="Algeria">Algeria</option>
            </select>
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-expiry-date">Expiry date</label>
            <input type="text" name="passenger-expiry-date" id="passenger-expiry-date" placeholder="MM / DD / YYYY" />
          </div>
        </div>
      </div>
    </div>
  )
}

const AggreementSection = () => {
  return (
    <div className="booking-hotel__aggreement form-check">
      <input type="checkbox" className="form-check-input" />
      <p>By clicking the button below, you have agreed to our <a href="#" className="booking-hotel__aggreement-link">Privacy Policy</a> and <a href="#" className="booking-hotel__aggreement-link">Terms & Conditions.</a></p>
    </div>
  )
}

const FooterSection = (props: IProps) => {
  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__footer">
        <div className="booking-hotel__footer-total">
          <p>Total :</p>
          <div className="booking-hotel__footer-price">
            <h5>$ 2,350.00</h5>
            <a href="#" className="booking-hotel__footer-details">See pricing details</a>
          </div>
        </div>
        <button onClick={props.handleNextStep} type="button" className="btn btn-lg btn-success">Continue to Payment</button>
      </div>
    </div>
  )
}

export default BookingDetails