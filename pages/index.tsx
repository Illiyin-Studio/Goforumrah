import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { Images, Services } from '@/types/enums'
import Layout from '@/components/layout'
import Header from '@/components/pages/home/header'
import headerCoverHotel from '@/assets/images/home_header_cover_hotel.png'
import headerCoverFlights from '@/assets/images/home_header_cover_flights.png'
import headerCoverCarRental from '@/assets/images/home_header_cover_car_rental.png'
import headerCoverTourPackage from '@/assets/images/home_header_cover_tour_package.png'
import Image from 'next/image'

interface IProps {
  query: {
    search?: Services
  }
}

const header = {
  title: {
    [Services.Hotel]: 'Find your next stay',
    [Services.Flights]: 'Find the best flight',
    [Services.CarRental]: 'Find your best ride',
    [Services.TourPackage]: 'Find your best Destination',
  },
  description: {
    [Services.Hotel]: 'Search low prices on hotels, homes and much more...',
    [Services.Flights]: 'Search low prices on hotels, homes and much more...',
    [Services.CarRental]: 'Search low prices on hotels, homes and much more...',
    [Services.TourPackage]: 'Search low prices on hotels, homes and much more...',
  },
  cover: {
    [Services.Hotel]: headerCoverHotel,
    [Services.Flights]: headerCoverFlights,
    [Services.CarRental]: headerCoverCarRental,
    [Services.TourPackage]: headerCoverTourPackage,
  }
}

const Home = (props: IProps) => {
  const { query } = props
  const router = useRouter()
  const [service, setService] = useState<Services>(query?.search || Services.Hotel)

  const handleServiceChange = (selected: Services) => setService(selected)

  useEffect(() => {
    router.push({ pathname: '/', query: (service !== Services.Hotel && { search: service }) })
  }, [service])

  return (
    <Layout>
      <main className="homepage">
        <Header
          title={header.title[service]}
          description={header.description[service]}
          coverImage={(
            <Image src={header.cover[service]} alt={header.title[service]} width={1440} placeholder="blur" blurDataURL={Images.Placeholder} />  // header.cover[service]
          )}
          service={service}
          onServiceChange={handleServiceChange} />

        <div className="container">
          test
        </div>
      </main>
    </Layout>
  )
}

Home.getInitialProps = ({ query }) => {
  return {
    query
  }
}

export default Home