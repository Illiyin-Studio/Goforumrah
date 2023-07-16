import { useState } from "react"
import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import Link from "next/link"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons, Images } from "@/types/enums"
import { BlurPlaceholderImage } from "@/components/elements/images"
import hotelMapLocation from '@/assets/images/sidemenu_maps.png'


export default function PartnerHotel() {  
  return (
    <Layout>
      <Navbar showCurrency={true} showNotification={true} loggedIn={true} />
      <div className="agent-booking">
        <div className="container">        
        <Breadcrumb />  
        <BookingHeader />
        <BookingContent />
        </div>
      </div> 
    </Layout>
  )
}

const Breadcrumb = () => {
  return (
    <div className="hotel-details__header-breadcrumb">
      <Link className="hotel-details__header-breadcrumb--link" href="#">Report</Link>
      <p>/</p>      
      <p className="hotel-details__header-breadcrumb--current">Booking Details</p>
    </div>
  )
}

const BookingHeader = () => {
  return (
    <div className="agent-booking__summary">
      <div className="agent-booking__summary-header">
        <h3>Booking details</h3>
        <button className="btn btn-lg btn-success"><SVGIcon src={Icons.Printer} width={20} height={20} />Print Invoice</button>
      </div>
      <div className="agent-booking__summary-list">
        <div className="agent-booking__summary-list-item">
          <p className="agent-booking__summary-list-label">Booking ID</p>
          <p className="agent-booking__summary-list-text">#1122334455</p>
        </div>  
        <div className="agent-booking__summary-list-item">
          <p className="agent-booking__summary-list-label">Guest name</p>
          <p className="agent-booking__summary-list-text">Eleanor Pena</p>
        </div>  
        <div className="agent-booking__summary-list-item">
          <p className="agent-booking__summary-list-label">Email</p>
          <p className="agent-booking__summary-list-text">Devomelane@gmail.com</p>
        </div>  
        <div className="agent-booking__summary-list-item">
          <p className="agent-booking__summary-list-label">Phone Number</p>
          <p className="agent-booking__summary-list-text">+966 11123 4567</p>
        </div>  
        <div className="agent-booking__summary-list-item">
          <p className="agent-booking__summary-list-label">Status</p>
          <p className="agent-booking__summary-list-chips agent-booking__summary-list-chips--completed">Complete</p>
        </div>  
        <div className="agent-booking__summary-list-item">
          <p className="agent-booking__summary-list-label">Paid on</p>
          <p className="agent-booking__summary-list-text">20/02/23</p>
        </div>  
      </div>
    </div>
  )
}
const BookingContent = () => { 
  return(
    <div className="agent-booking__content">
      <div className="agent-booking__wrapper">
        <div className="agent-booking__hotel">
          <div className="agent-booking__hotel-detail">
            <BlurPlaceholderImage alt="" src={Images.Placeholder} width={120} height={100} />
            <div className="agent-booking__hotel-detail__text">
              <p className="agent-booking__hotel-detail__name">Sheraton Makkah Jabal Al Kaaba Hotel</p>
              <p className="agent-booking__hotel-detail__desc">Twin Room (Standard)</p>
            </div>
            <button className="btn btn-lg btn-success">Live view</button>
          </div>
          <div className="agent-booking__hotel-checkin">
            <div className="agent-booking__hotel-checkin__box">
              <div className="agent-booking__hotel-checkin__icon">
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
              </div>
              <div className="agent-booking__hotel-checkin__text">
                <p>Check-in</p>
                <div className="agent-booking__hotel-checkin__text-date">
                  <p>Sept 28, 2022</p>
                  <div className="agent-booking__hotel-checkin__text-time">
                    <p>(06:00)</p>
                    <p>-</p>
                    <p>(21:00)</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="agent-booking__hotel-checkin__box">
              <div className="agent-booking__hotel-checkin__icon">
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
              </div>
              <div className="agent-booking__hotel-checkin__text">
                <p>Check-out</p>
                <div className="agent-booking__hotel-checkin__text-date">
                  <p>Sept 29, 2022</p>
                  <div className="agent-booking__hotel-checkin__text-time">
                    <p>(06:00)</p>
                    <p>-</p>
                    <p>(21:00)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="agent-booking__hotel-divider"></div>
          <div className="agent-booking__room">
            <div className="agent-booking__room-box">
              <p>Duration</p>
              <div className="agent-booking__room-desc">
                <SVGIcon src={Icons.SunHorizon} width={20} height={20} />
                <p>1 day</p>
              </div>
            </div>
            <div className="agent-booking__room-box">
              <p>Room</p>
              <div className="agent-booking__room-desc">
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                <p>1 Room</p>
              </div>
            </div>
            <div className="agent-booking__room-box">
              <p>Guest</p>
              <div className="agent-booking__room-desc">
                <SVGIcon src={Icons.Users} width={20} height={20} />
                <p>1 Guest</p>
              </div>
            </div>
          </div>
          <div className="agent-booking__location">
            <p>Location</p>
            <div className="agent-booking__location-inner">
              <div className="agent-booking__location-map">
                <BlurPlaceholderImage src={hotelMapLocation} alt="Trending City" width={240} height={117} />
                <div className="agent-booking__location-map-overlay"></div>
                <button className="agent-booking__location-map-button btn btn-sm btn-success">
                  <SVGIcon src={Icons.Upload} width={20} height={20} />
                  Upload
                </button>
              </div>
              <div className="agent-booking__location-text">
                <p>King Abdulaziz International Airport - Jeddah</p>
                <div className="agent-booking__location-address">
                  <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
                  <p>318, Federal circle, JFK Airport, USA 11432</p>
                </div>
              </div>
            </div>
          </div>
          <div className="agent-booking__facilities">
            <p>Fasilities</p>
            <div className="agent-booking__facilities-list">
              <div className="agent-booking__facilities-box">
                <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                <p>4 Seats</p>
              </div>
              <div className="agent-booking__facilities-box">
                <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                <p>4 Doors</p>
              </div>
              <div className="agent-booking__facilities-box">
                <SVGIcon src={Icons.AirConditioner} width={20} height={20} />
                <p>Manual</p>
              </div>
              <div className="agent-booking__facilities-box">
                <SVGIcon src={Icons.Barbel} width={20} height={20} />
                <p>Air Conditioning</p>
              </div>
              <Link href="#" className="btn btn-lg btn-outline-success agent-booking__facilities-button">Show more facilities</Link>
            </div>
          </div>
        </div>
        <div className="agent-booking__additional">
          <p className="agent-booking__additional-title">Additional information</p>
          <p className="agent-booking__additional-desc">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
      </div>
      <div className="agent-booking__manage">
        <p className="agent-booking__manage-title">Manage your Booking</p>
        <div>
          <Link href="#" className="agent-booking__manage-list">
            <SVGIcon src={Icons.User} className="agent-booking__manage-list-icon" width={24} height={24} />
            <p>Edit guest details</p>
            <SVGIcon src={Icons.ArrowRight} className="agent-booking__manage-list-arrow" width={24} height={24} />
          </Link>
          <Link href="#" className="agent-booking__manage-list">
            <SVGIcon src={Icons.Pencil} className="agent-booking__manage-list-icon" width={24} height={24} />
            <p>Change your room</p>
            <SVGIcon src={Icons.ArrowRight} className="agent-booking__manage-list-arrow" width={24} height={24} />
          </Link>
          <Link href="#" className="agent-booking__manage-list">
            <SVGIcon src={Icons.SandClock} className="agent-booking__manage-list-icon" width={24} height={24} />
            <p>Reschedule</p>
            <SVGIcon src={Icons.ArrowRight} className="agent-booking__manage-list-arrow" width={24} height={24} />
          </Link>          
          <Link href="/cancelation/hotel/reason/" className="agent-booking__manage-list agent-booking__manage-list--cancel">
            <SVGIcon src={Icons.Cancel} width={24} height={24} />
            <p>Cancel booking</p>
            <SVGIcon src={Icons.ArrowRight} className="agent-booking__manage-list-arrow" width={24} height={24} />
          </Link>
        </div>
      </div>
    </div>  
  )
}