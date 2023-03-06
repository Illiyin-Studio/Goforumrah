import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { StaticImageData } from 'next/image'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Layout from '@/components/layout'
import Header from '@/components/pages/home/header'
import BannerInfo from '@/components/pages/home/bannerInfo'
import PlanTripCategory from '@/components/pages/home/planTrip'
import ArticleCard from '@/components/articleCard'
import headerCoverHotel from '@/assets/images/home_header_cover_hotelx8.png'
import headerCoverFlights from '@/assets/images/home_header_cover_flights.png'
import headerCoverCarRental from '@/assets/images/home_header_cover_car_rental.png'
import headerCoverTourPackage from '@/assets/images/home_header_cover_tour_package.png'
import planTripDummyLocation from '@/assets/images/plan_trip_dummy_location.png'
import HotelCard from '@/components/hotelCard'

export default function Home(){
  return (
    <>
      <Layout>
        <main className="py-2">
          
        </main>
      </Layout>
    </>
  )
}

const SearchFilterSection = () => {
  return (
    <section>
      <div className="container">
        
      </div>
    </section>
  )
}