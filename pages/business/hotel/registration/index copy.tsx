import Layout from '@/components/layout'
import React, { useState } from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import categoryBack from '@/assets/images/arrow_left_green.svg'
import hotelImage from '@/assets/images/hotel_category.png'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getEnumAsArray } from '@/lib/enumsHelper'
import useFetch from '@/hooks/useFetch'
import { HotelCategory } from '@/types/types'
import { useSession } from 'next-auth/react'

import SelectCategory from '@/components/pages/business/hotel/registration'
import BasicInfo from '@/components/pages/business/hotel/registration/basicInfo'
import LayoutPricing from '@/components/pages/business/hotel/registration/layoutPricing'
import Facilities from '@/components/pages/business/hotel/registration/facilities'
import Amenities from '@/components/pages/business/hotel/registration/amenities'
import Photos from '@/components/pages/business/hotel/registration/photos'
import Policies from '@/components/pages/business/hotel/registration/policies'
import Payment from '@/components/pages/business/hotel/registration/payment'

enum Step {
  BasicInfo = 'basic-info',
  Layout = 'layout',
  Facilities = 'facilities',
  Amenities = 'amenities',
  Photo = 'photo',
  Policies = 'policies',
  Payment = 'payment',
}

type StepKey = keyof typeof Step
type StepValue = typeof Step[StepKey]
const stepKeys = getEnumAsArray(Step)

interface IProps {
  step: StepKey
}

interface FormData {
  id_hotel_category?: number
}

const HotelRegistration = (props: IProps) => {
  const router = useRouter()
  const { data, status } = useSession()
  const currentStep: StepValue = router.query?.s as StepValue
  const id = router.query?.id

  const { ok: isCategoriesOK, data: categories, loading: isCategoriesLoading }: {
    loading: boolean
    data: HotelCategory[] | null
    ok: boolean
    error: string
  } = useFetch('/hotel-category/show', 'POST', null, true)
  const [selectedCategory, setSelectedCategory] = useState<number>(-1) // Index of categories

  if (!(!currentStep || currentStep === Step.BasicInfo) && !id) {
    return router.replace('/business/hotel/registration')
  }

  const handlePreviousStep = () => {
    const currentStepIndex = stepKeys.findIndex(key => Step[key] === currentStep)

    if (!(currentStepIndex > 0)) return

    router.push({
      pathname: router.pathname,
      query: currentStepIndex === 0 ? {} : {
        s: Step[stepKeys[currentStepIndex - 1]]
      }
    })
  }

  const handleNextStep = () => {
    const currentStepIndex = stepKeys.findIndex((key) => Step[key] === currentStep)

    if (!(currentStepIndex >= -1 && currentStepIndex < stepKeys.length - 1)) return

    router.push({
      pathname: router.pathname,
      query: {
        s: Step[stepKeys[currentStepIndex + 1]]
      }
    })
  }



  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      {!(status === 'authenticated') ? (
        <div className='d-flex flex-column align-items-center justify-content-center text-center' style={{ minHeight: 'calc(100vh - 80px)' }}>Loading...</div>
      ) : (
        <>
          {!currentStep ? (
            <SelectCategory
              loading={isCategoriesLoading}
              categories={categories as HotelCategory[] | null}
              selectedIndex={selectedCategory}
              onUpdateSelectedIndex={(index) => setSelectedCategory(index)}
              onSubmit={() => {
                if (selectedCategory > -1) handleNextStep()
              }}
            />
          ) : (
            <>
              {currentStep === Step.BasicInfo && (
                <BasicInfo
                  categoryId={selectedCategory > -1 ? categories[selectedCategory].id_hotel_category : -1}
                  userName={data.user.name}
                  onCancel={() => handlePreviousStep()}
                  onSubmit={() => handleNextStep()}
                />
              )}
              {currentStep === Step.Layout && (
                <LayoutPricing
                  id={1}
                  onCancel={() => handlePreviousStep()}
                  onSubmit={() => handleNextStep()}
                />
              )}
              {currentStep === Step.Facilities && (
                <Facilities
                  id={1}
                  onCancel={() => handlePreviousStep()}
                  onSubmit={() => handleNextStep()}
                />
              )}
              {currentStep === Step.Amenities && (
                <Amenities />
              )}
              {currentStep === Step.Photo && (
                <Photos />
              )}
              {currentStep === Step.Policies && (
                <Policies />
              )}
              {currentStep === Step.Payment && (
                <Payment />
              )}
            </>
          )}
        </>
      )}
    </Layout>
  )
}

export default HotelRegistration
