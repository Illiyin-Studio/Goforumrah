import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"

export default function BookingHotel() {
  const tabs = {
    'All': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '0' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '1' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '0' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '1' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0' },
    ],
    'Pending': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '0' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '0' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '0' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '0' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '0' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '0' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '0' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0' },
    ],
    'Complete': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '1' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '1' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '1' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '1' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '1' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '1' },
    ],
    'Canceled': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '2' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '2' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-booking">
            <div className="admin-booking__header">
              <div className="admin-booking__header-split">
                <div className="admin-booking__header-tab-menu">
                  {Object.keys(tabs).map((tab, index) => (
                    <button
                      key={index}
                      className={`btn ${ tab === selectedTab ? 'active' : ''}`}
                      onClick={() => setSelectedTab(tab)}>
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="admin-booking__header-separator"></div>
<<<<<<< HEAD
                <div className="custom-droh5pdown">
=======
                <div className="custom-dropdown">
>>>>>>> 833cdfa2d968e8f7017e22014f1cb251d101386a
                  <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                    <SVGIcon src={Icons.Filter} width={20} height={20} />
                    <div style={{ whiteSpace: "nowrap" }}>This Month</div>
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
              <button type="button" className="btn btn-sm btn-success">
                Add booking
                <SVGIcon src={Icons.Plus} width={20} height={20} className="" />                
              </button>
            </div>            
            <div className="admin-booking__content">
              <table className="admin-booking__table">
                <thead>
                  <tr className="admin-booking__table-list">
                    <th>No.</th>
                    <th>Room type</th>
                    <th>Hotel name</th>
                    <th>Location</th>
                    <th>Date </th>
                    <th className="admin-booking__table-list--center">Total Room</th>
                    <th className="admin-booking__table-list--center">Status</th>                      
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                {tabs[selectedTab].map((hotel, index) => (
                  <tr key={index} className="admin-booking__table-list">
                    <td>{hotel.id}</td>
                    <td>{hotel.type}</td>
                    <td>{hotel.hotelName}</td>
                    <td>
                      <div className="admin-booking__table-list--icon">
                        <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />                
                        {hotel.location}
                      </div>
                    </td>
                    <td>
                      <div className="admin-booking__table-list--icon">
                        <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
                        {hotel.date}
                      </div>
                    </td>
                    <td>
                      <div className="admin-booking__table-list--icon admin-booking__table-list--room">
                        <SVGIcon src={Icons.Door} width={20} height={20} className="" />                
                        {hotel.total}
                      </div>
                    </td>
                    <td>
                    {(hotel.status === '0') && (
                      <div className="admin-booking__table-status admin-booking__table-status--waiting">Waiting</div>
                    )}  
                    {(hotel.status === '1') && (
                      <div className="admin-booking__table-status admin-booking__table-status--paid">Done</div>
                    )}
                    {(hotel.status === '2') && (
                      <div className="admin-booking__table-status admin-booking__table-status--canceled">Canceled</div>
                    )}
                    </td>
                    <td>
                      <Link href="#" className="">
                        <SVGIcon src={Icons.More} width={20} height={20} className="" />                
                      </Link>
                    </td>
                  </tr>
                ))}
                </tbody>
              </table>
            </div>            
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}