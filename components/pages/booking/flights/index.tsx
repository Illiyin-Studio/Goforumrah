import React, { useState } from 'react'
import BookingHeader from '@/components/pages/booking/header'
import BookingDetails from '@/components/pages/booking/flights/details'
import BookingConfirmation from '@/components/pages/booking/flights/confirmation'
import BookingPayment from '@/components/pages/booking/flights/payment'

type WizardStep = 'details' | 'payment' | 'confirmation'

interface IProps {
  data: any
}

const BookingFlights = ({ data }: IProps) => {
  const [activeStep, setActiveStep] = useState<WizardStep>('details')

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
    <main className="booking-hotel">
      <BookingHeader current={activeStep} handlePreviousStep={handlePreviousStep} />
      {activeStep === 'details' && <BookingDetails data={data} handleNextStep={handleNextStep} />}
      {activeStep === 'payment' && <BookingPayment handleNextStep={handleNextStep} />}
      {activeStep === 'confirmation' && <BookingConfirmation />}
    </main>
  )
}

export default BookingFlights