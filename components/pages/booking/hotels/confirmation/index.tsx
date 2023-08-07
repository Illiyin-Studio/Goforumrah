import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'


interface IProps {
  data: any;
  bookingDetailData: any;
  bookingPaymentData: any;
}
const BookingConfirmation = (props: IProps) => {
  console.log('Booking Confrimation Page - Data :   ', props.data);
  console.log('Booking Confrimation Page - Detail :   ', props.bookingDetailData);
  console.log('Booking Confrimation Page - Payment :   ', props.bookingPaymentData);

  
  const starRating = props.data.star_rating;

  let stars = [];  
  if (starRating >= 1) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 2) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 3) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 4) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 5) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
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
          <div className="booking-hotel__confirmation-content">
            <div className="booking-hotel__confirmation-content__title">
              <h5>{props.data.property_name} </h5>
              <div className="booking-hotel__confirmation-content__title-location">
                <SVGIcon src={Icons.MapPin} width={24} height={24} />
                <p className="booking-hotel__confirmation-content__title-location">Hotel in {props.data.city}, {props.data.country}</p>
              </div>
              <div className="booking-hotel__confirmation-content__title-rating">
                {stars}
              </div>
            </div>
            <div className="booking-hotel__confirmation-content__details">
              <p>{props.data.hotel_layout[0].room_type}</p>
              <div className="booking-hotel__confirmation-content__details-row">
                <div className="booking-hotel__confirmation-content__details-row">
                  <SVGIcon src={Icons.Moon} width={20} height={20} />
                  <p>{Math.ceil(Number(new Date(props.data.checkout)) - Number(new Date(props.data.checkin))) / (1000 * 60 * 60 * 24)} nights</p>
                </div>
                <div className="booking-hotel__confirmation-content__details-dot"></div>
                <div className="booking-hotel__confirmation-content__details-row">
                  <SVGIcon src={Icons.Users} width={20} height={20} />
                  <p>{props.data.hotel_layout[0].guest_count} people</p>
                </div>
              </div>
              <div className="booking-hotel__confirmation-content__details-schedule">
                <div className="booking-hotel__confirmation-content__details-schedule-type">
                  <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                  <p>Check-in Time : </p>
                </div>
                <p>{new Date(props.data.checkin).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
              <div className="booking-hotel__confirmation-content__details-schedule">
                <div className="booking-hotel__confirmation-content__details-schedule-type">
                  <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                  <p>Check-out Time : </p>
                </div>
                <p>{new Date(props.data.checkout).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
              <div className="booking-hotel__confirmation-separator"></div>
            </div>
            <div className="booking-hotel__confirmation-content__info">
              <div className="booking-hotel__confirmation-content__info-rows">
                <SVGIcon className="booking-hotel__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                <div className="booking-hotel__confirmation-content__info-text">
                  We’ve sent your confirmation email to
                  <span className="booking-hotel__confirmation-content__info-text--highlighted"> {props.bookingDetailData.email}.</span>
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
                  <span className="booking-hotel__confirmation-content__info-text--handler"> {props.data.property_name}.</span>
                  <a href="#" className="booking-hotel__confirmation-content__info-text--link"> Click here </a>
                  for the  payment details.
                </div>
              </div>
            </div>
          </div>
          {props.data.hotel_photo.length > 0 ? (
            props.data.hotel_photo.slice(0, 1).map((photo, index) => (
              <BlurPlaceholderImage key={index} src={photo.photo} className="booking-hotel__confirmation-image" alt="Hotel Preview" width={400} height={400} />
            ))
          ) : (
            <BlurPlaceholderImage className="booking-hotel__confirmation-image" src={Images.Placeholder} alt="Hotel Preview" width={400} height={400} />
          )}
        </div>

      </div>
    </div>
  )
}



export default BookingConfirmation