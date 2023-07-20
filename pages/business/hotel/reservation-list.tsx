import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"

export default function BookingHotel() {
  const tabs = {
    'Reservation': [
      { Guest: 'Cody Fisher', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '130', booked: '3/4/16', checkIn: '2/11/22', checkOut: '2/12/22', price: '$ 120.00', status: '1' },
      { Guest: 'Kristin Watson', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '453', booked: '1/31/14', checkIn: '8/2/22', checkOut: '8/3/22', price: '$ 120.00', status: '1' },
      { Guest: 'Theresa Webb', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '583', booked: '4/4/18', checkIn: '9/4/22', checkOut: '9/5/22', price: '$ 120.00', status: '1' },
      { Guest: 'Devon Lane', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '357', booked: '8/2/19', checkIn: '3/4/22', checkOut: '3/6/22', price: '$ 120.00', status: '1' },
      { Guest: 'Esther Howard', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '647', booked: '5/19/12', checkIn: '8/15/22', checkOut: '8/17/22', price: '$ 120.00', status: '1' },
      { Guest: 'Darlene Robertson', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '740', booked: '7/18/17', checkIn: '4/21/12', checkOut: '4/22/22', price: '$ 120.00', status: '1' },
      { Guest: 'Bessie Cooper', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '826', booked: '4/21/12', checkIn: '8/21/22', checkOut: '8/22/22', price: '$ 120.00', status: '1' },
      { Guest: 'Dianne Russell', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', bookingNumber: '738', booked: '1/15/12', checkIn: '4/5/22', checkOut: '4/6/22', price: '$ 120.00', status: '1' },
    ],
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-business__top-header">
            <div className="admin-business__top-header-wrapper">
              <h4 className="admin-business__top-header-title">Reservation</h4>
            </div>
            <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success">
              Export
              <SVGIcon src={Icons.Download} width={18} height={18} />
            </button>
          </div>
          <div className="admin-booking">
            <div className="admin-booking__header admin-booking__header--reservation">
              <div className="admin-business__dropdown-reservation">
                <p className="admin-business__content-desc">Type</p>
                <div className="custom-dropdown">
                  <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                    <div style={{ whiteSpace: "nowrap" }}>All Reservation</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-booking__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-booking__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        Today
                      </Link>
                      <Link href="#" className="admin-booking__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        This Week
                      </Link>                      
                      <Link href="#" className="admin-booking__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        This Month
                      </Link>                      
                    </div>
                  </DropdownMenu>
                </div>
              </div>
              <div className='company-detail__content-label--reservation'>
                <label htmlFor="propertyName" className="admin-business__content-desc">Date-from</label>
                <select className="form-select goform-select goform-select--reservation" aria-label="star rating select">
                  <option value={0}>Day of arrival</option>
                  <option value={1}></option>
                  <option value={2}></option>
                  <option value={3}></option>
                </select>
              </div>
              <div className='company-detail__content-label--reservation'>
                <label htmlFor="propertyName" className="admin-business__content-desc">Date-to</label>
                <select className="form-select goform-select" aria-label="star rating select">
                  <option value={0}>Day of arrival</option>
                  <option value={1}></option>
                  <option value={2}></option>
                  <option value={3}></option>
                </select>
              </div>
              <div className='company-detail__content-label--reservation-input'>
                <label htmlFor="search" className="admin-business__content-desc">Search</label>
                <input type="text" placeholder='Guest name or something' className="goform-search form-control goform-input" id="search" aria-describedby="searchHelp"/>
              </div>
              <Link href={"#"} className='company-detail__button-reservation'>
                <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--save'>Show</button>
              </Link>
            </div>
            <div className="admin-booking__content">
              <div className="table-responsive">
                <table className="admin-booking__table admin-booking__table--reservation">
                  <thead>
                    <tr className="admin-booking__table-list">
                      <th>Guest Name</th>
                      <th>Booked on</th>
                      <th>Check-in</th>
                      <th>Check-out</th>
                      <th className="admin-booking__table-list--center">Status</th>                      
                      <th>Price </th>
                      <th className="admin-booking__table-list--center">Booking number</th>
                    </tr>
                  </thead>
                  <tbody>
                  {tabs[selectedTab].map((hotel, index) => (
                    <tr key={index} className="admin-booking__table-list">
                      <td>
                        <div className="admin-reservation__guest-profile">
                          <BlurPlaceholderImage className="admin-reservation__blur-image" src={Images.Placeholder} alt="Review Image" width={20} height={20} />
                          {hotel.Guest}
                        </div>
                      </td>
                      <td>
                        <div className="admin-booking__table-list--icon">
                          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
                          {hotel.booked}
                        </div>
                      </td>
                      <td>
                        <div className="admin-booking__table-list--icon">
                          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
                          {hotel.checkIn}
                        </div>
                      </td>
                      <td>
                        <div className="admin-booking__table-list--icon">
                          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
                          {hotel.checkOut}
                        </div>
                      </td>
                      <td>
                      {(hotel.status === '0') && (
                        <div className="admin-booking__table-status admin-booking__table-status--waiting">Waiting</div>
                      )}  
                      {(hotel.status === '1') && (
                        <div className="admin-booking__table-status admin-booking__table-status--paid">Confirmed</div>
                      )}
                      {(hotel.status === '2') && (
                        <div className="admin-booking__table-status admin-booking__table-status--canceled">Canceled</div>
                      )}
                      </td>
                      <td>
                        <div className="">                
                          <b>{hotel.price}</b>
                        </div>
                      </td>
                      <td>
                        <div className="admin-booking__table-list--booking">                
                          {hotel.bookingNumber}
                        </div>
                      </td>
                    </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}