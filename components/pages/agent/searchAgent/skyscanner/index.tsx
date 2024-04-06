import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Icons } from '@/types/enums'
import SVGIcon from '@/components/elements/icons'
import { BlurPlaceholderImage } from '@/components/elements/images'
import RangeSlider from '@/components/elements/rangeSlider'
import airlineQatarAirways from '@/assets/images/airline_partner_qatar_airways.png'
import { useRouter } from 'next/router'
import { callSkyscannerAPI } from '@/lib/axiosHelper'
import moment from 'moment'
import DropdownMenu from '@/components/elements/dropdownMenu'
import LoadingOverlay from '@/components/loadingOverlay'

interface IProps {
  origin, destination, dyear, dmonth, dday, ryear, rmonth, rday, adults, childrens, cabinClass
}


const SearchFlightsSkyscanner = (props: IProps) => {
  const itemsPerPage = 10
  const sortByOptions = {
    best: 'Best',
    cheapest: 'Cheapest',
    fastest: 'Fastest'
  }

  const stopOptions = {
    direct: 'Direct',
    oneStop: '1 stop',
    twoPlusStops: '2+ stops'
  }

  // const router = useRouter()
  const { origin, destination, dyear, dmonth, dday, ryear, rmonth, rday, adults, childrens, cabinClass } = props || {}

  const [loading, setLoading] = useState<boolean>(true)
  const [loadingPoll, setLoadingPoll] = useState<boolean>(false)
  const [data, setData] = useState(null)
  const [pollSessionToken, setPollSessionToken] = useState<string>(null)

  const [sortBy, setSortBy] = useState<string>(Object.keys(sortByOptions)[0])
  const [showSortByDropdown, setShowSortByDropdown] = useState<boolean>(false)

  const [currentPage, setCurrentPage] = useState<number>(1)

  const [filtersData, setFiltersData] = useState({
    carriers: {},
    duration: [0, 0],
    stops: stopOptions
  })

  const [filters, setFilters] = useState({
    carriers: [],
    duration: [0, 0],
    stops: [...Object.keys(stopOptions)]
  })

  const loadFlights = async () => {
    if (!(origin && destination && dyear && dmonth && dday && adults && cabinClass)) {
      setLoading(false)

      return
    }

    setLoading(true)

    const payload = {
      query: {
        market: 'US',
        locale: 'en-US',
        currency: 'USD',
        adults,
        ...(parseInt((childrens || '0') as string) > 0 ? { childrenAges: Array.from({ length: parseInt((childrens || '0') as string) }, (_, i) => 15) } : {}),
        cabinClass,
        queryLegs: [
          {
            originPlaceId: {
              iata: origin
            },
            destinationPlaceId: {
              iata: destination
            },
            date: {
              year: dyear,
              month: dmonth,
              day: dday
            }
          },
          ...((ryear && rmonth && rday) ? [{
            originPlaceId: {
              iata: destination
            },
            destinationPlaceId: {
              iata: origin
            },
            date: {
              year: ryear,
              month: rmonth,
              day: rday
            }
          }] : [])
        ]
      }
    }

    const { ok, data, status, error } = await callSkyscannerAPI({
      url: 'https://partners.api.skyscanner.net/apiservices/v3/flights/live/search/create',
      method: 'POST',
      data: payload
    })

    if (ok && data) {
      setData(data?.content)
      setPollSessionToken(data?.sessionToken)
    }

    setLoading(false)
  }

  useEffect(() => {
    if (pollSessionToken) {
      let pollTimeout = null
      let pollTimeoutCount = 0

      pollTimeout = setInterval(async () => {
        pollTimeoutCount++
        if (pollTimeout >= 10) clearInterval(pollTimeout)

        setLoadingPoll(true)

        const { ok, data, status, error } = await callSkyscannerAPI({
          url: `https://partners.api.skyscanner.net/apiservices/v3/flights/live/search/poll/${pollSessionToken}`,
          method: 'POST'
        })

        if (ok && data) {
          setData(data?.content)

          if (data?.status === 'RESULT_STATUS_COMPLETE') clearInterval(pollTimeout)
        }

        setLoadingPoll(false)
      }, 500)
    }
  }, [pollSessionToken])

  useEffect(() => {
    if (data) {
      if (data?.results?.carriers) {
        setFiltersData(prevState => ({ ...prevState, carriers: data?.results?.carriers }))
      }

      if (data?.stats?.itineraries?.minDuration && data?.stats?.itineraries?.maxDuration) {
        setFiltersData(prevState => ({ ...prevState, duration: [data?.stats?.itineraries?.minDuration, data?.stats?.itineraries?.maxDuration] }))
      }
    }
  }, [data])

  useEffect(() => {
    if (filtersData.carriers) {
      setFilters(prevState => ({ ...prevState, carriers: Object.keys(filtersData.carriers) }))
    }

    if (filtersData.duration) {
      setFilters(prevState => ({ ...prevState, duration: [(60 * Math.floor(filtersData.duration[0] / 60)), (60 * Math.ceil(filtersData.duration[1] / 60))] }))
    }
  }, [filtersData])


  useEffect(() => {
    loadFlights()
  }, [props])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [currentPage])

  const filteredData = data ? (data?.sortingOptions?.[sortBy] || [])
    .filter(({ itineraryId }, index) => {
      const itinerary = data?.results?.itineraries[itineraryId]
      const firstLeg = data?.results?.legs[itinerary.legIds[0]]
      const secondLeg = itinerary.legIds.length > 1 ? data?.results?.legs[itinerary.legIds[1]] : null

      const isFilteredStops = !!(filters.stops.filter((key) => (key === 'twoPlusStops' ? (firstLeg?.stopCount > 2 || secondLeg?.stopCount > 2) : (key === 'oneStop' ? (firstLeg?.stopCount === 1 || secondLeg?.stopCount === 1) : (firstLeg?.stopCount === 0 || secondLeg?.stopCount === 0)))).length)

      const isFilteredDuration = !!(parseInt(firstLeg?.durationInMinutes || '0') + parseInt(secondLeg?.durationInMinutes || '0') >= filters.duration[0] && parseInt(firstLeg?.durationInMinutes || '0') + parseInt(secondLeg?.durationInMinutes || '0') <= filters.duration[1])

      const isFilteredCarriers = !!([...(firstLeg?.operatingCarrierIds || []), ...(secondLeg?.operatingCarrierIds || [])].filter((carrierId) => filters.carriers.includes(carrierId)).length)

      return isFilteredStops && isFilteredDuration && isFilteredCarriers
    }) : []

  const pageCounts = Math.ceil(filteredData.length / itemsPerPage)


  return (
    <main className="search-hotel search-flight">
      <SearchForm
        isOneWay={!(ryear && rmonth && rday)}
        departure={origin as string}
        arrival={destination as string}
        adults={parseInt((adults || '0') as string)}
        childrens={parseInt((childrens || '0') as string)}
        date={[...((dyear && dmonth && dday) ? [moment(`${dyear}-${('0' + dmonth).slice(-2)}-${('0' + dday).slice(-2)}`).format('ddd, D MMM')] : []), ...((ryear && rmonth && rday) ? [moment(`${ryear}-${('0' + rmonth).slice(-2)}-${('0' + rday).slice(-2)}`).format('ddd, D MMM')] : [])]}
        cabinClass={((cabinClass || '') as string).toLowerCase().replace('cabin_class_', '').replaceAll('_', ' ')}
      />
      <div className="container">
        <div className="search-hotel__wrapper">
          {(!loading && data) && (
            <Sidebar
              stops={{
                selected: filters.stops,
                options: filtersData.stops,
                onChange: (selected) => setFilters(prevState => ({ ...prevState, stops: selected }))
              }}
              duration={{
                min: filtersData.duration[0],
                max: filtersData.duration[1],
                values: [filters.duration[0], filters.duration[1]],
                onChange: (values) => setFilters(prevState => ({ ...prevState, duration: values }))
              }}
              carriers={{
                selected: filters.carriers,
                options: filtersData.carriers,
                onChange: (selected) => setFilters(prevState => ({ ...prevState, carriers: selected }))
              }}
            />
          )}
          <div className="search-hotel__content">
            {(!loading && data) && (
              <div className="search-hotel__content-header">
                <div className="search-hotel__content-header-title">Showing {filteredData.length} best flights with best deals{loadingPoll && '. Loading find your best flights...'}</div>
                <div className="custom-dropdown">
                  <div className="custom-dropdown-toggle" onClick={() => setShowSortByDropdown(true)}>
                    <div>Sort By : {sortByOptions[sortBy]}</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  <DropdownMenu show={showSortByDropdown} setShow={setShowSortByDropdown} className="search-hotel__filter-dropdown-menu" style={{ width: '100%' }}>
                    <div className="custom-dropdown-menu__options">
                      {Object.keys(sortByOptions).map((key, index) => (
                        <div key={key} onClick={() => {
                          setSortBy(key)
                          setShowSortByDropdown(false)
                        }} className="custom-dropdown-menu__option">{sortByOptions[key]}</div>
                      ))}
                    </div>
                  </DropdownMenu>
                </div>
              </div>
            )}
            <div className="flight-list">
              {loading ? (
                <LoadingOverlay />
              ) : (!filteredData.length ? (
                <div className="text-center">Sorry, there aren't any flights that match your filters.</div>
              ) : filteredData
                .map(({ score, itineraryId }, index) => {
                  const itinerary = data?.results?.itineraries[itineraryId]
                  const firstLeg = data?.results?.legs[itinerary.legIds[0]]
                  const firstLegCarriers = (firstLeg?.operatingCarrierIds || []).map(carrierId => ({
                    name: data?.results?.carriers[carrierId].name,
                    imageUrl: data?.results?.carriers[carrierId].imageUrl,
                  }))
                  const firstLegSegments = (firstLeg?.segmentIds || []).map(segmentId => ({
                    originIata: data?.results?.places[data?.results?.segments[segmentId].originPlaceId].iata,
                    destinationIata: data?.results?.places[data?.results?.segments[segmentId].destinationPlaceId].iata,
                  }))

                  const secondLeg = itinerary.legIds.length > 1 ? data?.results?.legs[itinerary.legIds[1]] : null
                  const secondLegCarriers = secondLeg && (secondLeg?.operatingCarrierIds || []).map(carrierId => ({
                    name: data?.results?.carriers[carrierId].name,
                    imageUrl: data?.results?.carriers[carrierId].imageUrl,
                  }))
                  const secondLegSegments = secondLeg && (secondLeg?.segmentIds || []).map(segmentId => ({
                    originIata: data?.results?.places[data?.results?.segments[segmentId].originPlaceId].iata,
                    destinationIata: data?.results?.places[data?.results?.segments[segmentId].destinationPlaceId].iata,
                  }))

                  const filteredPaginationItems = (index >= ((currentPage - 1) * itemsPerPage) && index < (currentPage * itemsPerPage))

                  const shownItem = filteredPaginationItems

                  return shownItem && (
                    <FlightCard
                      price={{
                        amount: itinerary?.pricingOptions[0]?.price?.amount,
                        unit: itinerary?.pricingOptions[0]?.price?.unit,
                        deals: itinerary?.pricingOptions.length
                      }}
                      deepLink={itinerary?.pricingOptions[0]?.items[0]?.deepLink}
                      key={itineraryId}
                      firstLeg={{
                        departureDateTime: firstLeg?.departureDateTime,
                        arrivalDateTime: firstLeg?.arrivalDateTime,
                        durationInMinutes: firstLeg?.durationInMinutes,
                        stopCount: firstLeg?.stopCount,
                        carriers: firstLegCarriers,
                        segments: firstLegSegments
                      }}
                      secondLeg={secondLeg ? {
                        departureDateTime: secondLeg?.departureDateTime,
                        arrivalDateTime: secondLeg?.arrivalDateTime,
                        durationInMinutes: secondLeg?.durationInMinutes,
                        stopCount: firstLeg?.stopCount,
                        carriers: secondLegCarriers,
                        segments: secondLegSegments
                      } : null}
                    />
                  )
                })
              )}
            </div>
            {(!loading && !!filteredData.length) && (
              <div className="search-hotel__pagination">
                <div className="pagination">
                  <button type="button" onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)} className="pagination__button pagination__button--arrow" style={{ transform: 'rotate(90deg)', cursor: currentPage === 1 ? 'default' : 'pointer' }}>
                    <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                  </button>
                  {Array.from({ length: pageCounts }, (_, i) => i + 1).map((number) => {
                    const isCloseToCurrent = number >= currentPage - 2 && number <= currentPage + 2
                    const hasMoreOnLeft = number !== 1 && number === currentPage - 3
                    const hasMoreOnRight = number !== pageCounts && number === currentPage + 3
                    const isFirst = number === 1
                    const isLast = number === pageCounts

                    const isVisible = isCloseToCurrent || hasMoreOnLeft || hasMoreOnRight || isFirst || isLast

                    return isVisible && (
                      <button key={number} onClick={() => !(hasMoreOnLeft || hasMoreOnRight) && setCurrentPage(number)} type="button" className={`pagination__button ${number === currentPage ? 'active' : ''}`} style={{ cursor: hasMoreOnLeft || hasMoreOnRight ? 'default' : 'pointer' }}>{(hasMoreOnLeft || hasMoreOnRight) ? '...' : number}</button>
                    )
                  })}
                  <button type="button" onClick={() => currentPage < pageCounts && setCurrentPage(currentPage + 1)} className="pagination__button pagination__button--arrow" style={{ transform: 'rotate(-90deg)', cursor: currentPage === pageCounts ? 'default' : 'pointer' }}>
                    <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}


interface SearchFormProps {
  isOneWay: boolean
  departure: string
  arrival: string
  date: string[]
  adults: number
  childrens: number
  cabinClass: string
}

const SearchForm = (props: SearchFormProps) => {
  const { isOneWay, departure, arrival, date, adults, childrens, cabinClass } = props

  return (
    <div className="search-flight-header">
      <div className="container">
        <div className="search-flight-header__inner">
          <div className="search-flight-header__details">
            <div className="search-flight-header__route">
              <div className="search-flight-header__route-icon">
                <SVGIcon src={Icons.AirplaneTakeOff} width={24} height={24} />
              </div>
              <div>
                <div className="search-flight-header__route-header">Departure & Arrival</div>
                <div className="search-flight-header__route-details">
                  <div>{departure}</div>
                  <SVGIcon src={isOneWay ? Icons.ArrowRight : Icons.ArrowLeftRight} width={20} height={20} />
                  <div>{arrival}</div>
                </div>
              </div>
            </div>
            <div className="search-flight-header__separator" />
            <div className="search-flight-header__field">
              <div className="search-flight-header__field-header">Date & Passenger</div>
              <div className="search-flight-header__field-details">
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                {date.map(item => (
                  <>
                    <div>{item}</div>
                    <div className="search-flight-header__field-details-bullet" />
                  </>
                ))}
                <div>{adults + childrens} Passenger</div>
                <div className="search-flight-header__field-details-bullet" />
                <div className="text-capitalize">{cabinClass}</div>
              </div>
            </div>
          </div>
          <div className="search-flight-header__cta">
            <div>
              <Link href="/agent/trips?search=flights" className="btn btn-success rounded-pill">Change Search</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


interface SidebarProps {
  stops: {
    selected: string[]
    options: { [stopId: string]: string }
    onChange: (selected: string[]) => void
  }
  duration: {
    min: number
    max: number
    values: [number, number]
    onChange: (values: [number, number]) => void
  }
  carriers: {
    selected: string[]
    options: { [carrierId: string]: any }
    onChange: (selected: string[]) => void
  }
}

const Sidebar = (props: SidebarProps) => {
  const { stops, duration, carriers } = props

  return (
    <div className="search-hotel__sidemenu">
      <div className="search-hotel__sidemenu-filter">
        {!!Object.keys(stops.options).length && (
          <div className="search-hotel__sidemenu-filter-block">
            <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#transitFilterCollapse" role="button" aria-expanded="true" aria-controls="transitFilterCollapse">
              <div className="search-hotel__sidemenu-filter-head--title">Stops</div>
              <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
            </a>
            <div id="transitFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
              {Object.keys(stops.options).map(key => (
                <div key={key} className="search-hotel__sidemenu-filter-item form-check">
                  <input
                    checked={stops.selected.includes(key)}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (e.target.checked) {
                        if (!stops.selected.includes(key)) stops.onChange([...stops.selected, key])
                      } else {
                        stops.onChange(stops.selected.filter(item => item !== key))
                      }
                    }}
                    type="checkbox" id={`filter-stop-${key}`} className="form-check-input" />
                  <label htmlFor={`filter-stop-${key}`} className="form-check-label">{stops.options[key]}</label>
                </div>
              ))}
            </div>
          </div>
        )}
        {(duration.min > 0 && duration.max > 0) && (
          <div className="search-hotel__sidemenu-filter-block">
            <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#journeyDurationFilterCollapse" role="button" aria-expanded="true" aria-controls="journeyDurationFilterCollapse">
              <div className="search-hotel__sidemenu-filter-head--title">Journey Duration</div>
              <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
            </a>
            <div id="journeyDurationFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
              <div className="text-neutral-subtle">{(duration.values[0] / 60).toFixed(1)}h - {(duration.values[1] / 60).toFixed(1)}h</div>
              <div className="pt-2">
                <div className="px-2">
                  <RangeSlider onSlideEnd={(values) => duration.onChange([values[0], values[1]])} domain={[(60 * Math.floor(duration.min / 60)), (60 * Math.ceil(duration.max / 60))]} values={duration.values} step={30} />
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="text-neutral-subtle">{((60 * Math.floor(duration.min / 60)) / 60).toFixed(1)}h</div>
                  <div className="text-neutral-subtle">{((60 * Math.ceil(duration.max / 60)) / 60).toFixed(1)}h</div>
                </div>
              </div>
            </div>
          </div>
        )}
        {!!Object.keys(carriers.options).length && (
          <div className="search-hotel__sidemenu-filter-block">
            <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#airlinesFilterCollapse" role="button" aria-expanded="true" aria-controls="airlinesFilterCollapse">
              <div className="search-hotel__sidemenu-filter-head--title">Airlines</div>
              <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
            </a>
            <div id="airlinesFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
              {Object.keys(carriers.options).map(key => (
                <div key={key} className="search-hotel__sidemenu-filter-item justify-content-between">
                  <div className="form-check">
                    <input
                      checked={carriers.selected.includes(key)}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        if (e.target.checked) {
                          if (!carriers.selected.includes(key)) carriers.onChange([...carriers.selected, key])
                        } else {
                          carriers.onChange(carriers.selected.filter(item => item !== key))
                        }
                      }}
                      type="checkbox" id={`filter-airline-${key}`} className="form-check-input" />
                    <label htmlFor={`filter-airline-${key}`} className="form-check-label">{carriers.options[key]?.name}</label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}


interface FlightCardProps {
  price: {
    amount: number
    unit: string
    deals: number
  }
  deepLink: string
  firstLeg: {
    departureDateTime: {
      year: number
      month: number
      day: number
      hour: number
      minute: number
      second: number
    }
    arrivalDateTime: {
      year: number
      month: number
      day: number
      hour: number
      minute: number
      second: number
    }
    durationInMinutes: number
    stopCount: number
    carriers: {
      name: string
      imageUrl: string
    }[]
    segments: {
      originIata: string
      destinationIata: string
    }[]
  }
  secondLeg?: {
    departureDateTime: {
      year: number
      month: number
      day: number
      hour: number
      minute: number
      second: number
    }
    arrivalDateTime: {
      year: number
      month: number
      day: number
      hour: number
      minute: number
      second: number
    }
    durationInMinutes: number
    stopCount: number
    carriers: {
      name: string
      imageUrl: string
    }[]
    segments: {
      originIata: string
      destinationIata: string
    }[]
  }
}

const FlightCard = (props: FlightCardProps) => {
  const { price, deepLink, firstLeg } = props
  const priceUnits = {
    PRICE_UNIT_UNSPECIFIED: 1,
    PRICE_UNIT_WHOLE: 1,
    PRICE_UNIT_CENTI: 100,
    PRICE_UNIT_MILLI: 1000,
    PRICE_UNIT_MICRO: 1000000
  }

  return (
    <div className="flight-card">
      <div className="flex-grow-1 d-flex flex-column align-items-stretch">
        <div className="d-flex flex-row align-items-stretch">
          {!!firstLeg.carriers.length && (
            <div className="flight-card__brand" style={{ flex: 'none', width: 200, textAlign: 'center' }}>
              <div className="flight-card__brand-name">{firstLeg.carriers[0].name}</div>
              <div className="flight-card__brand-image">
                <BlurPlaceholderImage src={firstLeg.carriers[0].imageUrl} alt={firstLeg.carriers[0].name} width={160} height={48} />
              </div>
              {firstLeg.carriers.length > 1 && (
                <div className="fs-sm">{firstLeg.carriers.filter((_, index) => index !== 0).map(({ name }) => ` + ${name}`)}</div>
              )}
            </div>
          )}
          <div className="flight-card__routes" style={{ flex: '1', justifyContent: 'center' }}>
            <div>
              <div className="flight-card__route-time">{('0' + firstLeg.departureDateTime.hour).slice(-2)}:{('0' + firstLeg.departureDateTime.minute).slice(-2)}</div>
              <div className="flight-card__route-code">{firstLeg.segments[0].originIata}</div>
            </div>
            <div className="flight-card__route-details">
              <div className="flight-card__route-details-inner">
                <div className="flight-card__route-details-duration">{Math.floor(firstLeg.durationInMinutes / 60)}h {moment.duration(firstLeg.durationInMinutes, 'minutes').minutes()}m</div>
                <SVGIcon src={Icons.AirplaneLine} width={61} height={8} className="flight-card__route-details-line" />
                <div className="flight-card__route-details-transit">
                  <span>
                    {firstLeg.stopCount > 0 ? `${firstLeg.stopCount} Transit` : 'Direct'}
                  </span>
                  {firstLeg.stopCount > 0 && (
                    <span>
                      {' (' + firstLeg.segments.filter((_, index) => index !== 0).map(({ originIata }) => originIata).join(', ') + ')'}
                    </span>
                  )}
                </div>
              </div>
              <SVGIcon src={Icons.Airplane} width={16} height={16} className="flight-card__route-details-icon" />
            </div>
            <div>
              <div className="flight-card__route-time">{('0' + firstLeg.arrivalDateTime.hour).slice(-2)}:{('0' + firstLeg.arrivalDateTime.minute).slice(-2)}</div>
              <div className="flight-card__route-code">{firstLeg.segments[firstLeg.segments.length - 1].destinationIata}</div>
            </div>
          </div>
        </div>
        {props?.secondLeg && (
          <div className="d-flex flex-row align-items-stretch">
            {!!props.secondLeg.carriers.length && (
              <div className="flight-card__brand" style={{ flex: 'none', width: 200, textAlign: 'center' }}>
                <div className="flight-card__brand-name">{props.secondLeg.carriers[0].name}</div>
                <div className="flight-card__brand-image">
                  <BlurPlaceholderImage src={props.secondLeg.carriers[0].imageUrl} alt={props.secondLeg.carriers[0].name} width={160} height={48} />
                </div>
                {props.secondLeg.carriers.length > 1 && (
                  <div className="fs-sm">{props.secondLeg.carriers.filter((_, index) => index !== 0).map(({ name }) => ` + ${name}`)}</div>
                )}
              </div>
            )}
            <div className="flight-card__routes" style={{ flex: '1', justifyContent: 'center' }}>
              <div>
                <div className="flight-card__route-time">{('0' + props.secondLeg.departureDateTime.hour).slice(-2)}:{('0' + props.secondLeg.departureDateTime.minute).slice(-2)}</div>
                <div className="flight-card__route-code">{props.secondLeg.segments[0].originIata}</div>
              </div>
              <div className="flight-card__route-details">
                <div className="flight-card__route-details-inner">
                  <div className="flight-card__route-details-duration">{Math.floor(props.secondLeg.durationInMinutes / 60)}h {moment.duration(props.secondLeg.durationInMinutes, 'minutes').minutes()}m</div>
                  <SVGIcon src={Icons.AirplaneLine} width={61} height={8} className="flight-card__route-details-line" />
                  <div className="flight-card__route-details-transit">
                    <span>
                      {props.secondLeg.stopCount > 0 ? `${props.secondLeg.stopCount} Transit` : 'Direct'}
                    </span>
                    {props.secondLeg.stopCount > 0 && (
                      <span>
                        {' (' + props.secondLeg.segments.filter((_, index) => index !== 0).map(({ originIata }) => originIata).join(', ') + ')'}
                      </span>
                    )}
                  </div>
                </div>
                <SVGIcon src={Icons.Airplane} width={16} height={16} className="flight-card__route-details-icon" />
              </div>
              <div>
                <div className="flight-card__route-time">{('0' + props.secondLeg.arrivalDateTime.hour).slice(-2)}:{('0' + props.secondLeg.arrivalDateTime.minute).slice(-2)}</div>
                <div className="flight-card__route-code">{props.secondLeg.segments[props.secondLeg.segments.length - 1].destinationIata}</div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flight-card__details" style={{ flex: 'none', width: 240 }}>
        <div className="flight-card__details-top" style={{ alignSelf: 'center' }}>
          {price.deals > 0 && <div className="fs-sm">{price.deals} deals from</div>}
          <div className="flight-card__details-price">
            <div>$ {(price.amount / (priceUnits[price.unit] || 1)).toFixed(2)}</div>
            <div>/ pax</div>
          </div>
        </div>
        <div className="flight-card__details-buttons">
          <a href={deepLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-success">Select</a>
        </div>
      </div>
    </div>
  )
}

export default SearchFlightsSkyscanner