import LoadingOverlay from '@/components/loadingOverlay'
import { callAPI } from '@/lib/axiosHelper'
import { PaymentIntent, StripePaymentElementOptions } from '@stripe/stripe-js'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'

export const getServerSideProps: GetServerSideProps<{
  hotelID: number
  hotelBookingID: number
  paymentIntent: string
  status: string
}> = async (context) => {
  // console.log({ test: context.query });

  const paymentIntent = context.query?.payment_intent as string
  const redirectStatus = context.query?.redirect_status as string

  const { ok, data, status, error } = await callAPI('/hotel-booking/details', 'POST', { payment_intent: paymentIntent })

  // console.log({ ok, data, status, error });
  if (ok && data?.id_hotel_booking && data?.id_hotel) {
    return {
      props: {
        hotelID: data.id_hotel,
        hotelBookingID: data.id_hotel_booking,
        paymentIntent: paymentIntent,
        status: redirectStatus
      }
    }
  }

  return {
    notFound: true,
  }
}


export default function Page({
  hotelID,
  hotelBookingID,
  paymentIntent,
  status
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter()
  const [error, setError] = useState<string>('')

  useEffect(() => {
    (async () => {
      const payload = {
        id_hotel_booking: hotelBookingID
      }

      if (status === 'succeeded') {
        const { ok } = await callAPI('/hotel-booking/confirm', 'POST', payload, true)

        if (!ok) {
          return setError('Stripe succeeded but failed to update booking status on our server');
        }

        router.replace(`/booking/hotel/${hotelID}/${hotelBookingID}/complete`)
      } else if (status === 'processing') {
        // Processing the order
      } else {
        const { ok } = await callAPI('/hotel-booking/cancel', 'POST', payload, true)

        if (!ok) {
          return setError('Stripe canceled but failed to update booking status on our server');
        }

        router.replace(`/`)
      }
    })()
  }, [])


  return (
    <LoadingOverlay title={error ? 'An Error Occured' : ''} subtitle={error || ''} />
  )
}