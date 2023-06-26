import React, { useEffect, useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelCard from '@/components/pages/search/hotel/hotelCard'
import sidemenuMapImage from '@/assets/images/sidemenu_maps.png'
import { HotelSearchBar } from '../../home/searchBar'
import DropdownMenu from '@/components/elements/dropdownMenu'
import RangeSlider from '@/components/elements/rangeSlider'
import { useRouter } from 'next/router'
import { Hotel, HotelPassenger } from '@/types/types'
import { callAPI } from '@/lib/axiosHelper'
import { Range } from 'react-date-range'
import moment from 'moment'

interface IProps {

}

interface Filters {
  price_range?: [number, number]
  star_rating?: number[]
  region?: string[]
  benefits?: string[]
  room_facilities?: string[]
  property_type?: string[]
}

interface SortBy {
  name: string
  display: string
  function: () => void
}

const SearchHotel = ({ }: IProps) => {
  const router = useRouter()
  const search = (router.query?.search || '') as string
  const [filters, setFilters] = useState<Filters>({
    price_range: [0, 1000],
    star_rating: [],
    region: [],
    benefits: [],
    room_facilities: [],
    property_type: []
  })
  const [data, setData] = useState<Hotel[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  const sortBy: SortBy[] = [
    {
      name: 'recommended',
      display: 'Recommended',
      function: () => setData(data.sort((a, b) => {
        let fa = a.property_name.toLowerCase(),
          fb = b.property_name.toLowerCase()

        return fa < fb ? -1 : (fa > fb ? 1 : 0)
      }))
    },
    {
      name: 'price-lowest-first',
      display: 'Price (lowest first)',
      function: () => setData(data.sort((a, b) => a.price - b.price))
    },
    {
      name: 'price-highest-first',
      display: 'Price (highest first)',
      function: () => setData(data.sort((a, b) => b.price - a.price))
    },
    {
      name: 'rating-highest-first',
      display: 'Rating (highest first)',
      function: () => setData(data.sort((a, b) => b.star_rating - a.star_rating))
    },
    {
      name: 'hotel-star-highest-first',
      display: 'Hotel Star (highest first)',
      function: () => { }
    },
  ]

  const [selectedSortBy, setSelectedSortBy] = useState<string>(sortBy[0].name)

  const loadHotels = async () => {
    const savedDateRange = localStorage.getItem('search-hotel-date')
    let initialDateRange: Range = JSON.parse(savedDateRange)

    const savedPassenger = localStorage.getItem('search-hotel-passenger')
    let initialPassenger: HotelPassenger = JSON.parse(savedPassenger)

    if (!search || !initialDateRange) return

    setLoading(true)

    const updatedFilters = {
      price_range: `${filters.price_range[0]}-${filters.price_range[1]}`,
      ...(filters.star_rating.length && {
        star_rating: filters.star_rating[0]
      }),
      ...(filters.region.length && {
        region: filters.region[0]
      }),
      ...(filters.benefits.length && {
        benefits: filters.benefits
      }),
      ...(filters.room_facilities.length && {
        room_facilities: filters.room_facilities
      }),
      ...(filters.property_type.length && {
        property_type: filters.property_type
      }),
    }

    const payload = {
      city: search,
      check_in: moment(initialDateRange.startDate).format('YYYY-MM-DD'),
      check_out: moment(initialDateRange.endDate).format('YYYY-MM-DD'),
      number_of_person: initialPassenger ? initialPassenger.adult : 1,
      ...updatedFilters,
      limit: 50
    }

    const { ok, error, data } = await callAPI('/hotel/show', 'POST', payload)

    if (ok && data) {
      setData(data)
    } else {
      // TODO: Handle the error
    }

    setLoading(false)
  }

  useEffect(() => {
    loadHotels()
  }, [search, filters])

  return (
    <main className="search-hotel">
      <div className="search-hotel__header-form">
        <div className="container">
          <HotelSearchBar useVariant={true} search={search} onSearchChange={() => loadHotels()} />
        </div>
      </div>
      <HeaderFilters
        price={{
          values: filters.price_range,
          onChange: (price_range) => setFilters(prevState => ({ ...prevState, price_range }))
        }}
        rating={{
          values: filters.star_rating,
          onChange: (star_rating) => setFilters(prevState => ({ ...prevState, star_rating }))
        }}
        region={{
          values: filters.region,
          onChange: (region) => setFilters(prevState => ({ ...prevState, region }))
        }}
        benefits={{
          values: filters.benefits,
          onChange: (benefits) => setFilters(prevState => ({ ...prevState, benefits }))
        }}
        room_facilities={{
          values: filters.room_facilities,
          onChange: (room_facilities) => setFilters(prevState => ({ ...prevState, room_facilities }))
        }}
        property_type={{
          values: filters.property_type,
          onChange: (property_type) => setFilters(prevState => ({ ...prevState, property_type }))
        }}
      />
      <div className="container">
        <div className="search-hotel__wrapper">
          <Sidebar
            benefits={{
              values: filters.benefits,
              onChange: (benefits) => setFilters(prevState => ({ ...prevState, benefits }))
            }}
            sortBy={sortBy}
            selectedSortBy={selectedSortBy}
            updateSelectedSortBy={(value) => setSelectedSortBy(value)} />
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
            <div className="search-hotel__content-list">
              {loading ? (
                <div className="text-center">Loading...</div>
              ) : !!data.length && data.map(({ property_name, street_address, price, star_rating }, index) => (
                <HotelCard image={Images.Placeholder} name={property_name} location={street_address} price={{ amount: `$${price}`, description: 'night' }} star={star_rating} linkURL='#' key={index} />
              ))}
            </div>
            <div className="search-hotel__pagination">
              <div className="pagination">
                <button type="button" className="pagination__button pagination__button--arrow" style={{ transform: 'rotate(90deg)' }}>
                  <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                </button>
                <button type="button" className="pagination__button active">1</button>
                <button type="button" className="pagination__button">2</button>
                <button type="button" className="pagination__button">3</button>
                <button type="button" className="pagination__button">...</button>
                <button type="button" className="pagination__button">12</button>
                <button type="button" className="pagination__button pagination__button--arrow" style={{ transform: 'rotate(-90deg)' }}>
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

const HeaderFilters = (props: {
  price: {
    values: [number, number]
    onChange: (values: [number, number]) => void
  }
  rating: {
    values: number[]
    onChange: (values: number[]) => void
  }
  region: {
    values: string[]
    onChange: (values: string[]) => void
  }
  review?: {
    values: number[]
    onChange: (values: number[]) => void
  }
  benefits: {
    values: string[]
    onChange: (values: string[]) => void
  }
  room_facilities: {
    values: string[]
    onChange: (values: string[]) => void
  }
  property_type: {
    values: string[]
    onChange: (values: string[]) => void
  }
}) => {
  const { price, rating, region, review } = props
  const [showPriceDropdown, setShowPriceDropdown] = useState<boolean>(false)
  const [showRatingDropdown, setShowRatingDropdown] = useState<boolean>(false)
  const [showRegionDropdown, setShowRegionDropdown] = useState<boolean>(false)
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  const [showMoreFilterDropdown, setShowMoreFilterDropdown] = useState<boolean>(false)
  const [benefits, setBenefits] = useState<string[]>(props.benefits.values)
  const [roomFacilities, setRoomFacilities] = useState<string[]>(props.room_facilities.values)
  const [propertyType, setPropertyType] = useState<string[]>(props.property_type.values)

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
              <DropdownMenu show={showPriceDropdown} setShow={setShowPriceDropdown} className="search-hotel__filter-dropdown-menu" style={{ marginTop: 28, width: 396 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Price Range</div>
                  <div onClick={() => price.onChange([0, 1000])} className="link-green-01 fw-bold" style={{ cursor: 'pointer' }}>Reset</div>
                </div>
                <div className="custom-dropdown-menu__body">
                  <div className="d-flex gap-4 flex-row align-items-center">
                    <div>
                      <input type="number" className="form-control" placeholder="$0" min={0} value={price.values[0]} onChange={(e: React.ChangeEvent<HTMLInputElement>) => price.onChange([Number(e.target.value), price.values[1]])} />
                    </div>
                    <div>
                      <input type="number" className="form-control" placeholder="$1000" max={1000} value={price.values[1]} />
                    </div>
                  </div>
                  <div className="mt-2 pt-1 px-2">
                    <RangeSlider domain={[0, 1000]} values={price.values} onChange={(values) => price.onChange([values[0], values[1]])} step={1} />
                  </div>
                </div>
              </DropdownMenu>
            </div>
            <div className="custom-dropdown">
              <div onClick={() => setShowRatingDropdown(true)} className="custom-dropdown-toggle">
                <SVGIcon src={Icons.Star} width={20} height={20} />
                <div>Star Rating</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
              <DropdownMenu show={showRatingDropdown} setShow={setShowRatingDropdown} className="search-hotel__filter-dropdown-menu" style={{ marginTop: 28, width: 396 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Hotel Ratings</div>
                  <div onClick={() => rating.onChange([])} className="link-green-01 fw-bold" style={{ cursor: 'pointer' }}>Reset</div>
                </div>
                <div className="custom-dropdown-menu__options">
                  {[0, 5, 4, 3, 2, 1].map((value) => (
                    <div key={value} className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                      <div className="form-check">
                        <input type="checkbox" id={`hotel-rating-${value}`} className="form-check-input" checked={rating.values.includes(value)} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const checked = e.target.checked
                          let values = rating.values
                          if (checked) values = !values.includes(value) ? [...values, value] : values
                          else values = values.filter((v) => v != value)
                          rating.onChange(values)
                        }} />
                        <label htmlFor={`hotel-rating-${value}`} className="form-check-label">
                          <div className="d-flex flex-row align-items-center">
                            {value === 0 ? (
                              <span className="me-2">Unrated</span>
                            ) : (
                              <div className="d-flex gap-1 flex-row align-items-center me-2">
                                {Array.from(Array(value).keys()).map((index) => (
                                  <SVGIcon key={index} src={Icons.Star} width={16} height={16} color="#EECA32" />
                                ))}
                              </div>
                            )}
                            <span className="text-neutral-subtle fw-normal">(90 Property)</span>
                          </div>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </DropdownMenu>
            </div>
            <div className="custom-dropdown">
              <div onClick={() => setShowRegionDropdown(true)} className="custom-dropdown-toggle">
                <SVGIcon src={Icons.MapPin} width={20} height={20} />
                <div>Region</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
              <DropdownMenu show={showRegionDropdown} setShow={setShowRegionDropdown} className="search-hotel__filter-dropdown-menu" style={{ marginTop: 28, width: 396 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Region</div>
                  <div onClick={() => { }} className="link-green-01 fw-bold" style={{ cursor: 'pointer' }}>Reset</div>
                </div>
                <div className="custom-dropdown-menu__options">
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-alshatiea" className="form-check-input" />
                      <label htmlFor="hotel-rating-alshatiea" className="form-check-label">
                        <span className="me-2">Al Shatiea</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-saristreet" className="form-check-input" />
                      <label htmlFor="hotel-rating-saristreet" className="form-check-label">
                        <span className="me-2">Sari Street</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-herastreet" className="form-check-input" />
                      <label htmlFor="hotel-rating-herastreet" className="form-check-label">
                        <span className="me-2">Hera Street</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-alhamra" className="form-check-input" />
                      <label htmlFor="hotel-rating-alhamra" className="form-check-label">
                        <span className="me-2">Al Hamra</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-alsalamah" className="form-check-input" />
                      <label htmlFor="hotel-rating-alsalamah" className="form-check-label">
                        <span className="me-2">Al Salamah</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-altahliastreet" className="form-check-input" />
                      <label htmlFor="hotel-rating-altahliastreet" className="form-check-label">
                        <span className="me-2">Al Tahlia Street</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-saristreet" className="form-check-input" />
                      <label htmlFor="hotel-rating-saristreet" className="form-check-label">
                        <span className="me-2">Sari Street</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="hotel-rating-saristreet" className="form-check-input" />
                      <label htmlFor="hotel-rating-saristreet" className="form-check-label">
                        <span className="me-2">Sari Street</span>
                        <span className="text-neutral-subtle fw-normal">(20 Property)</span>
                      </label>
                    </div>
                  </div>
                </div>
              </DropdownMenu>
            </div>
            <div className="custom-dropdown">
              <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                <SVGIcon src={Icons.ThumbsUp} width={20} height={20} />
                <div>Review</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
              <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="search-hotel__filter-dropdown-menu" style={{ marginTop: 28, width: 396 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Review</div>
                  <div onClick={() => { }} className="link-green-01 fw-bold" style={{ cursor: 'pointer' }}>Reset</div>
                </div>
                <div className="custom-dropdown-menu__options">
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="review-rating-5" className="form-check-input" />
                      <label htmlFor="review-rating-5" className="form-check-label">
                        <div className="d-flex flex-row align-items-center">
                          <div className="d-flex gap-1 flex-row align-items-center me-2">
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                          </div>
                          <span className="text-neutral-subtle fw-normal">(90 Property)</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="review-rating-4" className="form-check-input" />
                      <label htmlFor="review-rating-4" className="form-check-label">
                        <div className="d-flex flex-row align-items-center">
                          <div className="d-flex gap-1 flex-row align-items-center me-2">
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                          </div>
                          <span className="text-neutral-subtle fw-normal">(90 Property)</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="review-rating-3" className="form-check-input" />
                      <label htmlFor="review-rating-3" className="form-check-label">
                        <div className="d-flex flex-row align-items-center">
                          <div className="d-flex gap-1 flex-row align-items-center me-2">
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                          </div>
                          <span className="text-neutral-subtle fw-normal">(90 Property)</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="review-rating-2" className="form-check-input" />
                      <label htmlFor="review-rating-2" className="form-check-label">
                        <div className="d-flex flex-row align-items-center">
                          <div className="d-flex gap-1 flex-row align-items-center me-2">
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                          </div>
                          <span className="text-neutral-subtle fw-normal">(90 Property)</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border">
                    <div className="form-check">
                      <input type="checkbox" id="review-rating-1" className="form-check-input" />
                      <label htmlFor="review-rating-1" className="form-check-label">
                        <div className="d-flex flex-row align-items-center">
                          <div className="d-flex gap-1 flex-row align-items-center me-2">
                            <SVGIcon src={Icons.Star} width={16} height={16} color="#EECA32" />
                          </div>
                          <span className="text-neutral-subtle fw-normal">(90 Property)</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </DropdownMenu>
            </div>
            <div className="custom-dropdown">
              <div onClick={() => setShowMoreFilterDropdown(true)} className="custom-dropdown-toggle">
                <SVGIcon src={Icons.Sliders} width={20} height={20} />
                <div>More Filter</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
              <DropdownMenu show={showMoreFilterDropdown} setShow={setShowMoreFilterDropdown} className="search-hotel__filter-dropdown-menu custom-dropdown-menu--right" style={{ marginTop: 28, width: 740 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Benefits</div>
                </div>
                <div className="custom-dropdown-menu__body">
                  <div className="w-100 row gx-3 row-cols-3">
                    {['Breakfast', 'Free Cancelation', 'Deals'].map((value, index) => (
                      <div key={index} className="col custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border-all">
                        <div className="form-check">
                          <input type="checkbox" id={`benefits-${index}`} className="form-check-input" checked={benefits.includes(value)} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const checked = e.target.checked
                            let values = benefits
                            if (checked) values = !values.includes(value) ? [...values, value] : values
                            else values = values.filter((v) => v != value)
                            setBenefits(values)
                          }} />
                          <label htmlFor={`benefits-${index}`} className="form-check-label">{value}</label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Room Facilities</div>
                </div>
                <div className="custom-dropdown-menu__body">
                  <div className="w-100 row gx-3 row-cols-3">
                    {['Bathub', 'Coffee Tea Maker', 'Connecting Room', 'Hair Dryer', 'Kitchen', 'Washing Machine', 'Ironing', 'TV'].map((value, index) => (
                      <div key={index} className="col custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border-all">
                        <div className="form-check">
                          <input type="checkbox" id={`room-facilities-${index}`} className="form-check-input" checked={roomFacilities.includes(value)} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const checked = e.target.checked
                            let values = roomFacilities
                            if (checked) values = !values.includes(value) ? [...values, value] : values
                            else values = values.filter((v) => v != value)
                            setRoomFacilities(values)
                          }} />
                          <label htmlFor={`room-facilities-${index}`} className="form-check-label">{value}</label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Property Type</div>
                </div>
                <div className="custom-dropdown-menu__body">
                  <div className="w-100 row gx-3 row-cols-3">
                    {['Hotel', 'Lodge', 'Love Hotel', 'Guest house', 'Ryokan', 'Motel'].map((value, index) => (
                      <div key={index} className="col custom-dropdown-menu__option custom-dropdown-menu__option--readonly custom-dropdown-menu__option--border-all">
                        <div className="form-check">
                          <input type="checkbox" id={`property-type-${index}`} className="form-check-input" checked={propertyType.includes(value)} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const checked = e.target.checked
                            let values = propertyType
                            if (checked) values = !values.includes(value) ? [...values, value] : values
                            else values = values.filter((v) => v != value)
                            setPropertyType(values)
                          }} />
                          <label htmlFor={`property-type-${index}`} className="form-check-label">{value}</label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="custom-dropdown-menu__footer">
                  <div className="d-flex flex-row gap-5 align-items-center justify-content-end">
                    <div onClick={() => {
                      setBenefits([])
                      setRoomFacilities([])
                      setPropertyType([])
                    }} className="link-green-01" style={{ cursor: 'pointer' }}>Reset</div>
                    <button onClick={() => {
                      props.benefits.onChange(benefits)
                      props.room_facilities.onChange(roomFacilities)
                      props.property_type.onChange(propertyType)
                    }} type="button" className="btn btn-success">Apply</button>
                  </div>
                </div>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const Sidebar = (props: {
  selectedSortBy: string
  updateSelectedSortBy: (value: string) => void
  sortBy: SortBy[]
  benefits: {
    values: string[]
    onChange: (values: string[]) => void
  }
}) => {
  const sidebarFilters = ['Book without credit card', 'Breakfast included', 'Free cancellation', 'All-inclusive', 'Breakfast & dinner included', 'No prepayment']
  const { sortBy, selectedSortBy, updateSelectedSortBy, benefits } = props
  const [allBenefits, setAllBenefits] = useState<boolean>(false)

  useEffect(() => {
    benefits.onChange(allBenefits ? sidebarFilters : [])
  }, [allBenefits])


  return (
    <div className="search-hotel__sidemenu">
      {/* TODO: Enable this feature once the design or request has been fixed */}
      {/* <div className="search-hotel__sidemenu-map">
        <BlurPlaceholderImage src={sidemenuMapImage} alt="Trending City" width={265} height={117} />
        <div className="search-hotel__sidemenu-map-overlay"></div>
        <button className="search-hotel__sidemenu-map-button btn btn-sm btn-success">
          <SVGIcon src={Icons.Upload} width={20} height={20} />
          Upload
        </button>
      </div> */}
      <div className="search-hotel__sidemenu-filter">
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#popularFilterCollapse" role="button" aria-expanded="true" aria-controls="popularFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Popular filters</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="popularFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterInputAll" className="form-check-input" defaultChecked />
              <input type="checkbox" id={`sidebar-benefits-all`} className="form-check-input" checked={allBenefits} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const checked = e.target.checked
                setAllBenefits(checked)
              }} />
              <label htmlFor={`sidebar-benefits-all`} className="form-check-label">All</label>
            </div>
            {sidebarFilters.map((value, index) => (
              <div key={index} className="search-hotel__sidemenu-filter-item form-check">
                <input type="checkbox" id={`sidebar-benefits-${index}`} className="form-check-input" checked={benefits.values.includes(value)} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const checked = e.target.checked
                  let values = benefits.values
                  if (checked) values = !values.includes(value) ? [...values, value] : values
                  else values = values.filter((v) => v != value)
                  benefits.onChange(values)
                }} />
                <label htmlFor={`sidebar-benefits-${index}`} className="form-check-label">{value}</label>
              </div>
            ))}
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#sortFilterCollapse" role="button" aria-expanded="true" aria-controls="sortFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Sort By</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="sortFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            {sortBy.map((item, index) => (
              <div key={index} className="search-hotel__sidemenu-filter-item form-check">
                <input type="radio" id={`filter-sort-${item.name}`} name="filter-sort" className="form-check-input" value={item.name} checked={item.name === selectedSortBy} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateSelectedSortBy(e.target.value)} />
                <label htmlFor={`filter-sort-${item.name}`} className="form-check-label">{item.display}</label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchHotel