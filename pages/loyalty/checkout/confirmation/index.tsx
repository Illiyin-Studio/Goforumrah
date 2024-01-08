import React, { useState, useEffect, useRef, forwardRef } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import Link from 'next/link'
import Image from 'next/image';
import logoText from '@/assets/images/logo_text.svg';
import logoTextDark from '@/assets/images/logo_text_dark.svg';
import { useReactToPrint } from 'react-to-print';
import { useRouter } from 'next/router'

interface IProps {
  data: any;
  bookingDetailData?: any;
  bookingPaymentData?: any;
}
const BookingConfirmation = (props: IProps) => {
  const data = props;
  const router = useRouter()
  // console.log("data BookingConfrimation / Completed index : ", data)

  const pageStyle = `
    @page {
        size: A3;
    }

    @media all {
        .pagebreak {
          display: none;
        }
      }

    @media print {

    .pagebreak {
      page-break-before: always;
    }

    @supports (-webkit-print-color-adjust: exact) {
      body {
        -webkit-print-color-adjust: exact;
      }
    }
  }
  `;

  // Handle print
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `${data?.data?.fullname}-${data?.data?.id_hotel_booking}-${data?.data?.property_name} [${data?.data?.id_hotel}]`,
    pageStyle
  });

  const paymentRef = useRef();
  const handlePaymentPrint = useReactToPrint({
    content: () => paymentRef.current,
    documentTitle: `${data?.data?.fullname}-${data?.data?.id_hotel_booking}-${data?.data?.property_name} [${data?.data?.id_hotel}]`,
    pageStyle
  });
  
  const facilitiesObj = data?.data?.hotel_facilities;

  const starRating = data?.data?.hotel?.star_rating;
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const starColor = starRating >= i ? "#EECA32" : "#D9E0E4";
    stars.push(<SVGIcon key={i} src={Icons.Star} width={24} height={24} color={starColor} />);
  }

  return (
    <>
      <div className="container" >
        <div className="loyalty-checkout__confirmation">
          <div className="loyalty-checkout__confirmation-heading">
            <div className="loyalty-checkout__confirmation-heading-icon">
              <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
            </div>
            <div className="loyalty-checkout__confirmation-heading-text">
              <p className="loyalty-checkout__confirmation-heading-text--name">Thanks, John!</p>
              <h4>Loyalty Program is Active</h4>
            </div>
          </div>
          <div className="loyalty-checkout__confirmation-card">
            <div className="loyalty-checkout__confirmation-card-heading">
              <BlurPlaceholderImage src={logoTextDark} alt={'Brand Logo'} width={146} height={26} />
              <p>Loyalty Program</p>
            </div>
            <div className='loyalty-checkout__confirmation-card-body'>
              <h5>Standard Plus</h5>
              <p>Book flights to a destination popular with travelers from Indonesia</p>
            </div>
          </div>
          <button className='btn btn-outline-success' onClick={() => {router.push('/')}}>Back To Home</button>
        </div>
      </div>

    </>
  )
}



export default BookingConfirmation