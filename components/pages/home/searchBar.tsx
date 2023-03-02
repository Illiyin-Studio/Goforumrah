import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import React from 'react'

export const HotelSearchBar = () => {
  return (
    <div className="search-bar">
      <div className="search-bar__item search-bar__item--grow">
        <div className="search-bar__field">
          <SVGIcon src={Icons.Hotel} width={20} height={20} />
          <div>Where are you going?</div>
        </div>
      </div>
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

export const CarRentalSearchBar = () => {
  return (
    <div className="search-bar">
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
          <SVGIcon src={Icons.SunHorizon} width={20} height={20} />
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
        <button className="btn btn-success rounded-pill search-bar__search-button">Search Car</button>
      </div>
    </div>
  )
}