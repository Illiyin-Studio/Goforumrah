import React, { useState } from 'react'
import { getEnumAsArray } from '@/lib/enumsHelper'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import BookingHeader from '@/components/pages/booking/header'
import BookingDetails from '@/components/pages/booking/tour/details'
import BookingConfirmation from '@/components/pages/booking/tour/confirmation'
import BookingPayment from '@/components/pages/booking/tour/payment'

type WizardStep = 'details' | 'payment' | 'confirmation'

interface TourProps {
  data: any;
}
const BookingTourPackage = (props: TourProps) => {
  const [activeStep, setActiveStep] = useState<WizardStep>('details')

  const { data } = props

  console.log('Data on Component: ', data);


  const handleNextStep = () => {
    const nextSteps = {
      'details': 'payment',
      'payment': 'confirmation'
    }

    const nextStep = nextSteps[activeStep]

    if (!nextStep) return

    setActiveStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'confirmation': 'payment',
      'payment': 'details'
    }

    const previousStep = previousSteps[activeStep]

    if (!previousStep) return

    setActiveStep(previousStep)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <main className="booking-hotel booking-flight">
      <BookingHeader current={activeStep} handlePreviousStep={handlePreviousStep} />
      {activeStep === 'details' && <BookingDetails handleNextStep={handleNextStep} data={data} />}
      {activeStep === 'payment' && <BookingPayment handleNextStep={handleNextStep} />}
      {activeStep === 'confirmation' && <BookingConfirmation />}
    </main>
  )
}

export default BookingTourPackage