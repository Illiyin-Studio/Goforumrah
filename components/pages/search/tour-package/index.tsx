import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import TourCard from '@/components/pages/search/tour-package/tourCard'
import Link from 'next/link'
import sidemenuMapImage from '@/assets/images/sidemenu_maps.png'
import { HotelSearchBar } from '../../home/searchBar'
import DropdownMenu from '@/components/elements/dropdownMenu'
import RangeSlider from '@/components/elements/rangeSlider'

const SearchTourPackage = () => {
  return (
    <main className="search-tour-package">      
      <SearchForm />
      <div className="container">
        <div className="search-tour-package__wrapper">
          <Sidebar />
          <div className="search-tour-package__content">
            <div className="search-tour-package__content-header">
              <div className="search-tour-package__content-header-title">Showing 10+ best things to do</div>
              <div className="custom-dropdown">
                <div className="custom-dropdown-toggle">
                  <div>Show : Our top pick</div>
                  <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                </div>
              </div>
            </div>
            <HotelList />
            <div className="search-tour-package__pagination">
              <div className="pagination">
                <button type="button" className="pagination__button pagination__button--arrow">
                  <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
                </button>
                <button type="button" className="pagination__button active">1</button>
                <button type="button" className="pagination__button">2</button>
                <button type="button" className="pagination__button">3</button>
                <button type="button" className="pagination__button">...</button>
                <button type="button" className="pagination__button">12</button>
                <button type="button" className="pagination__button pagination__button--arrow">
                  <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

const SearchForm = () => {
  return (
    <div className="search-tour-package__header-form">
      <div className="container">
        <TourBreadCrumb />
        <HotelSearchBar useVariant={true} />
      </div>
    </div>
  )
}


const Sidebar = () => {
  return (
    <div className="search-tour-package__sidemenu">
      <div className="search-tour-package__sidemenu-search-place">
        <div className="search-tour-package__sidemenu-search-hotel-location">
          <SVGIcon src={Icons.Search} width={20} height={20} />
          <div className="search-tour-package__sidemenu-search-hotel-location-name">Museum, Tour ,..</div>
        </div>
        <a href="#" className="btn btn-success search-tour-package__sidemenu-search-hotel-button">
          Search
        </a>
      </div>
      <div className="search-tour-package__sidemenu-filter">
        <div className="search-tour-package__sidemenu-filter-block">
          <a className="search-tour-package__sidemenu-filter-head" data-bs-toggle="collapse" href="#popularFilterCollapse" role="button" aria-expanded="true" aria-controls="popularFilterCollapse">
            <div className="search-tour-package__sidemenu-filter-head--title">Category</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="popularFilterCollapse" className="collapse show search-tour-package__sidemenu-filter-block">
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAll" className="form-check-input" defaultChecked />
              <label htmlFor="filterInputAll" className="form-check-label">All</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput1" className="form-check-input" />
              <label htmlFor="filterInput1" className="form-check-label">Tour</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput2" className="form-check-input" />
              <label htmlFor="filterInput2" className="form-check-label">Activities</label>
            </div>
          </div>
        </div>
         <div className="search-tour-package__sidemenu-separator"></div>
        <div className="search-tour-package__sidemenu-filter-block">
          <a className="search-tour-package__sidemenu-filter-head" data-bs-toggle="collapse" href="#sortFilterCollapse" role="button" aria-expanded="true" aria-controls="sortFilterCollapse">
            <div className="search-tour-package__sidemenu-filter-head--title">Sort By</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="sortFilterCollapse" className="collapse show search-tour-package__sidemenu-filter-block">
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort1" name="filterSort" className="form-check-input" defaultChecked />
              <label htmlFor="filterSort1" className="form-check-label">Recommended</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort2" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort2" className="form-check-label">Price (lowest first)</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort3" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort3" className="form-check-label">Price (highest first)</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort4" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort4" className="form-check-label">Rating (highest first)</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort5" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort5" className="form-check-label">Hotel star (highest first)</label>
            </div>
          </div>
        </div>
        <div className="search-tour-package__sidemenu-separator"></div>
        <a type="button" href="#" className="search-tour-package__sidemenu-filter-button">Clear Filter</a>
      </div>
    </div>
  )
}

const TourBreadCrumb = () => {
  return (
    <div className="search-tour-package__breadcrumb">
      <Link className="search-tour-package__breadcrumb--link" href="/">Home</Link>
      <p>/</p>
      <p className="search-tour-package__breadcrumb--current">Search Tour Package</p>      
    </div>
  )
}

const HotelList = () => {
  const hotels = [
    { image: Images.Placeholder, name: 'Saudi Arabia Explore Riyadh, Al Ula and Jeddah', location: 'Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'From :' }, linkURL: '/tour-details' },
    { image: Images.Placeholder, name: 'Saudi Arabia Explore Riyadh, Al Ula and Jeddah', location: 'Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'From :' }, linkURL: '/tour-details' },
    { image: Images.Placeholder, name: 'Saudi Arabia Explore Riyadh, Al Ula and Jeddah', location: 'Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'From :' }, linkURL: '/tour-details' },
    { image: Images.Placeholder, name: 'Saudi Arabia Explore Riyadh, Al Ula and Jeddah', location: 'Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'From :' }, linkURL: '/tour-details' },
    { image: Images.Placeholder, name: 'Saudi Arabia Explore Riyadh, Al Ula and Jeddah', location: 'Riyadh, Saudi Arabia', price: { amount: '$ 350.00', description: 'From :' }, linkURL: '/tour-details' },
  ]

  return (
    <div className="search-tour-package__content-list">
      {hotels.map((hotels, index) => (
        <TourCard {...hotels} key={index} />
      ))}
    </div>
  )
}

export default SearchTourPackage