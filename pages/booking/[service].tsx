import React from 'react'
import { useState, useEffect } from 'react'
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

interface IProps {
  service: Services
}

const Booking = (props: IProps) => {
  

  //Retrive Data from API
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      const id_hotel = 1;
      const check_in = '2023-10-01';
      const check_out = '2023-10-03';

      const payload = {
        id_hotel,
        check_in,
        check_out
      }

      try {
        const { status, data, ok, error } = await callAPI('/hotel/detail', 'POST', payload)
        setData(data);
        // console.log(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return {
      notFound: true,
    }
  }


  const { service } = props
  const pages = {
    [Services.Hotel]: <BookingHotel data={data} />,
    [Services.Flights]: <BookingFlights />,
    [Services.BookTransfer]: <BookingBookTransfer />,
    [Services.TourPackage]: <BookingTourPackage />,
  }

  return (
    <Layout>
      <Navbar showCurrency={true} selectedServiceTab={service} />
      {pages[service]}
      <Footer />
    </Layout>
  )
}

export async function getStaticPaths() {
  return {
    paths: getEnumAsArray(Services).map((key) => ({ params: { service: Services[key] } })),
    fallback: false
  }
}

export async function getStaticProps(context) {
  return {
    props: { service: context.params.service },
  }
}

export default Booking