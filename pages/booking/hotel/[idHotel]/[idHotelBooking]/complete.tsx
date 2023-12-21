import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import moment from 'moment'
import { callAPI } from '@/lib/axiosHelper'
import { Services } from '@/types/enums'
import { getEnumAsArray } from '@/lib/enumsHelper'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import BookingHotel from '@/components/pages/booking/hotels'
import BookingFlights from '@/components/pages/booking/flights'
import BookingBookTransfer from '@/components/pages/booking/book-transfer'
import BookingTourPackage from '@/components/pages/booking/tour'
import { getSession, useSession } from "next-auth/react"
import LoadingOverlay from '@/components/loadingOverlay/index'
import BookingHeader from '@/components/pages/booking/header'
import BookingPayment from '@/components/pages/booking/hotels/payment'
import BookingConfirmation from '@/components/pages/booking/hotels/confirmation'

// Retrieve Data from APIs
export async function getServerSideProps(context) {
  const idHotelBooking = context.params?.idHotelBooking;

  // Fetch data based on the id here
  // For example, you can fetch data from a database

  return {
    props: {
      idHotelBooking,
      // Add other data fetched based on the id
    },
  };
}

interface IProps {
  idHotelBooking: any
}
const Booking = (props: IProps) => {
  const router = useRouter();
  const service = Services.Hotel
  const session = useSession();

  const { idHotelBooking } = props;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchDataHotel = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/hotel-booking/detail', 'POST', {id_hotel_booking: idHotelBooking}, true)
        if(data?.status === 0){
          router.push(`/booking/hotel/${data?.id_hotel}/${data?.id_hotel_booking}`);
        }
        setData(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };
    if (service === Services.Hotel) {
      fetchDataHotel();
    } else {
      setLoading(false);
    }
  }, [router.query]);

  if (loading) {
    return <LoadingOverlay />
  }

  if (error) {
    return {
      notFound: true,
    }
  }

  if (session.status === "unauthenticated") {
    router.push(`/hotel/detail?id=${data?.id_hotel}&checkin=${data?.checkin}&checkout=${data?.checkout}&status=unauthenticated`);
  }

  const handlePreviousStep = () => {
    router.back();
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  console.log("data fetched on booking payment hotel : ", data)

  return (
    <>
      <Layout>
        <Navbar showCurrency={true} selectedServiceTab={service} />
          <main className="booking-hotel booking-flight">
            <BookingHeader current={'confirmation'} handlePreviousStep={handlePreviousStep} />
            <BookingConfirmation data={data} />
          </main>
        <Footer />
      </Layout>
    </>
  )
}

export default Booking