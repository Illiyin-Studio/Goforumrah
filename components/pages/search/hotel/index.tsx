import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelCard from '@/components/pages/search/hotel/hotelCard'
import sidemenuMapImage from '@/assets/images/sidemenu_maps.png'
import { HotelSearchBar } from '../../home/searchBar'
import DropdownMenu from '@/components/elements/dropdownMenu'

const SearchHotel = () => {
  return (
    <main className="search-hotel">
      <SearchForm />
      <Filters />
      <div className="container">
        <div className="search-hotel__wrapper">
          <Sidebar />
          <div className="search-hotel__content">
            <div className="search-hotel__content-header">
              <div className="search-hotel__content-header-title">Showing 500+ best accomodation with best deals</div>
              <div className="custom-dropdown">
                <div className="custom-dropdown-toggle">
                  <div>Show Price : Per Room Per Night</div>
                  <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                </div>
              </div>
            </div>
            <HotelList />
            <div className="search-hotel__pagination">
              <div className="pagination">
                <button type="button" className="pagination__button pagination__button--arrow">
                  <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                </button>
                <button type="button" className="pagination__button active">1</button>
                <button type="button" className="pagination__button">2</button>
                <button type="button" className="pagination__button">3</button>
                <button type="button" className="pagination__button">...</button>
                <button type="button" className="pagination__button">12</button>
                <button type="button" className="pagination__button pagination__button--arrow">
                  <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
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
    <div className="search-hotel__header-form">
      <div className="container">
        <HotelSearchBar useVariant={true} />
      </div>
    </div>
  )
}

const Filters = () => {
  const [showPriceDropdown, setShowPriceDropdown] = useState<boolean>(false)
  const [showRatingDropdown, setShowRatingDropdown] = useState<boolean>(false)
  const [showRegionDropdown, setShowRegionDropdown] = useState<boolean>(false)
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <div className="search-hotel__filters">
      <div className="container">
        <div className="search-hotel__filters-inner-wrapper">
          <div className="search-hotel__filters-title">Filters</div>
          <div className="search-hotel__filters-content">
            <div className="custom-dropdown">
              <div onClick={() => setShowPriceDropdown(true)} className="custom-dropdown-toggle">
                <SVGIcon src={Icons.PriceTag} width={20} height={20} />
                <div>Price</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
              <DropdownMenu show={showPriceDropdown} setShow={setShowPriceDropdown} className="search-hotel__filter-dropdown-menu" style={{ marginTop: 8, width: 396 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Price Range</div>
                  <div className="link-green-01 fw-bold">Reset</div>
                </div>
                test
              </DropdownMenu>
            </div>
            <div className="custom-dropdown">
              <div className="custom-dropdown-toggle">
                <SVGIcon src={Icons.Star} width={20} height={20} />
                <div>Star Rating</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
            </div>
            <div className="custom-dropdown">
              <div className="custom-dropdown-toggle">
                <SVGIcon src={Icons.MapPin} width={20} height={20} />
                <div>Region</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
            </div>
            <div className="custom-dropdown">
              <div className="custom-dropdown-toggle">
                <SVGIcon src={Icons.ThumbsUp} width={20} height={20} />
                <div>Review</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
            </div>
            <div className="custom-dropdown">
              <div className="custom-dropdown-toggle">
                <SVGIcon src={Icons.Sliders} width={20} height={20} />
                <div>More Filter</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const Sidebar = () => {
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
              <input type="checkbox" id="filterInputAll" className="form-check-input" defaultChecked />
              <label htmlFor="filterInputAll" className="form-check-label">All</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput1" className="form-check-input" />
              <label htmlFor="filterInput1" className="form-check-label">Book without credit card</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput2" className="form-check-input" />
              <label htmlFor="filterInput2" className="form-check-label">Breakfast included</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput3" className="form-check-input" />
              <label htmlFor="filterInput3" className="form-check-label">Free cancellation</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput4" className="form-check-input" />
              <label htmlFor="filterInput4" className="form-check-label">All-inclusive</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput5" className="form-check-input" />
              <label htmlFor="filterInput5" className="form-check-label">Breakfast & dinner included</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput6" className="form-check-input" />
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
              <input type="radio" id="filterSort1" name="filterSort" className="form-check-input" defaultChecked />
              <label htmlFor="filterSort1" className="form-check-label">Recommended</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort2" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort2" className="form-check-label">Price (lowest first)</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort3" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort3" className="form-check-label">Price (highest first)</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort4" name="filterSort" className="form-check-input" />
              <label htmlFor="filterSort4" className="form-check-label">Rating (highest first)</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="radio" id="filterSort5" name="filterSort" className="form-check-input" />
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
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location: 'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location: 'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location: 'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location: 'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
    { image: Images.Placeholder, name: 'Sheraton Makkah Jabal Al Kaaba Hotel', location: 'Hotel in Ayjad, Makkah', price: { amount: '$ 350.00', description: 'night' }, linkURL: '#' },
  ]

  return (
    <div className="search-hotel__content-list">
      {hotels.map((hotels, index) => (
        <HotelCard {...hotels} key={index} />
      ))}
    </div>
  )
}

export default SearchHotel