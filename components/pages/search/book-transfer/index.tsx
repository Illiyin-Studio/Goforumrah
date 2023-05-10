import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import CarTransferCard from '@/components/pages/search/book-transfer/carTransferCard'
import CarTypeCard from '@/components/pages/search/book-transfer/carTypeCard'
import sidemenuMapImage from '@/assets/images/sidemenu_maps.png'
import carTypeImage from '@/assets/images/search_transfer_car_type.png'
import carListImage from '@/assets/images/search_transfer_car_image.png'
import { CarSearchBar } from '../../home/searchBar'
import RangeSlider from '@/components/elements/rangeSlider'
import Link from 'next/link'


const SearchBookTransfer = () => {
  return (
    <main className="search-transfer">
      <SearchForm />
      <div className="container">
        <div className="search-transfer__wrapper">
          <Sidebar />
          <div className="search-transfer__content">
            <div className="search-transfer__content-header">
              <div className="search-transfer__content-header-title">Showing 500+ best accomodation with best deals</div>
              <div className="custom-dropdown">
                <div className="custom-dropdown-toggle">
                  <div>Sort by: Cheapest</div>
                  <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                </div>
              </div>
            </div>
            <CarType />
            <CarList />
            <div className="search-transfer__pagination">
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
    <div className="search-transfer__header-form">
      <div className="container">
        <CarSearchBar />
      </div>
    </div>
  )
}

const CarType = () => {
  const types = [
    { image: carTypeImage, name: 'Small', desc: '3 pax, 3 bags'},
    { image: carTypeImage, name: 'Medium', desc: '3 pax, 3 bags'},
    { image: carTypeImage, name: 'Medium', desc: '3 pax, 3 bags'},
    { image: carTypeImage, name: 'Estate', desc: '3 pax, 3 bags'},
    { image: carTypeImage, name: 'Premium', desc: '3 pax, 3 bags'},
    { image: carTypeImage, name: 'Minivans', desc: '3 pax, 3 bags'},    
    { image: carTypeImage, name: 'MiniBus', desc: '3 pax, 3 bags'},    
  ]

  return (
    <div className="search-transfer__content-type">
      {types.map((types, index) => (
        <CarTypeCard {...types} key={index} />
      ))}
    </div>
  )
}


const CarList = () => {
  const types = [
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
    { image: carListImage, name: 'Mercedez-Benz E-Class Estate', location: 'Jeddah - King Abdulaziz International Airport', price: '$100.00', linkURL: '/booking/book-transfer/'},    
  ]

  return (
    <div className="search-transfer__content-list">
      {types.map((types, index) => (
        <CarTransferCard {...types} key={index} />
      ))}
    </div>
  )
}

const Sidebar = () => {
  return (
    <div className="search-transfer__sidemenu">
      <div className="search-transfer__sidemenu-map">
        <BlurPlaceholderImage src={sidemenuMapImage} alt="Trending City" width={265} height={117} />
        <div className="search-transfer__sidemenu-map-overlay"></div>
        <button className="search-transfer__sidemenu-map-button btn btn-sm btn-success">
          <SVGIcon src={Icons.Upload} width={20} height={20} />
          Upload
        </button>
      </div>
      <div className="search-transfer__sidemenu-filter">
        <div className="search-transfer__sidemenu-filter-block">
          <a className="search-transfer__sidemenu-filter-head" data-bs-toggle="collapse" href="#priceFilterCollapse" role="button" aria-expanded="true" aria-controls="priceFilterCollapse">
            <div className="search-transfer__sidemenu-filter-head--title">Supplier</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="priceFilterCollapse" className="collapse show search-transfer__sidemenu-filter-block">
            <div className="search-transfer__sidemenu-filter-item">
              <p className="search-transfer__sidemenu-filter-counter search-transfer__sidemenu-filter-counter--text">Range per day : <label className="form-check-label">$40 - $6,999</label></p>              
            </div>                    
            <div>
              <div className="mt-2 pt-1 px-2">
                <RangeSlider domain={[0, 1000]} values={[0, 1000]} step={1} />
              </div>
                <div className="search-transfer__sidemenu-filter-range">
                  <p>$30 </p>
                  <p>$120</p>
                </div>
            </div>
          </div>
        </div>
        <div className="search-transfer__sidemenu-filter-divider"></div>
        <div className="search-transfer__sidemenu-filter-block">
          <a className="search-transfer__sidemenu-filter-head" data-bs-toggle="collapse" href="#supplierFilterCollapse" role="button" aria-expanded="true" aria-controls="supplierFilterCollapse">
            <div className="search-transfer__sidemenu-filter-head--title">Supplier</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="supplierFilterCollapse" className="collapse show search-transfer__sidemenu-filter-block">
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputGreenMotion" className="form-check-input" />
              <label htmlFor="filterInputGreen Motion" className="form-check-label">Green Motion</label>
              <p className="search-transfer__sidemenu-filter-counter">124</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputEasirent" className="form-check-input" />
              <label htmlFor="filterInputEasirent" className="form-check-label">Easirent</label>
              <p className="search-transfer__sidemenu-filter-counter">65</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputSixt" className="form-check-input" />
              <label htmlFor="filterInputSixt" className="form-check-label">Sixt</label>
              <p className="search-transfer__sidemenu-filter-counter">12</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputEasirent" className="form-check-input" />
              <label htmlFor="filterInputEasirent" className="form-check-label">Easirent</label>
              <p className="search-transfer__sidemenu-filter-counter">23</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputSurprice" className="form-check-input" />
              <label htmlFor="filterInputSurprice" className="form-check-label">Surprice</label>
              <p className="search-transfer__sidemenu-filter-counter">23</p>
            </div>            
          </div>
        </div>
        <div className="search-transfer__sidemenu-filter-divider"></div>
        <div className="search-transfer__sidemenu-filter-block">
          <a className="search-transfer__sidemenu-filter-head" data-bs-toggle="collapse" href="#passengerFilterCollapse" role="button" aria-expanded="true" aria-controls="passengerFilterCollapse">
            <div className="search-transfer__sidemenu-filter-head--title">Passenger Capability</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="passengerFilterCollapse" className="collapse show search-transfer__sidemenu-filter-block">
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAll" className="form-check-input" />
              <label htmlFor="filterInputAll" className="form-check-label">All</label>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput1" className="form-check-input" />
              <label htmlFor="filterInput1" className="form-check-label">&lt;5 Passengers</label>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput2" className="form-check-input" />
              <label htmlFor="filterInput2" className="form-check-label">&lt;5-6 Passengers</label>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput3" className="form-check-input" />
              <label htmlFor="filterInput3" className="form-check-label">&gt;6 Passengers</label>
            </div>            
          </div>
        </div>
        <div className="search-transfer__sidemenu-filter-divider"></div>
        <div className="search-transfer__sidemenu-filter-block">
          <a className="search-transfer__sidemenu-filter-head" data-bs-toggle="collapse" href="#cardBrandFilterCollapse" role="button" aria-expanded="true" aria-controls="cardBrandFilterCollapse">
            <div className="search-transfer__sidemenu-filter-head--title">Car Brand</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="cardBrandFilterCollapse" className="collapse show search-transfer__sidemenu-filter-block">
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAllBrand" className="form-check-input" />
              <label htmlFor="filterInputAllBrand" className="form-check-label">All Brand</label>
              <p className="search-transfer__sidemenu-filter-counter">124</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputDaihatsuHonda" className="form-check-input" />
              <label htmlFor="filterInputDaihatsuHonda" className="form-check-label">Daihatsu Honda</label>
              <p className="search-transfer__sidemenu-filter-counter">65</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputIsuzu" className="form-check-input" />
              <label htmlFor="filterInputIsuzu" className="form-check-label">Isuzu</label>
              <p className="search-transfer__sidemenu-filter-counter">12</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputMazda" className="form-check-input" />
              <label htmlFor="filterInputMazda" className="form-check-label">Mazda</label>
              <p className="search-transfer__sidemenu-filter-counter">23</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputMercedes" className="form-check-input" />
              <label htmlFor="filterInputMercedes" className="form-check-label">Mercedes</label>
              <p className="search-transfer__sidemenu-filter-counter">23</p>
            </div>            
          </div>
        </div>
        <div className="search-transfer__sidemenu-filter-divider"></div>
        <div className="search-transfer__sidemenu-filter-block">
          <a className="search-transfer__sidemenu-filter-head" data-bs-toggle="collapse" href="#cardSpesificationFilterCollapse" role="button" aria-expanded="true" aria-controls="cardSpesificationFilterCollapse">
            <div className="search-transfer__sidemenu-filter-head--title">Car Specifications</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="cardSpesificationFilterCollapse" className="collapse show search-transfer__sidemenu-filter-block">
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAC" className="form-check-input" />
              <label htmlFor="filterInputAC" className="form-check-label">Air-Conditioning</label>
              <p className="search-transfer__sidemenu-filter-counter">124</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputEntertainment" className="form-check-input" />
              <label htmlFor="filterInputEntertainment" className="form-check-label">Entertainment</label>
              <p className="search-transfer__sidemenu-filter-counter">65</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAutomatic" className="form-check-input" />
              <label htmlFor="filterInputAutomatic" className="form-check-label">Automatic</label>
              <p className="search-transfer__sidemenu-filter-counter">12</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInput4Doors" className="form-check-input" />
              <label htmlFor="filterInput4Doors" className="form-check-label">4+ Doors</label>
              <p className="search-transfer__sidemenu-filter-counter">23</p>
            </div>
            <div className="search-transfer__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputBaggage" className="form-check-input" />
              <label htmlFor="filterInputBaggage" className="form-check-label">Baggage</label>
              <p className="search-transfer__sidemenu-filter-counter">23</p>
            </div>            
          </div>
        </div>        
        <div className="search-transfer__sidemenu-filter-divider"></div>
        <Link href="#" className="search-transfer__sidemenu-filter-button">Clear filters</Link>
      </div>
    </div>
  )
}

export default SearchBookTransfer