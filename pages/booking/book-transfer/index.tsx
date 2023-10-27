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
import BookingCar from '@/components/pages/booking/book-transfer'
import BookingFlights from '@/components/pages/booking/flights'
import BookingBookTransfer from '@/components/pages/booking/book-transfer'
import BookingTourPackage from '@/components/pages/booking/tour'
import { getSession, useSession } from "next-auth/react"

const Booking = () => {
  const router = useRouter();
  const service = Services.Hotel
  const session = useSession();

  //Retrive Data from API
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id, checkin, checkout } = router.query;
  console.log(id, checkin, checkout);

  return (
    <Layout>
      <Navbar showCurrency={true}/>
      <BookingCar />
      <Footer />
    </Layout>
  )
}

export default Booking