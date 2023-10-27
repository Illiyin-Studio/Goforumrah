import React, { useState, useEffect, useRef, forwardRef } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import printJs from 'print-js'
import Link from 'next/link'
import Image from 'next/image';
import logoText from '@/assets/images/logo_text.svg';
import logoTextDark from '@/assets/images/logo_text_dark.svg';
import { useReactToPrint } from 'react-to-print';



interface IProps {
  data: any;
  bookingDetailData: any;
  bookingPaymentData: any;
}
const BookingConfirmation = (props: IProps) => {

  // Handle print
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Booking Confirmation',
  });

  console.log('Booking Confrimation Page - Data :   ', props.data);
  console.log('Booking Confrimation Page - Detail :   ', props.bookingDetailData);
  console.log('Booking Confrimation Page - Payment :   ', props.bookingPaymentData);

  console.log(props)

  const facilitiesArray = props.data?.hotel_facilities?.split(',').slice(0, 3);
  console.log(facilitiesArray)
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
    <>
      <div className="container" >

        {/* <button className="btn btn-lg btn-success" onClick={handlePrint}>
          <SVGIcon src={Icons.Printer} width={20} height={20} />
          Print</button> */}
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
              <Link href={'/contact-us'} className="btn btn-lg btn-outline-success" target="_blank">Contact Us</Link>
              <button className="btn btn-lg btn-success" onClick={handlePrint}>
                <SVGIcon src={Icons.Printer} width={20} height={20} />
                Print</button>
            </div>
            {/* Booking Invoice */}
            <div className='booking-hotel__invoice' id='bookingHotelInvoice' ref={componentRef} >
              <Image className='d-flex justify-content-center w-100' src={logoTextDark} alt="Logo" width={300} />
              <div className="booking-hotel__invoice-wrapper--top">
                <div className='booking-hotel__invoice-top-header'>
                  <div className='booking-hotel__invoice-top-header booking-hotel__invoice-top-header--booking'>
                    <span className='booking-hotel__invoice-top-header-label'>Itinerary ID</span>
                    <div className='booking-hotel__invoice-top-header-value'>{props.bookingDetailData.id_hotel_booking}</div>
                  </div>
                  <div className="booking-hotel__confirmation-separator"></div>
                  <div className='booking-hotel__invoice-top-header booking-hotel__invoice-top-header--hotel'>
                    <span className='booking-hotel__invoice-top-header-label'>Hotel ID</span>
                    <div className='booking-hotel__invoice-top-header-value'>{props.data.id_hotel}</div>
                  </div>
                </div>
                <div className="booking-hotel__invoice-top-header">
                  <div className="booking-hotel__invoice-top-header">
                    <h4 className='booking-hotel__invoice-top-header--title'>
                      {props.data.property_name}
                    </h4>
                    <div className="booking-hotel__invoice-top-header-star">
                      {stars}
                    </div>
                  </div>
                  <p className='booking-hotel__invoice-top-header-address'>
                    {props.data.street_address}
                  </p>
                  <div className="booking-hotel__invoice-top-header-checkin">
                    <div className='booking-hotel__invoice-top-header-checkin--wrap'>
                      <span className='booking-hotel__invoice-top-header-checkin'>Checkin</span>
                      <span className='booking-hotel__invoice-top-header-checkin booking-hotel__invoice-top-header-checkin--date'>{new Date(props.data.checkin).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className='booking-hotel__invoice-top-header-checkin--wrap'>
                      <span>Checkout</span>
                      <span className='booking-hotel__invoice-top-header-checkin--date'>{new Date(props.data.checkout).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="booking-hotel__invoice-wrapper">
                <div className="booking-hotel__invoice-header">
                  <h4 className='booking-hotel__invoice-header-title'>Payment Details</h4>
                </div>
                <div className="booking-hotel__invoice-wrapper--payment">
                  <span>Card Type : Visa</span>
                  <span>Card Number : 1234 5678</span>
                  <span>CVV : 113</span>
                  <span>Expired Date : 09 / 2027</span>
                </div>
              </div> */}
              {/* <div className="booking-hotel__invoice-wrapper">
                <div className="booking-hotel__invoice-header">
                  <h4 className='booking-hotel__invoice-header-title'>Customer Details</h4>
                </div>
                <div className="booking-hotel__invoice-wrapper">
                  <div className="booking-hotel__invoice-wrapper">
                    <span>Full Name : Visa</span>
                    <span>Email : 1234 5678</span>
                    <span>Phone : +1</span>
                    <span>Title : Owner</span>
                  </div>
                </div>
              </div> */}
              {/* <div className="booking-hotel__invoice-wrapper">
                <div className="booking-hotel__invoice-header">
                  <h4 className='booking-hotel__invoice-header-title'>Hotel Details</h4>
                </div>
                <div className="booking-hotel__invoice-wrapper">
                  <div className="booking-hotel__invoice-wrapper">
                    <span>Full Name : Visa</span>
                    <span>Email : 1234 5678</span>
                    <span>Phone : +1</span>
                    <span>Title : Owner</span>
                  </div>
                </div>
              </div> */}
              <div className="booking-hotel__invoice-wrapper">
                <div className="booking-hotel__invoice-header">
                  <h4 className='booking-hotel__invoice-header-title'>Booking Details</h4>
                </div>
                <div className="booking-hotel__invoice-wrapper">
                  <table className='booking-hotel__invoice-booking'>
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Guest Name</th>
                        <th>Email</th>
                        <th>Room Name</th>
                        <th>Guets Per Room</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td className='booking-hotel__invoice-booking-important'>{props.bookingDetailData.fullname}</td>
                        <td>{props.bookingDetailData.email}</td>
                        <td className='booking-hotel__invoice-booking-important'>{props.data.hotel_layout[0].room_type}</td>
                        <td>{props.data.hotel_layout[0].guest_count}</td>
                        <td>{props.bookingDetailData.price_amount}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="booking-hotel__invoice-wrapper--includes">
                <div className='booking-hotel__invoice-top-header'>
                  <h4 className='booking-hotel__invoice-top-header-title'><i>Includes</i></h4>
                  <div className="booking-hotel__invoice-includes-wrapper">
                    {facilitiesArray && facilitiesArray.length > 0 ? (
                      facilitiesArray.map((facility, index) => (
                        facility ? (
                          <div key={index} className="hotel-details__desc-facilities-item">
                            {index === 0 && (
                              <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                            )}
                            {index === 1 && (
                              <SVGIcon src={Icons.FacilitiesRestauran} width={20} height={20} />
                            )}
                            {index === 2 && (
                              <SVGIcon src={Icons.FacilitiesWifi} width={20} height={20} />
                            )}
                            <p>{facility}</p>
                          </div>
                        ) : null
                      ))
                    ) : (
                      <h4>
                        <span><i>-</i></span>
                      </h4>
                    )}
                  </div>
                </div>
                <div className='booking-hotel__invoice-top-header'>
                  <h4 className='booking-hotel__invoice-top-header-title'><i>Special Request</i></h4>
                  <div className="booking-hotel__invoice-includes-wrapper">
                    {facilitiesArray && facilitiesArray.length > 0 ? (
                      facilitiesArray.map((facility, index) => (
                        facility ? (
                          <div key={index} className="hotel-details__desc-facilities-item">
                            {index === 0 && (
                              <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                            )}
                            {index === 1 && (
                              <SVGIcon src={Icons.FacilitiesRestauran} width={20} height={20} />
                            )}
                            {index === 2 && (
                              <SVGIcon src={Icons.FacilitiesWifi} width={20} height={20} />
                            )}
                            <p>{facility}</p>
                          </div>
                        ) : null
                      ))
                    ) : (
                      <h4>
                        <span><i>-</i></span>
                      </h4>
                    )}
                  </div>
                </div>
              </div>
            </div>
            {/* Booking Invoice */}
          </div>
          <div className="booking-hotel__confirmation-separator"></div>
          <div className="booking-hotel__confirmation-details">
            <div className="booking-hotel__confirmation-content" id="bookingHotelConfirmation">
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
                    {/* <a href="#" className="booking-hotel__confirmation-content__info-text--link"> Change email</a> */}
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

    </>
  )
}

// const BookingHotelInvoce = forwardRef((props, ref) => {
//   const componentRef = useRef();

//   return (
//     <div className='booking-hotel__invoice' id='bookingHotelInvoice' ref={componentRef}>
//       <Image className='d-flex justify-content-center w-100' src={logoTextDark} alt="Logo" width={300} />
//       <div className="booking-hotel__invoice-wrapper">
//         <div className="booking-hotel__invoice-header">
//           <h4 className='booking-hotel__invoice-header-title'>Payment Details</h4>
//         </div>
//         <div className="booking-hotel__invoice-wrapper--payment">
//           <span>Card Type : Visa</span>
//           <span>Card Number : 1234 5678</span>
//           <span>CVV : 113</span>
//           <span>Expired Date : 09 / 2027</span>
//         </div>
//       </div>
//       <div className="booking-hotel__invoice-wrapper">
//         <div className="booking-hotel__invoice-header">
//           <h4 className='booking-hotel__invoice-header-title'>Customer Details</h4>
//         </div>
//         <div className="booking-hotel__invoice-wrapper">
//           <div className="booking-hotel__invoice-wrapper">
//             <span>Full Name : Visa</span>
//             <span>Email : 1234 5678</span>
//             <span>Phone : +1</span>
//             <span>Title : Owner</span>
//           </div>
//         </div>
//       </div>
//       <div className="booking-hotel__invoice-wrapper">
//         <div className="booking-hotel__invoice-header">
//           <h4 className='booking-hotel__invoice-header-title'>Hotel Details</h4>
//         </div>
//         <div className="booking-hotel__invoice-wrapper">
//           <div className="booking-hotel__invoice-wrapper">
//             <span>Full Name : Visa</span>
//             <span>Email : 1234 5678</span>
//             <span>Phone : +1</span>
//             <span>Title : Owner</span>
//           </div>
//         </div>
//       </div>
//       <div className="booking-hotel__invoice-wrapper">
//         <div className="booking-hotel__invoice-header">
//           <h4 className='booking-hotel__invoice-header-title'>Booking Details</h4>
//         </div>
//         <div className="booking-hotel__invoice-wrapper">
//           <table>
//             <tr>
//               <th>No</th>
//               <th>Guest Name</th>
//               <th>Email</th>
//               <th>Hotel Name</th>
//               <th>Qty</th>
//               <th>Price / 1 Unit</th>
//               <th>Total</th>
//             </tr>
//             <tr>
//               <td>1</td>
//               <td>Laksamana AryaPutra</td>
//               <td>laksamana.arya1412@gmail.com</td>
//               <td>Savana Hotel</td>
//               <td>1</td>
//               <td>$120.98</td>
//               <td>$120.98</td>
//             </tr>
//           </table>
//         </div>
//       </div>
//     </div>
//   )
// })



export default BookingConfirmation