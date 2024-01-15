import React, { useEffect, useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import TourCard from '@/components/pages/search/tour-package/tourCard'
import Link from 'next/link'
import sidemenuMapImage from '@/assets/images/sidemenu_maps.png'
import { HotelSearchBar } from '../../home/searchBar'
import DropdownMenu from '@/components/elements/dropdownMenu'
import RangeSlider from '@/components/elements/rangeSlider'
import { TourPackageSearchBar } from '../../home/searchBar'
import { useRouter } from 'next/router'
import { callAPI } from '@/lib/axiosHelper'

const SearchTourPackage = () => {
  const router = useRouter()
  const location = (router.query?.location || '') as string
  console.log('Location ', location);

  const [data, setData] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [search, setSearch] = useState('')

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value)
  }
  const handleSearchSubmit = () => {
    setSearch(searchValue)
  }


  const [selectedSort, setSelectedSort] = useState('filterSort1');
  const [recomended, setRecomended] = useState(null);
  const [price, setPrice] = useState(null);
  const [rating, setRating] = useState(null);

  const handleSortChange = (e) => {
    setSelectedSort(e.target.id);
  };

  console.log('sort: ', selectedSort);

  useEffect(() => {
    // for sort
    if (selectedSort === 'filterSort1') {
      setRecomended(1)
      setPrice(1)
      setRating(1)
    }
    if (selectedSort === 'filterSort2') {
      setRecomended(null)
      setPrice(1)
      setRating(null)
    }
    if (selectedSort === 'filterSort3') {
      setRecomended(null)
      setPrice(2)
      setRating(null)
    }
    if (selectedSort === 'filterSort4') {
      setRecomended(null)
      setPrice(null)
      setRating(1)
    }
    if (selectedSort === 'filterSort5') {
      setRecomended(null)
      setPrice(null)
      setRating(2)
    }

  }, [selectedSort])


  const loadTourPackage = async () => {

    const payload = {
      search: search,
      destination: location,
      recomended: recomended,
      price: price,
      rating: rating
    }
    console.log('payload: ', payload);


    const { error, ok, data } = await callAPI('/tour-package/show-all', 'POST', payload, true)
    if (error) {
      console.log(error);
    }
    if (ok) {
      setData(formatData(data))
    }
  }

  useEffect(() => {
    if (location === '') return
    loadTourPackage()
  }, [location, search, selectedSort, recomended, price, rating])

  const formatData = (tourData) => {
    return tourData.map((tour, index) => ({
      idTour: tour.id_tour_package,
      image: tour.tour_photos,
      name: tour.package_name,
      linkURL: `/tour/${tour.id_tour_package}`,
      location: tour.address,
      description: tour.description,
      price: tour.price
    }));
  };

  console.log('Tour data: ', data);

  return (
    <main className="search-tour-package">
      <div className="search-tour-package__header-form">
        <div className="container">
          <TourBreadCrumb />
          <TourPackageSearchBar useVariant={true} destination={location} onSearchChange={loadTourPackage} />
        </div>
      </div>
      <div className="container">
        <div className="search-tour-package__wrapper">
          <Sidebar
            // for search filter
            searchValue={searchValue}
            handleSearchChange={handleSearchChange}
            handleSearchSumbit={handleSearchSubmit}

            // for sort filter
            selectedSort={selectedSort}
            handleSortChange={handleSortChange}
          />
          <div className="search-tour-package__content">
            <div className="search-tour-package__content-header">
              <div className="search-tour-package__content-header-title">Showing 10+ best things to do</div>
              {/* <div className="custom-dropdown">
                <div className="custom-dropdown-toggle">
                  <div>Show : Our top pick</div>
                  <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                </div>
              </div> */}
            </div>
            <TourList data={data} />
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

const Sidebar = ({ searchValue, handleSearchChange, handleSearchSumbit, selectedSort, handleSortChange }) => {

  return (
    <div className="search-tour-package__sidemenu">
      <div className="search-tour-package__sidemenu-search-place">
        <div className="search-tour-package__sidemenu-search-hotel-location">
          <SVGIcon src={Icons.Search} width={20} height={20} />
          <div className="search-tour-package__sidemenu-search-hotel-location-name">
            <input
              type="text"
              value={searchValue}
              onChange={handleSearchChange}
              className="search-bar__input"
              placeholder="Museum, tour ..." />
          </div>
        </div>
        <button onClick={handleSearchSumbit} className="btn btn-success search-tour-package__sidemenu-search-hotel-button">
          Search
        </button>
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
              <input
                type="radio"
                id="filterSort1"
                name="filterSort"
                className="form-check-input"

                checked={selectedSort === 'filterSort1'}
                onChange={handleSortChange}
              />
              <label htmlFor="filterSort1" className="form-check-label">Recommended</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input
                type="radio"
                id="filterSort2"
                name="filterSort"
                className="form-check-input"

                checked={selectedSort === 'filterSort2'}
                onChange={handleSortChange}
              />
              <label htmlFor="filterSort2" className="form-check-label">Price (lowest first)</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input
                type="radio"
                id="filterSort3"
                name="filterSort"
                className="form-check-input"

                checked={selectedSort === 'filterSort3'}
                onChange={handleSortChange}
              />
              <label htmlFor="filterSort3" className="form-check-label">Price (highest first)</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input
                type="radio"
                id="filterSort4"
                name="filterSort"
                className="form-check-input"

                checked={selectedSort === 'filterSort4'}
                onChange={handleSortChange}
              />
              <label htmlFor="filterSort4" className="form-check-label">Rating (lowest first)</label>
            </div>
            <div className="search-tour-package__sidemenu-filter-item form-check">
              <input
                type="radio"
                id="filterSort5"
                name="filterSort"
                className="form-check-input"

                checked={selectedSort === 'filterSort5'}
                onChange={handleSortChange}
              />
              <label htmlFor="filterSort5" className="form-check-label">Rating (highest first)</label>
            </div>
          </div>
        </div>
        <div className="search-tour-package__sidemenu-separator"></div>
        <a type="button" className="search-tour-package__sidemenu-filter-button">Clear Filter</a>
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

const TourList = ({ data }) => {

  return (
    <div className="search-tour-package__content-list">
      {data?.map((tours, index) => (
        <TourCard {...tours} key={index} />
      ))}
    </div>
  )
}

export default SearchTourPackage