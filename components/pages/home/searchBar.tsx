import React, { useState } from 'react'
import { Icons } from '@/types/enums'
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"

export const HotelSearchBar = () => {
  const [showlocationDropdown, setShowLocationDropdown] = useState<boolean>(false)
  const [location, setLocation] = useState<string>('')

  return (
    <div className="search-bar">
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Hotel} width={20} height={20} />
          <input type="text" value={location} placeholder="Where are you going?" />
          <div>Where are you going?</div>
        </div>
      </div>
      <DropdownMenu show={showlocationDropdown} setShow={setShowLocationDropdown}>
        <div>test</div>
        <div>test</div>
      </DropdownMenu>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Calendar} width={20} height={20} />
          <div>Check in</div>
          <div>-</div>
          <div>Check out</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Users} width={20} height={20} />
          <div>1 adult</div>
          <div className="search-bar__field-bullet" />
          <div>0 children</div>
          <div className="search-bar__field-bullet" />
          <div>0 room</div>
        </div>
      </div>
      <div className="search-bar__item">
        <button className="btn btn-success rounded-pill search-bar__search-button">Search Hotel</button>
      </div>
    </div>
  )
}

export const FlightSearchBar = () => {
  return (
    <div className="search-bar">
      <div className="search-bar__radio-fields">
        <div className="form-check">
          <input defaultChecked={true} className="form-check-input" type="radio" name="flight-search-type" id="flight-search-round-trip" />
          <label className="form-check-label" htmlFor="flight-search-round-trip">
            Round-trip
          </label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="radio" name="flight-search-type" id="flight-search-one-way" />
          <label className="form-check-label" htmlFor="flight-search-one-way">
            One-way
          </label>
        </div>
      </div>
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          <SVGIcon src={Icons.AirplaneLanding} width={20} height={20} />
          <div>Where from?</div>
          <div style={{ marginInline: 16 }}>
            <SVGIcon src={Icons.ArrowLeftRight} width={20} height={20} />
          </div>
          <SVGIcon src={Icons.AirplaneTakeOff} width={20} height={20} />
          <div>Where to?</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Calendar} width={20} height={20} />
          <div>Oct, 1 2022</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Calendar} width={20} height={20} />
          <div>Oct, 3 2022</div>
        </div>
      </div>
      <div className="search-bar__separator"></div>
      <div className="search-bar__item">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Users} width={20} height={20} />
          <div>1 adult</div>
          <div className="search-bar__field-bullet" />
          <div>economy</div>
        </div>
      </div>
      <div className="search-bar__item">
        <button className="btn btn-success rounded-pill search-bar__search-button">Search Flight</button>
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
        <button className="btn btn-success rounded-pill search-bar__search-button">Search Car</button>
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
        <button className="btn btn-success rounded-pill search-bar__search-button">Search Tour</button>
      </div>
    </div>
  )
}