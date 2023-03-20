import React, { useState } from 'react'
import { getEnumAsArray } from '@/lib/enumsHelper'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import BookingHeader from '@/components/pages/booking/header'
import BookingDetails from '@/components/pages/booking/hotels/details'
import BookingConfirmation from '@/components/pages/booking/hotels/confirmation'
import BookingPayment from '@/components/pages/booking/hotels/payment'

type WizardStep = 'details' | 'payment' | 'confirmation'

const BookingHotel = () => {
  const [activeStep, setActiveStep] = useState<WizardStep>('details')

  const handleNextStep = () => {
    const nextSteps = {
      'details': 'payment',
      'payment': 'confirmation'
    }

    const nextStep = nextSteps[activeStep]
    nextStep && setActiveStep(nextStep)
  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'confirmation': 'payment',
      'payment': 'details'
    }

    const previousStep = previousSteps[activeStep]
    previousStep && setActiveStep(previousStep)
  }

  return (
    <main className="booking-hotel">
      <BookingHeader current={activeStep} />
      {activeStep === 'details' && <BookingDetails handleNextStep={handleNextStep} />}
      {activeStep === 'payment' && <BookingPayment handleNextStep={handleNextStep} />}
      {activeStep === 'confirmation' && <BookingConfirmation />}
    </main>
  )
}

export default BookingHotel