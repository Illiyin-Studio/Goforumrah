import React from 'react'
import { Services } from '@/types/enums'
import { getEnumAsArray } from '@/lib/enumsHelper'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import BookingHotel from '@/components/pages/booking/hotels'
import BookingFlights from '@/components/pages/booking/flights'
import BookingBookTransfer from '@/components/pages/booking/book-transfer'
import BookingTourPackage from '@/components/pages/booking/hotels'

interface IProps {
  service: Services
}

const Booking = (props: IProps) => {
  const { service } = props
  const pages = {
    [Services.Hotel]: <BookingHotel />,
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