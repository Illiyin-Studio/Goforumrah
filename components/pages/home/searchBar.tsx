import React, { useEffect, useState } from 'react'
import { Icons } from '@/types/enums'
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { DateRange, Calendar, Range } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import moment from 'moment';
import Link from 'next/link';

interface Passenger {
  adult: number
  children: number
  room: number
}

interface HotelSearchBarProps {
  useVariant?: boolean
}



export const HotelSearchBar = (props: HotelSearchBarProps) => {
  const { useVariant } = props

  const [showLocationDropdown, setShowLocationDropdown] = useState<boolean>(false)
  const [location, setLocation] = useState<string>('')
  const handleClickLocationOption = (location: string) => {
    setLocation(location)
    setShowLocationDropdown(false)
  }

  const [showDateDropdown, setShowDateDropdown] = useState<boolean>(false)
  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    // endDate: moment().add(1, 'day').toDate(),
    key: 'selection',
  })
  const isDateRangeHasChanged = dateRange.startDate.getTime() !== dateRange.endDate.getTime()

  const [showPassengerDropdown, setShowPassengerDropdown] = useState<boolean>(false)
  const [passengerHasChanged, setPassengerHasChanged] = useState<boolean>(false)
  const [passenger, setPassenger] = useState<Passenger>({ adult: 1, children: 0, room: 1 })
  const handleUpdatePassenger = (passenger: Passenger) => {
    setPassenger(passenger)
    setPassengerHasChanged(true)
  }


  return (
    <div className={`search-bar ${useVariant ? 'search-bar--variant' : ''}`}>
      <div className={`search-bar__item search-bar__item--grow ${showLocationDropdown ? 'search-bar__item--active' : ''}`}>
        {useVariant && (
          <div className="search-bar__item-title">Destination</div>
        )}
        <div className={`search-bar__field ${location ? 'has-value' : ''} ${useVariant ? 'search-bar__field--variant' : ''}`}>
          <SVGIcon src={Icons.Hotel} width={20} height={20} />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.currentTarget.value)}
            onFocus={() => setShowLocationDropdown(true)}
            onClick={() => setShowLocationDropdown(true)}
            className="search-bar__input"
            placeholder="Where are you going?" />
        </div>
        <DropdownMenu show={showLocationDropdown} setShow={setShowLocationDropdown} className="search-bar__location-dropdown" style={{ marginTop: 36 }}>
          <div className="custom-dropdown-menu__header">
            <div className="custom-dropdown-menu__title">Popular Destination</div>
          </div>
          <div className="custom-dropdown-menu__options">
            <div onClick={() => { handleClickLocationOption('Jeddah, Saudi Arabia') }} className="custom-dropdown-menu__option">
              <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
              <div>
                <div className="custom-dropdown-menu__option-title">Jeddah, Saudi Arabia</div>
                <div className="custom-dropdown-menu__option-description">Jeddah</div>
              </div>
            </div>
            <div onClick={() => { handleClickLocationOption('Madinah, Saudi Arabia') }} className="custom-dropdown-menu__option">
              <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
              <div>
                <div className="custom-dropdown-menu__option-title">Madinah, Saudi Arabia</div>
                <div className="custom-dropdown-menu__option-description">Madinah</div>
              </div>
            </div>
            <div onClick={() => { handleClickLocationOption('Riyadh, Saudi Arabia') }} className="custom-dropdown-menu__option">
              <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
              <div>
                <div className="custom-dropdown-menu__option-title">Riyadh, Saudi Arabia</div>
                <div className="custom-dropdown-menu__option-description">Riyadh</div>
              </div>
            </div>
          </div>
        </DropdownMenu>
      </div>
      <div className="search-bar__separator"></div>
      <div className={`search-bar__item ${showDateDropdown ? 'search-bar__item--active' : ''}`}>
        {useVariant && (
          <div className="search-bar__date-split">
            <div>
              <div className="search-bar__item-title">Check In</div>
              <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''} ${useVariant ? 'search-bar__field--variant' : ''}`} style={{ cursor: 'pointer' }}>
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                <div>{isDateRangeHasChanged ? moment(dateRange.startDate).format('MMM DD') : 'Check in'}</div>
              </div>
            </div>
            <div className="search-bar__date-night-indicator">
              <div>
                <SVGIcon src={Icons.SunHorizon} width={16} height={16} />
                <div>{isDateRangeHasChanged ? moment(dateRange.endDate).diff(moment(dateRange.startDate), 'days') : '-'}</div>
              </div>
              <div>Night</div>
            </div>
            <div>
              <div className="search-bar__item-title">Check Out</div>
              <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''} ${useVariant ? 'search-bar__field--variant' : ''}`} style={{ cursor: 'pointer' }}>
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                <div>{isDateRangeHasChanged ? moment(dateRange.endDate).format('MMM DD') : 'Check in'}</div>
              </div>
            </div>
          </div>
        )}

        {!useVariant && (
          <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''} ${useVariant ? 'search-bar__field--variant' : ''}`} style={{ cursor: 'pointer' }}>
            <SVGIcon src={Icons.Calendar} width={20} height={20} />
            <div>{isDateRangeHasChanged ? moment(dateRange.startDate).format('ddd, MMM DD') : 'Check in'}</div>
            <div>-</div>
            <div>{isDateRangeHasChanged ? moment(dateRange.endDate).format('ddd, MMM DD') : 'Check out'}</div>
          </div>
        )}

        <DropdownMenu show={showDateDropdown} setShow={setShowDateDropdown} style={{ marginTop: 36, overflow: 'hidden' }}>
          <DateRange
            months={2}
            direction="horizontal"
            ranges={[dateRange]}
            onChange={item => setDateRange(item.selection)}
          />
        </DropdownMenu>
      </div>
      <div className="search-bar__separator"></div>
      <div className={`search-bar__item ${showPassengerDropdown ? 'search-bar__item--active' : ''}`}>
        {useVariant && (
          <div className="search-bar__item-title">Room & Guest</div>
        )}
        <div onClick={() => setShowPassengerDropdown(true)} className={`search-bar__field ${passengerHasChanged ? 'has-value' : ''} ${useVariant ? 'search-bar__field--variant' : ''}`} style={{ cursor: 'pointer' }}>
          <SVGIcon src={Icons.Users} width={20} height={20} />
          <div>{passenger.adult} adult</div>
          <div className="search-bar__field-bullet" />
          <div>{passenger.children} children</div>
          <div className="search-bar__field-bullet" />
          <div>{passenger.room} room</div>
        </div>
        <DropdownMenu show={showPassengerDropdown} setShow={setShowPassengerDropdown} className="search-bar__passenger-dropdown" style={{ marginTop: 36 }}>
          <div className="custom-dropdown-menu__header">
            <div className="custom-dropdown-menu__title">Passenger</div>
          </div>
          <div className="custom-dropdown-menu__options">
            <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
              <div className="search-bar__passenger-option">
                <div className="search-bar__passenger-option-type">Adult</div>
                <div>
                  <button onClick={() => handleUpdatePassenger({ ...passenger, adult: passenger.adult - 1 })} type="button" className="search-bar__passenger-option-button" disabled={passenger.adult <= 1}>
                    <SVGIcon src={Icons.Minus} width={20} height={20} />
                  </button>
                </div>
                <div className="search-bar__passenger-option-value">{passenger.adult}</div>
                <div>
                  <button onClick={() => handleUpdatePassenger({ ...passenger, adult: passenger.adult + 1 })} type="button" className="search-bar__passenger-option-button" disabled={passenger.adult >= 99}>
                    <SVGIcon src={Icons.Plus} width={20} height={20} />
                  </button>
                </div>
              </div>
            </div>
            <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
              <div className="search-bar__passenger-option">
                <div className="search-bar__passenger-option-type">Children</div>
                <div>
                  <button onClick={() => handleUpdatePassenger({ ...passenger, children: passenger.children - 1 })} type="button" className="search-bar__passenger-option-button" disabled={passenger.children <= 0}>
                    <SVGIcon src={Icons.Minus} width={20} height={20} />
                  </button>
                </div>
                <div className="search-bar__passenger-option-value">{passenger.children}</div>
                <div>
                  <button onClick={() => handleUpdatePassenger({ ...passenger, children: passenger.children + 1 })} type="button" className="search-bar__passenger-option-button" disabled={passenger.children >= 99}>
                    <SVGIcon src={Icons.Plus} width={20} height={20} />
                  </button>
                </div>
              </div>
            </div>
            <div className="custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
              <div className="search-bar__passenger-option">
                <div className="search-bar__passenger-option-type">Rooms</div>
                <div>
                  <button onClick={() => handleUpdatePassenger({ ...passenger, room: passenger.room - 1 })} type="button" className="search-bar__passenger-option-button" disabled={passenger.room <= 1}>
                    <SVGIcon src={Icons.Minus} width={20} height={20} />
                  </button>
                </div>
                <div className="search-bar__passenger-option-value">{passenger.room}</div>
                <div>
                  <button onClick={() => handleUpdatePassenger({ ...passenger, room: passenger.room + 1 })} type="button" className="search-bar__passenger-option-button" disabled={passenger.room >= 99}>
                    <SVGIcon src={Icons.Plus} width={20} height={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </DropdownMenu>
      </div>
      <div className="search-bar__item">
        {useVariant ? (
          <button className="btn btn-success rounded-pill search-bar__search-button">Change Search</button>
        ) : (
          <Link href="/search/hotel" className="btn btn-success rounded-pill search-bar__search-button">Search Hotel</Link>
        )}
      </div>
    </div>
  )
}

export const CarSearchBar = () => {  
  const [showPickUpDropdown, setShowPickUpDropdown] = useState<boolean>(false)
  const [showDropOffDropdown, setShowDropOffDropdown] = useState<boolean>(false)
  const [pickUp, setPickUp] = useState<string>('')
  const [dropOff, setDropOff] = useState<string>('')
  const handleClickPickUpOption = (pickUp: string) => {
    setPickUp(pickUp)
    setShowPickUpDropdown(false)
  }
  const handleClickDropOffOption = (dropOff: string) => {
    setDropOff(dropOff)
    setShowDropOffDropdown(false)
  }

  const [showDateDropdown, setShowDateDropdown] = useState<boolean>(false)
  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    // endDate: moment().add(1, 'day').toDate(),
    key: 'selection',
  })
  const isDateRangeHasChanged = dateRange.startDate.getTime() !== dateRange.endDate.getTime()

  const [showPassengerDropdown, setShowPassengerDropdown] = useState<boolean>(false)
  const [passengerHasChanged, setPassengerHasChanged] = useState<boolean>(false)
  const [passenger, setPassenger] = useState<Passenger>({ adult: 1, children: 0, room: 1 })
  const handleUpdatePassenger = (passenger: Passenger) => {
    setPassenger(passenger)
    setPassengerHasChanged(true)
  }


  return (
    <div className={`search-bar search-bar--variant search-bar--single`}>           
      <div >        
        <div className="search-bar__date-split">
          <div className={`search-bar__item ${showDateDropdown ? 'search-bar__item--active' : ''} ${showPickUpDropdown ? 'search-bar__item--active' : ''}`}>
            <div className="search-bar__item-title">Check In</div>
            <div className="search-bar__item-content">
                <div className={`search-bar__field ${pickUp ? 'has-value' : ''} search-bar__field--variant search-bar__field--transfer`}>
                  <SVGIcon src={Icons.Hotel} width={20} height={20} />
                  <input
                    type="text"
                    value={pickUp}
                    onChange={(e) => setPickUp(e.currentTarget.value)}
                    onFocus={() => setShowPickUpDropdown(true)}
                    onClick={() => setShowPickUpDropdown(true)}
                    className="search-bar__input"
                    placeholder="Pick-up" />
                </div>
                <DropdownMenu show={showPickUpDropdown} setShow={setShowPickUpDropdown} className="search-bar__location-dropdown" style={{ marginTop: 36 }}>
                  <div className="custom-dropdown-menu__header">
                    <div className="custom-dropdown-menu__title">Popular Destination</div>
                  </div>
                  <div className="custom-dropdown-menu__options">
                    <div onClick={() => { handleClickPickUpOption('Jeddah') }} className="custom-dropdown-menu__option">
                      <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
                      <div>
                        <div className="custom-dropdown-menu__option-title">Jeddah</div>
                        <div className="custom-dropdown-menu__option-description">Jeddah, Saudi Arabia</div>
                      </div>
                    </div>
                    <div onClick={() => { handleClickPickUpOption('Madinah') }} className="custom-dropdown-menu__option">
                      <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
                      <div>
                        <div className="custom-dropdown-menu__option-title">Madinah</div>
                        <div className="custom-dropdown-menu__option-description">Madinah, Saudi Arabia</div>
                      </div>
                    </div>
                    <div onClick={() => { handleClickPickUpOption('Riyadh') }} className="custom-dropdown-menu__option">
                      <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
                      <div>
                        <div className="custom-dropdown-menu__option-title">Riyadh</div>
                        <div className="custom-dropdown-menu__option-description">Riyadh, Saudi Arabia</div>
                      </div>
                    </div>
                  </div>
                </DropdownMenu>
              
              <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''} search-bar__field--variant`} style={{ cursor: 'pointer' }}>
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                <div>{isDateRangeHasChanged ? moment(dateRange.startDate).format('MMM DD') : 'Check in'}</div>
              </div>
            </div>
          </div>
          <div className="search-bar__date-icon">
            <SVGIcon src={Icons.ArrowRight} width={24} height={24} />            
          </div>
          <div className={`search-bar__item ${showDateDropdown ? 'search-bar__item--active' : ''} ${showDropOffDropdown ? 'search-bar__item--active' : ''}`}>
            <div className="search-bar__item-title">Check Out</div>
            <div className="search-bar__item-content">
              <div className={`search-bar__field ${dropOff ? 'has-value' : ''} search-bar__field--variant search-bar__field--transfer`}>
                <SVGIcon src={Icons.Hotel} width={20} height={20} />
                <input
                  type="text"
                  value={dropOff}
                  onChange={(e) => setDropOff(e.currentTarget.value)}
                  onFocus={() => setShowDropOffDropdown(true)}
                  onClick={() => setShowDropOffDropdown(true)}
                  className="search-bar__input"
                  placeholder="Pick-up" />
              </div>
              <DropdownMenu show={showDropOffDropdown} setShow={setShowDropOffDropdown} className="search-bar__location-dropdown" style={{ marginTop: 36 }}>
                <div className="custom-dropdown-menu__header">
                  <div className="custom-dropdown-menu__title">Popular Destination</div>
                </div>
                <div className="custom-dropdown-menu__options">
                  <div onClick={() => { handleClickDropOffOption('Jeddah') }} className="custom-dropdown-menu__option">
                    <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
                    <div>
                      <div className="custom-dropdown-menu__option-title">Jeddah</div>
                      <div className="custom-dropdown-menu__option-description">Jeddah, Saudi Arabia</div>
                    </div>
                  </div>
                  <div onClick={() => { handleClickDropOffOption('Madinah') }} className="custom-dropdown-menu__option">
                    <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
                    <div>
                      <div className="custom-dropdown-menu__option-title">Madinah</div>
                      <div className="custom-dropdown-menu__option-description">Madinah, Saudi Arabia</div>
                    </div>
                  </div>
                  <div onClick={() => { handleClickDropOffOption('Riyadh') }} className="custom-dropdown-menu__option">
                    <SVGIcon src={Icons.Hotel} width={20} height={20} className="custom-dropdown-menu__option-icon" />
                    <div>
                      <div className="custom-dropdown-menu__option-title">Riyadh</div>
                      <div className="custom-dropdown-menu__option-description">Riyadh, Saudi Arabia</div>
                    </div>
                  </div>
                </div>
              </DropdownMenu>
              <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''} search-bar__field--variant`} style={{ cursor: 'pointer' }}>
                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                <div>{isDateRangeHasChanged ? moment(dateRange.endDate).format('MMM DD') : 'Check in'}</div>
              </div>
            </div>
          </div>
        </div>
                
        <DropdownMenu show={showDateDropdown} setShow={setShowDateDropdown} style={{ marginTop: 36, overflow: 'hidden' }}>
          <DateRange
            months={2}
            direction="horizontal"
            ranges={[dateRange]}
            onChange={item => setDateRange(item.selection)}
          />
        </DropdownMenu>
      </div>           
      <div className="search-bar__item">        
        <button className="btn btn-success rounded-pill search-bar__search-button">Change Search</button>
      </div>
    </div>
  )
}

export const FlightSearchBar = () => {
  const [isOneWay, setIsOneWay] = useState<boolean>(false)

  const [showDateDropdown, setShowDateDropdown] = useState<boolean>(false)
  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  })
  const isDateRangeHasChanged = dateRange.startDate.getTime() !== dateRange.endDate.getTime()

  const [departureOnly, setDepartureOnly] = useState<Date>(null)

  return (
    <div className="search-bar">
      <div className="search-bar__radio-fields">
        <div className="form-check">
          <input checked={!isOneWay} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIsOneWay(!e.currentTarget.checked)} className="form-check-input" type="radio" name="flight-search-type" id="flight-search-round-trip" />
          <label className="form-check-label" htmlFor="flight-search-round-trip">
            Round-trip
          </label>
        </div>
        <div className="form-check">
          <input checked={isOneWay} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIsOneWay(e.currentTarget.checked)} className="form-check-input" type="radio" name="flight-search-type" id="flight-search-one-way" />
          <label className="form-check-label" htmlFor="flight-search-one-way">
            One-way
          </label>
        </div>
      </div>
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          {!isOneWay && (
            <>
              <SVGIcon src={Icons.AirplaneLanding} width={20} height={20} />
              <div>Where from?</div>
              <div style={{ marginInline: 16 }}>
                <SVGIcon src={Icons.ArrowLeftRight} width={20} height={20} />
              </div>
            </>
          )}
          <SVGIcon src={Icons.AirplaneTakeOff} width={20} height={20} />
          <div>Where to?</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      {!isOneWay && (
        <>
          <div className={`search-bar__item ${showDateDropdown ? 'search-bar__item--active' : ''}`}>
            <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''}`} style={{ cursor: 'pointer' }}>
              <SVGIcon src={Icons.Calendar} width={20} height={20} />
              <div>{isDateRangeHasChanged ? moment(dateRange.startDate).format('ddd, MMM DD') : 'Departure'}</div>
            </div>
            <DropdownMenu show={showDateDropdown} setShow={setShowDateDropdown} style={{ marginTop: 36, overflow: 'hidden' }}>
              <DateRange
                months={2}
                direction="horizontal"
                ranges={[dateRange]}
                onChange={item => setDateRange(item.selection)}
              />
            </DropdownMenu>
          </div>
          <div className="search-bar__separator"></div>
          <div className="search-bar__item">
            <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${isDateRangeHasChanged ? 'has-value' : ''}`} style={{ cursor: 'pointer' }}>
              <SVGIcon src={Icons.Calendar} width={20} height={20} />
              <div>{isDateRangeHasChanged ? moment(dateRange.endDate).format('ddd, MMM DD') : 'Return'}</div>
            </div>
          </div>
          <div className="search-bar__separator"></div>
        </>
      )}

      {isOneWay && (
        <>
          <div className={`search-bar__item ${showDateDropdown ? 'search-bar__item--active' : ''}`}>
            <div onClick={() => setShowDateDropdown(true)} className={`search-bar__field ${departureOnly ? 'has-value' : ''}`} style={{ cursor: 'pointer' }}>
              <SVGIcon src={Icons.Calendar} width={20} height={20} />
              <div>{departureOnly ? moment(departureOnly).format('ddd, MMM DD') : 'Departure'}</div>
            </div>
            <DropdownMenu show={showDateDropdown} setShow={setShowDateDropdown} style={{ marginTop: 36, overflow: 'hidden' }}>
              <Calendar
                months={1}
                direction="horizontal"
                date={departureOnly}
                onChange={date => setDepartureOnly(date)}
              />
            </DropdownMenu>
          </div>
          <div className="search-bar__separator"></div>
        </>
      )}
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Users} width={20} height={20} />
          <div>1 adult</div>
          <div className="search-bar__field-bullet" />
          <div>economy</div>
        </div>
      </div>
      <div className="search-bar__item">
        {/* <button className="btn btn-success rounded-pill search-bar__search-button">Search Flight</button> */}
        <Link href="/search/flights" className="btn btn-success rounded-pill search-bar__search-button">Search Flight</Link>
      </div>
    </div>
  )
}

export const BookTransferSearchBar = () => {
  return (
    <div className="search-bar">
      <div className="search-bar__radio-fields">
        <div className="form-check">
          <input defaultChecked={true} className="form-check-input" type="radio" name="book-transfer-type" id="book-transfer-same-location" />
          <label className="form-check-label" htmlFor="book-transfer-same-location">
            Return to same location
          </label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="radio" name="book-transfer-type" id="book-transfer-different-location" />
          <label className="form-check-label" htmlFor="book-transfer-different-location">
            Return to different location
          </label>
        </div>
      </div>
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
          <div>Where your pick-up location?</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Calendar} width={20} height={20} />
          <div>Pick-up Date & Time</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Calendar} width={20} height={20} />
          <div>Drop-off Date & Time</div>
        </div>
      </div>
      <div className="search-bar__item">
      <Link href="/search/book-transfer" className="btn btn-success rounded-pill search-bar__search-button">Search Car</Link>
      </div>
    </div>
  )
}

export const TourPackageSearchBar = () => {
  return (
    <div className="search-bar">
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
          <div>Where are you going?</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Calendar} width={20} height={20} />
          <div>Date</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Users} width={20} height={20} />
          <div>1 People</div>
        </div>
      </div>
      <div className="search-bar__item">
      <Link href="/search/tour-package" className="btn btn-success rounded-pill search-bar__search-button">Search Tour</Link>
      </div>
    </div>
  )
}


export const BlogPageSearchBar = () => {
  return (
    <div className="search-bar">
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Search} width={20} height={20} />
          <div>Search your articles</div>
        </div>
      </div>      
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Filter} width={20} height={20} />
          <div>Filter</div>
        </div>
      </div>
      <div className="search-bar__item">
        <button className="btn btn-success rounded-pill search-bar__search-button">Search Article</button>
      </div>
    </div>
  )
}