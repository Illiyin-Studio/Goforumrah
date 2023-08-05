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

interface IProps {
  service: Services
}

const Booking = (props: IProps) => {
  const router = useRouter();  

  //Retrive Data from API
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id, checkin, checkout } = router.query;
  console.log(id, checkin, checkout);
  
  useEffect(() => {
    const fetchData = async () => {     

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
        // const { hotel_amenities, hotel_facilities, hotel_layout, hotel_photo, hotel_policies } = data;
        // if (hotel_amenities.length === 0 || !hotel_facilities || hotel_layout.length === 0 || hotel_photo.length === 0 || !hotel_policies) {
        //   throw new Error('Data is empty or null');
        // }
    
        setData(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };
    fetchData();
  }, [router.query]);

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