import LoadingOverlay from '@/components/loadingOverlay'
import { callAPI } from '@/lib/axiosHelper'
import { PaymentIntent } from '@stripe/stripe-js'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'

const Page = () => {
  const router = useRouter()
  const [error, setError] = useState<string>('')

  const paymentIntent: string = router.query?.payment_intent as string
  const redirectStatus: PaymentIntent.Status = router.query?.redirect_status as PaymentIntent.Status

  useEffect(() => {
    if (!redirectStatus) return

    (async () => {
      const payload = {
        payment_intent: paymentIntent,
        redirect_status: redirectStatus
      }

      const { ok } = await callAPI('/hotel-booking/stripe-update', 'POST', payload, true)

      if (!ok) {
        setError('Failed to update booking status on our server');
      }

      // TODO: Redirect to complete booking page
    })()
  }, [redirectStatus])


  return (
    <LoadingOverlay title={error ? 'An Error Occured' : ''} subtitle={error || ''} />
  )
}

export default Page