import React from 'react'
import { getEnumAsArray } from '@/lib/enumsHelper'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import BookingDetails from '@/components/pages/booking/details'
import BookingConfirmation from '@/components/pages/booking/confirmation'
import BookingPayment from '@/components/pages/booking/payment'

interface IProps {
  service: Steps
}

enum Steps {
  Details = 'details',
  Confirmation = 'confirmation',
  Payment = 'payment'  
}

const Booking = (props: IProps) => {
  const { service } = props
  const pages = {
    [Steps.Details]: <BookingDetails />,
    [Steps.Payment]: <BookingPayment />,
    [Steps.Confirmation]: <BookingConfirmation />,    
  }

  return (
    <Layout>
      <Navbar showCurrency={true} />
      {pages[service]}
      <Footer />
    </Layout>
  )
}

export async function getStaticPaths() {
  return {
    paths: getEnumAsArray(Steps).map((key) => ({ params: { service: Steps[key] } })),
    fallback: false
  }
}

export async function getStaticProps(context) {
  return {
    props: { service: context.params.service },
  }
}

export default Booking