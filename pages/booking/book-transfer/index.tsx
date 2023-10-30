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
import BookingCar from '@/components/pages/booking/book-transfer'
import { getSession, useSession } from "next-auth/react"

const Booking = () => {
  const router = useRouter();
  const service = Services.BookTransfer
  const session = useSession();

  //Retrive Data from API
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id : id_car_business_fleet, checkin, checkout} = router.query;
  // console.log("id_car_business_fleet : ", id_car_business_fleet);
  // console.log("checkin : ", checkin);
  // console.log("checkout : ", checkout);
  
  if (session.status === "unauthenticated") {
    router.push(`/car/detail?id=${id_car_business_fleet}&checkin=${checkin}&checkout=${checkout}&status=unauthenticated`);  
  }

  // useEffect(() => {
  //   if(data) return

  //   const fetchData = async () => {
        
  //     const payload = {
  //       id_car_business_fleet: id_car_business_fleet,
  //       pickup_date_time: checkin,
  //       dropoff_date_time: checkout,
  //     };
  //     try {
  //       const { status, data, ok, error } = await callAPI('/car-business-booking/car-details', 'POST', payload, true);
  //       console.log(status, data, ok, error);
  //       setData(data)
  //       setLoading(false)
  //     } catch (error) {
  //       return {
  //         notFound: true,
  //       };
  //     }
  //   }

  //   fetchData();
  // }, []); // Trigger the fetch when the currentPage changes

  return (
    <Layout>
      <Navbar showCurrency={true} selectedServiceTab={service}/>
      <BookingCar data={data}/>
      <Footer />
    </Layout>
  )
}

export default Booking