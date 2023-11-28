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

interface IProps {
}

const Booking = (props: IProps) => {
  const router = useRouter();
  const service = Services.Hotel
  const session = useSession();

  //Retrive Data from API
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id, checkin, checkout } = router.query;
  console.log("Router Query : ", id, checkin, checkout);

  if (session.status === "unauthenticated") {
    router.push(`/hotel/detail?id=${id}&checkin=${checkin}&checkout=${checkout}&status=unauthenticated`);
  }

  useEffect(() => {
    const fetchDataHotel = async () => {

      const isCheckinValid = moment(checkin, 'YYYY-MM-DD', true).isValid();
      const isCheckoutValid = moment(checkout, 'YYYY-MM-DD', true).isValid();

      if (!isCheckinValid || !isCheckoutValid) {
        return {
          notFound: true,
        };
      }

      const payload = {
        id_hotel: id,
        check_in: checkin.toString(),
        check_out: checkout.toString()
      }

      try {
        const { status, data, ok, error } = await callAPI('/hotel/detail', 'POST', payload)
        const updatedData = {
          ...data,
          checkin,
          checkout
        };
        setData(updatedData);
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

  return (
    <Layout>
      <Navbar showCurrency={true} selectedServiceTab={service} />
      <BookingHotel data={data} />
      <Footer />
    </Layout>
  )
}

export default Booking