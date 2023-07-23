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

interface IProps {

}

const SearchFlights = (props: IProps) => {
  const router = useRouter()
  const { origin, destination, dyear, dmonth, dday, ryear, rmonth, rday, adults, cabinclass: cabinClass } = router.query || {}

  const [loading, setLoading] = useState<boolean>(true)
  const [results, setResults] = useState(null)
  const [resultsSessionToken, setResultsSessionToken] = useState<string>(null)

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
      setResults(data?.content?.results)
      setResultsSessionToken(data?.sessionToken)
    }

    setLoading(false)
  }

  useEffect(() => {
    if (resultsSessionToken) {
      (async () => {
        setLoading(true)

        const { ok, data, status, error } = await callSkyscannerAPI({
          url: `https://partners.api.skyscanner.net/apiservices/v3/flights/live/search/post/${resultsSessionToken}`,
          method: 'POST'
        })

        if (ok && data) {
          setResults(data?.content?.results)
        }

        setLoading(false)
      })()
    }
  }, [resultsSessionToken])


  useEffect(() => {
    loadFlights()
  }, [router.query])

  return (
    <main className="search-hotel search-flight">
      {/* <SearchForm /> */}
      <div className="container">
        <div className="search-hotel__wrapper">
          <Sidebar />
          <div className="search-hotel__content">
            {!loading && (
              <div className="search-hotel__content-header">
                <div className="search-hotel__content-header-title">Showing {Object.keys(results?.itineraries).length} best flights with best deals</div>
                <div className="custom-dropdown">
                  <div className="custom-dropdown-toggle">
                    <div>Sort by: Recommended</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                </div>
              </div>
            )}
            <div className="flight-list">
              {loading ? (
                <div className="text-center">Loading...</div>
              ) : results && (!!Object.keys(results?.itineraries).length && (Object.keys(results?.itineraries)).map(itineraryId => {
                const itinerary = results?.itineraries[itineraryId]
                const firstLeg = results?.legs[itinerary.legIds[0]]
                const firstLegCarriers = (firstLeg?.operatingCarrierIds || []).map(carrierId => ({
                  name: results?.carriers[carrierId].name,
                  imageUrl: results?.carriers[carrierId].imageUrl,
                }))
                const firstLegSegments = (firstLeg?.segmentIds || []).map(segmentId => ({
                  originIata: results?.places[results?.segments[segmentId].originPlaceId].iata,
                  destinationIata: results?.places[results?.segments[segmentId].destinationPlaceId].iata,
                }))

                const secondLeg = itinerary.legIds.length > 1 ? results?.legs[itinerary.legIds[1]] : null
                const secondLegCarriers = secondLeg && (secondLeg?.operatingCarrierIds || []).map(carrierId => ({
                  name: results?.carriers[carrierId].name,
                  imageUrl: results?.carriers[carrierId].imageUrl,
                }))
                const secondLegSegments = secondLeg && (secondLeg?.segmentIds || []).map(segmentId => ({
                  originIata: results?.places[results?.segments[segmentId].originPlaceId].iata,
                  destinationIata: results?.places[results?.segments[segmentId].destinationPlaceId].iata,
                }))

                return (
                  <FlightCard
                    price={{
                      amount: itinerary?.pricingOptions[0]?.price?.amount,
                      unit: itinerary?.pricingOptions[0]?.price?.unit,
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
            {/* <div className="search-hotel__pagination">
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
            </div> */}
          </div>
        </div>
      </div>
    </main>
  )
}


const SearchForm = () => {
  return (
    <div className="search-flight-header">
      <div className="container">
        <div className="search-flight-header__inner">
          {/* <div className="search-flight-header__flight">
            <div>
              <div className="search-flight-header__flight-brand">
                <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
              </div>
              <div className="fw-semibold text-neutral-primary">JKTC - JED</div>
              <div className="fs-sm text-neutral-secondary">Wed, 5 Oct 2022</div>
            </div>
            <div>
              <a href="#" className="link link-green-01">Edit</a>
            </div>
          </div> */}
          <div className="search-flight-header__details">
            <div className="search-flight-header__route">
              <div className="search-flight-header__route-icon">
                <SVGIcon src={Icons.AirplaneTakeOff} width={24} height={24} />
              </div>
              <div>
                <div className="search-flight-header__route-header">Select Departure Flight</div>
                <div className="search-flight-header__route-details">
                  <div>Jakarta (JKT)</div>
                  <SVGIcon src={Icons.ArrowLeftRight} width={20} height={20} />
                  <div>Jeddah (JED)</div>
                </div>
              </div>
            </div>
            <div className="search-flight-header__separator" />
            <div className="search-flight-header__field">
              <div className="search-flight-header__field-header">Select Departure Flight</div>
              <div className="search-flight-header__field-details">
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                <div>Wed, 5 Oct</div>
                <div className="search-flight-header__field-details-bullet" />
                <div>1 Passenger</div>
                <div className="search-flight-header__field-details-bullet" />
                <div>Economy</div>
              </div>
            </div>
          </div>
          <div className="search-flight-header__return-description">
            <div>Return to jakarta</div>
          </div>
          <div className="search-flight-header__cta">
            <div>
              <button className="btn btn-success rounded-pill">Change Search</button>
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
      <div className="search-hotel__sidemenu-filter">
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#transitFilterCollapse" role="button" aria-expanded="true" aria-controls="transitFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Transit</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="transitFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTransitDone" className="form-check-input" defaultChecked />
              <label htmlFor="filterTransitDone" className="form-check-label">Done</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTransit1" className="form-check-input" />
              <label htmlFor="filterTransit1" className="form-check-label">1 Transit</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTransit2+" className="form-check-input" />
              <label htmlFor="filterTransit2+" className="form-check-label">2+ Transit</label>
            </div>
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#transitDurationFilterCollapse" role="button" aria-expanded="true" aria-controls="transitDurationFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Transit Duration</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="transitDurationFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="text-neutral-subtle">Duration per-transit : <span className="text-neutral-secondary fw-semibold">6h - 11h</span></div>
            <div className="pt-2">
              <div className="px-2">
                <RangeSlider domain={[0, 23]} values={[6, 11]} step={1} />
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <div className="text-neutral-subtle">0h</div>
                <div className="text-neutral-subtle">23h</div>
              </div>
            </div>
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#timesFilterCollapse" role="button" aria-expanded="true" aria-controls="timesFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Times</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="timesFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item">
              <div className="fw-semibold">DEPARTURE</div>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTimeDeparture1" className="form-check-input" />
              <label htmlFor="filterTimeDeparture1" className="form-check-label">00:00 - 06:00</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTimeDeparture2" className="form-check-input" />
              <label htmlFor="filterTimeDeparture2" className="form-check-label">00:00 - 06:00</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTimeDeparture3" className="form-check-input" />
              <label htmlFor="filterTimeDeparture3" className="form-check-label">00:00 - 06:00</label>
            </div>
          </div>
          <div id="timesFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item">
              <div className="fw-semibold">ARRIVAL</div>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTimeArrival1" className="form-check-input" />
              <label htmlFor="filterTimeArrival1" className="form-check-label">00:00 - 06:00</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTimeArrival2" className="form-check-input" />
              <label htmlFor="filterTimeArrival2" className="form-check-label">00:00 - 06:00</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterTimeArrival3" className="form-check-input" />
              <label htmlFor="filterTimeArrival3" className="form-check-label">00:00 - 06:00</label>
            </div>
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#airlinesFilterCollapse" role="button" aria-expanded="true" aria-controls="airlinesFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Airlines</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="airlinesFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item justify-content-between">
              <div className="form-check">
                <input type="checkbox" id="filterAirlineAll" className="form-check-input" />
                <label htmlFor="filterAirlineAll" className="form-check-label">All Airlines</label>
              </div>
              <div className="text-neutral-subtle">124</div>
            </div>
            <div className="search-hotel__sidemenu-filter-item justify-content-between">
              <div className="form-check">
                <input type="checkbox" id="filterAirline1" className="form-check-input" />
                <label htmlFor="filterAirline1" className="form-check-label">Qatar Airways</label>
              </div>
              <div className="text-neutral-subtle">65</div>
            </div>
            <div className="search-hotel__sidemenu-filter-item justify-content-between">
              <div className="form-check">
                <input type="checkbox" id="filterAirline2" className="form-check-input" />
                <label htmlFor="filterAirline2" className="form-check-label">Emirates</label>
              </div>
              <div className="text-neutral-subtle">12</div>
            </div>
            <div className="search-hotel__sidemenu-filter-item justify-content-between">
              <div className="form-check">
                <input type="checkbox" id="filterAirline3" className="form-check-input" />
                <label htmlFor="filterAirline3" className="form-check-label">Etihad</label>
              </div>
              <div className="text-neutral-subtle">23</div>
            </div>
            <div className="search-hotel__sidemenu-filter-item justify-content-between">
              <div className="form-check">
                <input type="checkbox" id="filterAirline4" className="form-check-input" />
                <label htmlFor="filterAirline4" className="form-check-label">Garuda Indonesia</label>
              </div>
              <div className="text-neutral-subtle">24</div>
            </div>
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block">
          <a className="search-hotel__sidemenu-filter-head" data-bs-toggle="collapse" href="#facilitiesFilterCollapse" role="button" aria-expanded="true" aria-controls="facilitiesFilterCollapse">
            <div className="search-hotel__sidemenu-filter-head--title">Facilities</div>
            <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
          </a>
          <div id="facilitiesFilterCollapse" className="collapse show search-hotel__sidemenu-filter-block">
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterFacilities1" className="form-check-input" />
              <label htmlFor="filterFacilities1" className="form-check-label">Baggage</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterFacilities2" className="form-check-input" />
              <label htmlFor="filterFacilities2" className="form-check-label">Entertainment</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterFacilities3" className="form-check-input" />
              <label htmlFor="filterFacilities3" className="form-check-label">Meal</label>
            </div>
            <div className="search-hotel__sidemenu-filter-item form-check">
              <input type="checkbox" id="filterFacilities4" className="form-check-input" />
              <label htmlFor="filterFacilities4" className="form-check-label">Wi-fi</label>
            </div>
          </div>
        </div>
        <div className="search-hotel__sidemenu-filter-block align-items-center">
          <a href="#" type="button" className="link link-green-01">Clear filters</a>
        </div>
      </div>
    </div>
  )
}


interface FlightCardProps {
  price: {
    amount: number
    unit: string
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
            <div className="flight-card__brand" style={{ flex: 'none', width: 160, textAlign: 'center' }}>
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
                <div className="flight-card__route-details-duration">{moment.duration(firstLeg.durationInMinutes, 'minutes').hours()}h {moment.duration(firstLeg.durationInMinutes, 'minutes').minutes()}m</div>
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
              <div className="flight-card__brand" style={{ flex: 'none', width: 160, textAlign: 'center' }}>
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
                  <div className="flight-card__route-details-duration">{moment.duration(props.secondLeg.durationInMinutes, 'minutes').hours()}h {moment.duration(props.secondLeg.durationInMinutes, 'minutes').minutes()}m</div>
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

const FlightDetails = () => {
  const [activeTab, setActiveTab] = useState<'flight-details' | 'price-details' | 'other-information'>('flight-details')
  const router = useRouter()

  return (
    <div className="modal flight-details-modal fade" id="flight-details-modal" aria-hidden="true" tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <div className="modal-title">
                <h4>Jakarta (JKT)</h4>
                <SVGIcon src={Icons.ArrowLeftRight} width={20} height={20} />
                <h4>Jeddah (JED)</h4>
              </div>
              <div className="flight-details-modal__header-caption">Wed, 5 Oct 2022</div>
            </div>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <div className="modal-body">
            <div className="tabs">
              <div className="tabs-menu">
                <button
                  className={`btn ${activeTab === 'flight-details' ? 'active' : ''}`}
                  onClick={() => setActiveTab('flight-details')}>
                  Flight Details
                </button>
                <button
                  className={`btn ${activeTab === 'price-details' ? 'active' : ''}`}
                  onClick={() => setActiveTab('price-details')}>
                  Price Details
                </button>
                <button
                  className={`btn ${activeTab === 'other-information' ? 'active' : ''}`}
                  onClick={() => setActiveTab('other-information')}>
                  Other Information
                </button>
              </div>
              <div className="tabs-content">
                {activeTab === 'flight-details' && (
                  <div className="flight-details">
                    <div className="flight-details__item flight-details__item--solid-line">
                      <div className="flight-details__item-left">
                        <div className="flight-details__time">17:10</div>
                        <div className="flight-details__date">5 Oct</div>
                      </div>
                      <div className="flight-details__item-right">
                        <div>
                          <div>
                            <div className="flight-details__airport-name">Soekarno Hatta (CGK)</div>
                            <div className="flight-details__airport-description">Terminal 3 International</div>
                          </div>
                          <div className="flight-details__facilities">
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.Suitcase} width={20} height={20} className="flight-details__facility-icon" />
                              <div>Baggage: 35 kg, without cabin</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.ForkKnife} width={20} height={20} className="flight-details__facility-icon" />
                              <div>Meals</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.WifiHigh} width={20} height={20} className="flight-details__facility-icon" />
                              <div>Free Wifi</div>
                            </div>
                            <div className="flight-details__facility flight-details__facility--large">3+</div>
                          </div>
                        </div>
                        <div className="flight-details__flight">
                          <div className="flight-details__flight-brand">
                            <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
                          </div>
                          <div>
                            <div className="flight-details__flight-code">GA-980</div>
                            <div className="flight-details__flight-class">Economy</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flight-details__item">
                      <div className="flight-details__item-left">
                        <div className="flight-details__time">22:55</div>
                        <div className="flight-details__date">5 Oct</div>
                      </div>
                      <div className="flight-details__item-right">
                        <div>
                          <div>
                            <div className="flight-details__airport-name">Abu Dhabi International Apt (AUH)</div>
                            <div className="flight-details__airport-description">Terminal 1 </div>
                          </div>
                          <div className="flight-details__facilities">
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                              <div>Baggage: 35 kg, without cabin</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.ForkKnife} width={20} height={20} />
                              <div>Meals</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                              <div>Free Wifi</div>
                            </div>
                            <div className="flight-details__facility flight-details__facility--large">3+</div>
                          </div>
                          <div className="flight-details__optional-description">
                            <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                            <div>Layover 6h 25m</div>
                          </div>
                        </div>
                        <div className="flight-details__flight">
                          <div className="flight-details__flight-brand">
                            <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
                          </div>
                          <div>
                            <div className="flight-details__flight-code">EY-475</div>
                            <div className="flight-details__flight-class">Economy</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flight-details__item flight-details__item--solid-line">
                      <div className="flight-details__item-left">
                        <div className="flight-details__time">01:30</div>
                        <div className="flight-details__date">6 Oct</div>
                      </div>
                      <div className="flight-details__item-right">
                        <div>
                          <div>
                            <div className="flight-details__airport-name">Abu Dhabi International Apt (AUH)</div>
                            <div className="flight-details__airport-description">Terminal 3 </div>
                          </div>
                          <div className="flight-details__facilities">
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                              <div>Baggage: 35 kg, without cabin</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.ForkKnife} width={20} height={20} />
                              <div>Meals</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                              <div>Free Wifi</div>
                            </div>
                            <div className="flight-details__facility flight-details__facility--large">3+</div>
                          </div>
                        </div>
                        <div className="flight-details__flight">
                          <div className="flight-details__flight-brand">
                            <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
                          </div>
                          <div>
                            <div className="flight-details__flight-code">EY-475</div>
                            <div className="flight-details__flight-class">Economy</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flight-details__item">
                      <div className="flight-details__item-left">
                        <div className="flight-details__time">02:30</div>
                        <div className="flight-details__date">6 Oct</div>
                      </div>
                      <div className="flight-details__item-right">
                        <div>
                          <div>
                            <div className="flight-details__airport-name">Jeddah (JED)</div>
                            <div className="flight-details__airport-description">Terminal 1 </div>
                          </div>
                          <div className="flight-details__facilities">
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.Suitcase} width={20} height={20} />
                              <div>Baggage: 35 kg, without cabin</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.ForkKnife} width={20} height={20} />
                              <div>Meals</div>
                            </div>
                            <div className="flight-details__facility">
                              <SVGIcon src={Icons.WifiHigh} width={20} height={20} />
                              <div>Free Wifi</div>
                            </div>
                            <div className="flight-details__facility flight-details__facility--large">3+</div>
                          </div>
                          <div className="flight-details__optional-description">
                            <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                            <div>Layover 6h 25m</div>
                          </div>
                        </div>
                        <div className="flight-details__flight">
                          <div className="flight-details__flight-brand">
                            <BlurPlaceholderImage src={airlineQatarAirways} alt="Qatar Airways" width={160} height={48} />
                          </div>
                          <div>
                            <div className="flight-details__flight-code">EY-475</div>
                            <div className="flight-details__flight-class">Economy</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'price-details' && (
                  <div className="price-details">
                    <div className="row row-cols-2">
                      <div className="col">
                        <ul className="m-0">
                          <li className="price-details__title price-details__title--main">Ticket (1 adult)</li>
                        </ul>
                      </div>
                      <div className="col">
                        <div className="price-details__value">$ 1,882.29</div>
                      </div>
                    </div>
                    <div className="row row-cols-2">
                      <div className="col">
                        <ul className="m-0">
                          <li className="price-details__title">Flight fare</li>
                        </ul>
                      </div>
                      <div className="col">
                        <div className="price-details__value">$ 1,659.99</div>
                      </div>
                    </div>
                    <div className="row row-cols-2">
                      <div className="col">
                        <ul className="m-0">
                          <li className="price-details__title">Taxes and fees</li>
                        </ul>
                      </div>
                      <div className="col">
                        <div className="price-details__value">$ 165.99</div>
                      </div>
                    </div>
                    <div className="row row-cols-2">
                      <div className="col">
                        <ul className="m-0">
                          <li className="price-details__title">Platform service fee</li>
                        </ul>
                      </div>
                      <div className="col">
                        <div className="price-details__value">$ 56.33</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'other-information' && (
                  <div className="other-information">
                    <div>
                      <div className="other-information__title">Refund Information</div>
                      <div className="other-information__content">
                        <div className="other-information__content-title">Cancellation Fee</div>
                        <div className="other-information__content-description">
                          <p>*From departure date
                            <ul className="m-0">
                              <li>This is the method to estimate the refund amount: Ticket Price - Cancellation Fee.</li>
                              <li>All charges above are for one passenger.</li>
                              <li>Charges are subject to change by the airline.</li>
                              <li>The refund will be given following the airline and tiket.com’s cancellation terms & conditions. You may receive cash, travel credits, vouchers, points, or any combination of these.</li>
                              <li>You can only request a refund for the PCR and Rapid Antigen voucher if the voucher has not been used.</li>
                            </ul>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="other-information__title">Reschedule Information</div>
                      <div className="other-information__content">
                        <div className="other-information__content-title">Reschedule Fee</div>
                        <div className="other-information__content-description">
                          <p>*From departure date
                            <ul className="m-0">
                              <li>This is the method to estimate the refund amount: Ticket Price - Cancellation Fee.</li>
                              <li>All charges above are for one passenger.</li>
                              <li>Charges are subject to change by the airline.</li>
                              <li>The refund will be given following the airline and tiket.com’s cancellation terms & conditions. You may receive cash, travel credits, vouchers, points, or any combination of these.</li>
                              <li>You can only request a refund for the PCR and Rapid Antigen voucher if the voucher has not been used.</li>
                            </ul>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <div className="price">
              <div className="price__title">Total Price:</div>
              <div>
                <h5 className="price__value">$ 1,882.29</h5>
                <div className="price__description">Includes taxes and charges</div>
              </div>
            </div>
            <a onClick={() => router.push('/booking/flights/')} type="button" className="btn btn-success" data-bs-dismiss='modal'>Select Flight</a>
          </div>
        </div>
      </div>
    </div>

  )
}

export default SearchFlights