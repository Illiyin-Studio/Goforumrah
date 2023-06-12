import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { StaticImageData } from 'next/image'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import Header from '@/components/pages/home/header'
import BannerInfo from '@/components/pages/home/bannerInfo'
import PlanTripCategory from '@/components/pages/home/planTrip'
import ArticleCard from '@/components/cards/articleCard'
import HotelCard from '@/components/cards/hotelCard'
import DestinationCard from '@/components/cards/destinationCard'
import TourCard from '@/components/cards/tourCard'
import headerCoverHotel from '@/assets/images/home_header_cover_hotelx8.png'
import headerCoverFlights from '@/assets/images/home_header_cover_flights.png'
import headerCoverCarRental from '@/assets/images/home_header_cover_car_rental.png'
import headerCoverTourPackage from '@/assets/images/home_header_cover_tour_package.png'
import airlinePartner1 from '@/assets/images/airline_partner_emirates.png'
import airlinePartner2 from '@/assets/images/airline_partner_ia.png'
import airlinePartner3 from '@/assets/images/airline_partner_etihad.png'
import airlinePartner4 from '@/assets/images/airline_partner_qatar_airways.png'
import airlinePartner5 from '@/assets/images/airline_partner_flydubai.png'
import airlinePartner6 from '@/assets/images/airline_partner_garuda.png'
import airlinePartner7 from '@/assets/images/airline_partner_malaysia_airlines.png'
import airlinePartner8 from '@/assets/images/airline_partner_singapore_airlines.png'
import carBrand1 from '@/assets/images/car_brand_toyota.png'
import carBrand2 from '@/assets/images/car_brand_nissan.png'
import carBrand3 from '@/assets/images/car_brand_honda.png'
import carBrand4 from '@/assets/images/car_brand_bmw.png'
import planTrip1 from '@/assets/images/plan_trip_al_hawiyah.png'
import planTrip2 from '@/assets/images/plan_trip_al_huda.png'
import planTrip3 from '@/assets/images/plan_trip_al_juranah.png'
import planTrip4 from '@/assets/images/plan_trip_makkah.png'
import planTrip5 from '@/assets/images/plan_trip_masturah.png'
import planTrip6 from '@/assets/images/plan_trip_rabigh.png'
import featuredHotelimg1 from '@/assets/images/featured_hotel_golden_dune.png'
import featuredHotelimg2 from '@/assets/images/featured_hotel_karim.png'
import featuredHotelimg3 from '@/assets/images/featured_hotel_aloft.png'
import featuredHotelimg4 from '@/assets/images/featured_hotel_aloft_2.png'
import featuredBlog1 from '@/assets/images/featured_blog_1.png'
import featuredBlog2 from '@/assets/images/featured_blog_2.png'
import featuredBlog3 from '@/assets/images/featured_blog_3.png'
import trendingCities1 from '@/assets/images/trending_cities_1.png'
import trendingCities2 from '@/assets/images/trending_cities_2.png'
import trendingCities3 from '@/assets/images/trending_cities_3.png'
import popularDestination1 from '@/assets/images/popular_destinations_1.png'
import popularDestination2 from '@/assets/images/popular_destinations_2.png'
import popularDestination3 from '@/assets/images/popular_destinations_3.png'
import popularDestination4 from '@/assets/images/popular_destinations_4.png'
import popularTour1 from '@/assets/images/popular_tour_package_1.png'
import popularTour2 from '@/assets/images/popular_tour_package_2.png'
import popularTour3 from '@/assets/images/popular_tour_package_3.png'
import popularTour4 from '@/assets/images/popular_tour_package_4.png'
import { getCsrfToken } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import useFetch from '@/hooks/useFetch'

interface IProps {
  query: {
    search?: Services
  }
}

const header: {
  [service: string]: {
    title: string
    description?: string
    cover: StaticImageData
  }
} = {
  [Services.Hotel]: {
    title: 'Find your next stay',
    description: 'Search low prices on hotels, homes and much more...',
    cover: headerCoverHotel,

  },
  [Services.Flights]: {
    title: 'Find the best flight',
    description: 'Search low prices on hotels, homes and much more...',
    cover: headerCoverFlights
  },
  [Services.BookTransfer]: {
    title: 'Find your best ride',
    description: 'Search low prices on hotels, homes and much more...',
    cover: headerCoverCarRental
  },
  [Services.TourPackage]: {
    title: 'Find your best Destination',
    description: 'Search low prices on hotels, homes and much more...',
    cover: headerCoverTourPackage
  }
}

const Home = (props: IProps) => {
  const router = useRouter()
  const { query } = props
  const { search } = query

  const isSearchForService = Object.values(Services).includes(search)
  const [service, setService] = useState<Services>(isSearchForService ? search : Services.Hotel)
  const handleServiceChange = (selected: Services) => setService(selected)
  useEffect(() => {
    router.push({ pathname: '/', query: (service !== Services.Hotel && { search: service }) })
  }, [service])

  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="homepage">
        <Header
          title={header[service].title}
          description={header[service]?.description}
          coverImage={(<BlurPlaceholderImage src={header[service].cover} alt={header[service].title} />)}
          service={service}
          onServiceChange={handleServiceChange} />

        <BannerSection service={service} />

        <PlanTripSection service={service} />

        <TrendingCitiesSection service={service} />
        <AirlinePartnerSection service={service} />

        <PopularCarBrandsSection service={service} />
        <PopularDestinationsSection service={service} />

        <PopularTourPackage service={service} />

        <HotelRecommendationSection service={service} />

        <InspirationTripSection />
      </main>

      <Footer />
    </Layout>
  )
}

Home.getInitialProps = ({ query }) => {
  return {
    query
  }
}


const BannerSection = (props: { service: Services }) => {
  const bannerInfo: {
    [service: string]: {
      title: string
      description: string
      icon: string
      linkText: string
      linkURL: string
    }
  } = {
    [Services.Hotel]: {
      title: 'Keep calm with health protocol',
      description: 'Get the advice you need. Check the latest COVID-19 restrictions before you travel.',
      icon: Icons.FaceMask,
      linkText: 'Learn More',
      linkURL: '#'
    },
    [Services.BookTransfer]: {
      title: 'Clean cars. Flexible bookings. Socially distant rental counters.',
      description: 'We’re working with our partners to keep you safe and in the driving seat.',
      icon: Icons.Car,
      linkText: 'Learn More',
      linkURL: '#'
    }
  }

  const hasBannerInfoSection = Object.keys(bannerInfo).includes(props.service)

  return hasBannerInfoSection && (
    <section>
      <div className="container">
        <BannerInfo {...bannerInfo[props.service]} />
      </div>
    </section>
  )
}

const PlanTripSection = (props: { service: Services }) => {
  const hasPlanTripSection = [Services.Hotel, Services.TourPackage].includes(props.service)

  return hasPlanTripSection && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Plan your perfect trip</h3>
          <div className="section-heading__description">Search Flights, Hotels & Car Hire to our most popular destinations.</div>
        </div>
        <div className="homepage__plan-trip row row-cols-6 gx-4 gy-5">
          <div className="col">
            <PlanTripCategory image={planTrip1} title="Al-Ḥawiyah" description="120 accommodations" />
          </div>
          <div className="col">
            <PlanTripCategory image={planTrip2} title="Al-Hudā" description="132 accommodations" />
          </div>
          <div className="col">
            <PlanTripCategory image={planTrip3} title="Ju'rānah" description="145 accommodations" />
          </div>
          <div className="col">
            <PlanTripCategory image={planTrip4} title="Makkah" description="40 accommodations" />
          </div>
          <div className="col">
            <PlanTripCategory image={planTrip5} title="Mastūrah" description="26 accommodations" />
          </div>
          <div className="col">
            <PlanTripCategory image={planTrip6} title="Rābigh" description="73 accommodations" />
          </div>
        </div>
      </div>
    </section>
  )
}

const TrendingCitiesSection = (props: { service: Services }) => {
  const hasTrendingCitiesSection = [Services.Flights].includes(props.service)

  return hasTrendingCitiesSection && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Trending cities</h3>
          <div className="section-heading__description">Book flights to a destination popular with travelers from Indonesia</div>
        </div>
        <div className="homepage__trending-cities row row-cols-3 g-4">
          <div className="col">
            <div className="card-trending-city">
              <div className="card-trending-city__bg-image">
                <BlurPlaceholderImage src={trendingCities1} alt="Trending City" width={450} height={250} />
              </div>
              <div className="card-trending-city__bg-overlay" />
              <div className="card-trending-city__details">
                <h5 className="card-trending-city__title">Madinah</h5>
                <div className="card-trending-city__description">
                  <SVGIcon src={Icons.Flight} width={24} height={24} />
                  <div>Flights from Jakarta</div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card-trending-city">
              <div className="card-trending-city__bg-image">
                <BlurPlaceholderImage src={trendingCities2} alt="Trending City" width={450} height={250} />
              </div>
              <div className="card-trending-city__bg-overlay" />
              <div className="card-trending-city__details">
                <h5 className="card-trending-city__title">Makkah</h5>
                <div className="card-trending-city__description">
                  <SVGIcon src={Icons.Flight} width={24} height={24} />
                  <div>Flights from Jakarta</div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card-trending-city">
              <div className="card-trending-city__bg-image">
                <BlurPlaceholderImage src={trendingCities3} alt="Trending City" width={450} height={250} />
              </div>
              <div className="card-trending-city__bg-overlay" />
              <div className="card-trending-city__details">
                <h5 className="card-trending-city__title">Jeddah</h5>
                <div className="card-trending-city__description">
                  <SVGIcon src={Icons.Flight} width={24} height={24} />
                  <div>Flights from Jakarta</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const AirlinePartnerSection = (props: { service: Services }) => {
  const hasAirlinePartnerSection = [Services.Flights].includes(props.service)

  return hasAirlinePartnerSection && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Our airline partners</h3>
          <div className="section-heading__description">With various partner airlines, we are ready to fly you anywhere.</div>
        </div>
        <div className="row row-cols-4 g-4">
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner1} alt="Emirates" width={80} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner2} alt="Island Airlines" width={180} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner3} alt="Etihad" width={158} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner4} alt="Qatar Airways" width={160} height={48} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner5} alt="FlyDubai" width={151} height={32} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner6} alt="Garuda Indonesia" width={90} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner7} alt="Malaysia Airlines" width={162} height={40} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={airlinePartner8} alt="Singapore Airlines" width={131} height={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PopularCarBrandsSection = (props: { service: Services }) => {
  const hasPopularCarBrandsSection = [Services.BookTransfer].includes(props.service)
  
  return hasPopularCarBrandsSection && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Popular car hire brands</h3>
          <div className="section-heading__description">With various partner airlines, we are ready to fly you anywhere.</div>
        </div>
        <div className="row row-cols-4 g-4">
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={carBrand1} alt="Toyota" width={78} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={carBrand2} alt="Nissan" width={56} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={carBrand3} alt="Honda" width={84} height={56} />
            </div>
          </div>
          <div className="col">
            <div className="card-brand">
              <BlurPlaceholderImage src={carBrand4} alt="BMW" width={56} height={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PopularDestinationsSection = (props: { service: Services }) => {
  const hasPopularDestinationsSection = [Services.BookTransfer].includes(props.service)
  const destinations = [
    { image: popularDestination1, title: 'Makkah', price: { amount: '$ 50.00', description: 'day' }, linkURL: '/tour-details' },
    { image: popularDestination2, title: 'Madinah', price: { amount: '$ 56.00', description: 'day' }, linkURL: '/tour-details' },
    { image: popularDestination3, title: 'Jeddah', price: { amount: '$ 72.00', description: 'day' }, linkURL: '/tour-details' },
    { image: popularDestination4, title: 'Riyadh', price: { amount: '$ 72.00', description: 'day' }, linkURL: '/tour-details' },
  ]

  return hasPopularDestinationsSection && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Popular destinations for book transfers</h3>
          <div className="section-heading__description">Know your destination like your own city.</div>
        </div>
        <div className="row row-cols-4 g-4">
          {destinations.map((destination, index) => (
            <div key={index} className="col">
              <DestinationCard {...destination} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const PopularTourPackage = (props: { service: Services }) => {
  const hasPopularTourPackage = [Services.TourPackage].includes(props.service)
  const tours = [
    { image: popularTour1, location: 'Riyadh, Saudi Arabia', title: 'Luxry Saudi Arabia Explore Riyahd, Al Ula and Jeddah', duration: '8 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour2, location: 'Riyadh, Saudi Arabia', title: 'December Umrah Package', duration: '14 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour3, location: 'Riyadh, Saudi Arabia', title: '4 Days Riyadh Heritage Tour Package', duration: '4 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour4, location: 'Riyadh, Saudi Arabia', title: 'Riyadh Historical Tour', duration: '6-7 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour1, location: 'Riyadh, Saudi Arabia', title: 'Luxry Saudi Arabia Explore Riyahd, Al Ula and Jeddah', duration: '8 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour2, location: 'Riyadh, Saudi Arabia', title: 'December Umrah Package', duration: '14 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour3, location: 'Riyadh, Saudi Arabia', title: '4 Days Riyadh Heritage Tour Package', duration: '4 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour4, location: 'Riyadh, Saudi Arabia', title: 'Riyadh Historical Tour', duration: '6-7 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour1, location: 'Riyadh, Saudi Arabia', title: 'Luxry Saudi Arabia Explore Riyahd, Al Ula and Jeddah', duration: '8 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour2, location: 'Riyadh, Saudi Arabia', title: 'December Umrah Package', duration: '14 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour3, location: 'Riyadh, Saudi Arabia', title: '4 Days Riyadh Heritage Tour Package', duration: '4 Days', price: '$ 1230', linkURL: '/tour-details' },
    { image: popularTour4, location: 'Riyadh, Saudi Arabia', title: 'Riyadh Historical Tour', duration: '6-7 Days', price: '$ 1230', linkURL: '/tour-details' },
  ]

  return hasPopularTourPackage && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Popular Tour Package</h3>
          <div className="section-heading__description">With various partner airlines, we are ready to fly you anywhere.</div>
        </div>
        <div className="homepage__tours row row-cols-4 g-4 ">
          {tours.map((tour, index) => (
            <div key={index} className="col">
              <TourCard {...tour} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const HotelRecommendationSection = (props: { service: Services }) => {
  const hasHotelRecommendationSection = [Services.Hotel, Services.Flights].includes(props.service)
  const tabs = {
    'Al-Ḥawiyah': [
      { image: featuredHotelimg1, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg2, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg3, title: 'Karim Hotel Riyadh', location: 'Prince Mugrin Ibn Abdulaziz, An Nuzhah District, 24446 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg4, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
    ],
    'Al-Hudā': [
      { image: featuredHotelimg1, title: 'Karim Hotel Riyadh', location: 'Prince Mugrin Ibn Abdulaziz, An Nuzhah District, 24446 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg2, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg3, title: 'Karim Hotel Riyadh', location: 'Prince Mugrin Ibn Abdulaziz, An Nuzhah District, 24446 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg4, title: 'Karim Hotel Riyadh', location: 'Prince Mugrin Ibn Abdulaziz, An Nuzhah District, 24446 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
    ],
    'Ju\'rānah': [
      { image: featuredHotelimg1, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg2, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg3, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg4, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
    ],
    'Makkah': [
      { image: featuredHotelimg1, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg3, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg2, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg4, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
    ],
    'Mastūrah': [
      { image: featuredHotelimg1, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg3, title: 'Golden Dune Hotel & Suite', location: 'Saud Al Uthman Saud al uthman Road, 14253 Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg4, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
      { image: featuredHotelimg2, title: 'Aloft Dhahran Hotel', location: 'King Saud Branch Road Crossing 21st Street، Dhahran Saudi Arabia, Al Olayya, 11621 Al Khobar', price: { amount: '$ 350.00', description: 'night' }, linkURL: '/hotel-details' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])

  return hasHotelRecommendationSection && (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Featured hotels recommended for you</h3>
          <div className="section-heading__description section-heading__description--mt-lg align-self-stretch">
            <div className="homepage__hotels-tabs-menu">
              {Object.keys(tabs).map((tab, index) => (
                <button
                  key={index}
                  className={`btn ${tab === selectedTab ? 'active' : ''}`}
                  onClick={() => setSelectedTab(tab)}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="homepage__hotels row row-cols-4 g-4">
          {tabs[selectedTab].map((hotel, index) => (
            <div key={index} className="col">
              <HotelCard {...hotel} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const InspirationTripSection = () => {
  return (
    <section>
      <div className="container">
        <div className="section-heading">
          <h3 className="section-heading__title">Get inspiration for your next trip</h3>
          <div className="section-heading__description">Know your destination like your own city.</div>
        </div>
        <div className="homepage__inspiration-trip row gx-4 gy-5">
          <div className="col-6">
            <ArticleCard
              image={featuredBlog1}
              title="7 unique stays for your next Arabican holiday"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              linkURL="/blog/" />
          </div>
          <div className="col-3">
            <ArticleCard
              image={featuredBlog2}
              title="The 9 most beautiful cities for autumn travel"
              linkURL="/blog/" />
          </div>
          <div className="col-3">
            <ArticleCard
              image={featuredBlog3}
              title="The top 10 places to celebrate Islamic New year"
              linkURL="/blog/" />
          </div>
        </div>
        <div className="homepage__inspiration-trip-cta">
          <Link href="/blog" className="link-green-01">
            <div>Read all blogs</div>
            <SVGIcon src={Icons.ArrowCircleRight} width={24} height={24} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home