import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { StaticImageData } from 'next/image'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import HotelCardList from '@/components/pages/search-hotel/hotelCardList'
import Header from '@/components/pages/home/header'
import BannerInfo from '@/components/pages/home/bannerInfo'
import PlanTripCategory from '@/components/pages/home/planTrip'
import ArticleCard from '@/components/articleCard'
import SVGIcon from '@/components/elements/icons'
import sidemenuMapImage from '@/assets/images/sidemenu_maps.png'
import headerCoverFlights from '@/assets/images/home_header_cover_flights.png'
import headerCoverCarRental from '@/assets/images/home_header_cover_car_rental.png'
import headerCoverTourPackage from '@/assets/images/home_header_cover_tour_package.png'
import planTripDummyLocation from '@/assets/images/plan_trip_dummy_location.png'


export default function Home(){
  return (
    <>
      <Layout>
        <Navbar showCurrency={true} />
        <main className="search-hotel">
          <SearchFilterSection/>
          <div className="container">
            <div className="search-hotel__wrapper">
              <SidebarFilter/>
              <div className="search-hotel__content">
                <div className="search-hotel__content-header">
                  <div className="search-hotel__content-header-title">Showing 500+ best accomodation with best deals</div>
                </div>
                <HotelList/>
              </div>
            </div>
          </div>
        </main>
        <Footer />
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

const SidebarFilter = () => {
  return (
    <div className="search-hotel__sidemenu">
      <div className="search-hotel__sidemenu-map">
        <BlurPlaceholderImage src={sidemenuMapImage} alt="Trending City" width={265} height={117} />
        <div className="search-hotel__sidemenu-map-overlay"></div>
        <button className="search-hotel__sidemenu-map-button btn btn-sm btn-success">
          <SVGIcon src={Icons.Upload} width={20} height={20} />
          Upload
        </button>
      </div>
      <div className="search-hotel__sidemenu-filter">
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#popularFilterCollapse" role="button" aria-expanded="true" aria-controls="popularFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Popular filters</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="popularFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAll" className="form-check-input" defaultChecked/>
              <label htmlFor="filterInputAll" className="form-check-label">All</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput1" className="form-check-input"/>
              <label htmlFor="filterInput1" className="form-check-label">Book without credit card</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput2" className="form-check-input"/>
              <label htmlFor="filterInput2" className="form-check-label">Breakfast included</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput3" className="form-check-input"/>
              <label htmlFor="filterInput3" className="form-check-label">Free cancellation</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput4" className="form-check-input"/>
              <label htmlFor="filterInput4" className="form-check-label">All-inclusive</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput5" className="form-check-input"/>
              <label htmlFor="filterInput5" className="form-check-label">Breakfast & dinner included</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput6" className="form-check-input"/>
              <label htmlFor="filterInput6" className="form-check-label">No prepayment</label>
            </div>            
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#sortFilterCollapse" role="button" aria-expanded="true" aria-controls="sortFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Sort By</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="sortFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort1" name="filterSort" className="form-check-input" defaultChecked/>
              <label htmlFor="filterSort1" className="form-check-label">Recommended</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort2" name="filterSort" className="form-check-input"/>
              <label htmlFor="filterSort2" className="form-check-label">Price (lowest first)</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort3" name="filterSort" className="form-check-input"/>
              <label htmlFor="filterSort3" className="form-check-label">Price (highest first)</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort4" name="filterSort" className="form-check-input"/>
              <label htmlFor="filterSort4" className="form-check-label">Rating (highest first)</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort5" name="filterSort" className="form-check-input"/>
              <label htmlFor="filterSort5" className="form-check-label">Hotel star (highest first)</label>
            </div>            
          </div>
        </div>
      </div>
    </div>
  )
}

const HotelList = () => {
  const hotels = [
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location:'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location:'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location:'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location:'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location:'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },    
  ]

  return (
    <div className="search-hotel__content-list">
      {hotels.map((hotels, index) => (
        <HotelCardList {...hotels} key={index} />
      ))}
    </div>
  )
}