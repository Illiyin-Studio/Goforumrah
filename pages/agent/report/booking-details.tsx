import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function PartnerHotel() {
  const tabs = {
    'All': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '4', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '4', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0', linkURL: '#' },
    ],
    'Upcoming': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '0', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0', linkURL: '#' },
    ],
    'Active': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '1', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '1', linkURL: '#' },
    ],
    'Completed': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '2', linkURL: '#' },
    ],
    'Unpaid': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '2', linkURL: '#' },
    ],
    'Cancelled': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '2', linkURL: '#' },
    ],
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  const [showSortDropdown, setShowSortDropdown] = useState<boolean>(false)

  const menus = {
    'hotel': '',
    'flight': '',
    'car': '',
    'tour': '',
  }
  const [selectedMenu, setSelectedMenu] = useState<string>(Object.keys(menus)[0])

  return (
    <Layout>
      <Navbar showCurrency={true} showNotification={true} loggedIn={true} />
      <div className="agent-report__header">
        <div className="container">
          <div className="agent-report__header-wrapper">
            <h3 className="agent-report__header-title">Report</h3>
            <div className="agent-report__header-split">
              <div className="agent-report__menu">                
                  <button                    
                    className={`btn ${ 'hotel' === selectedMenu ? 'active' : ''}`}
                    onClick={() => setSelectedMenu('hotel')}>
                      Hotel
                      <SVGIcon src={Icons.Hotel} width={20} height={20} className="" />                
                  </button>
                  <button                    
                    className={`btn ${ 'flight' === selectedMenu ? 'active' : ''}`}
                    onClick={() => setSelectedMenu('flight')}>
                      Flight
                      <SVGIcon src={Icons.Flight} width={20} height={20} className="" />                
                  </button>
                  <button                    
                    className={`btn ${ 'car' === selectedMenu ? 'active' : ''}`}
                    onClick={() => setSelectedMenu('car')}>
                      Book Transfer
                      <SVGIcon src={Icons.Car} width={20} height={20} className="" />                
                  </button>
                  <button                    
                    className={`btn ${ 'tour' === selectedMenu ? 'active' : ''}`}
                    onClick={() => setSelectedMenu('tour')}>
                      Tour Package
                      <SVGIcon src={Icons.SunHorizon} width={20} height={20} className="" />                
                  </button>
                
              </div>
              <button type="button" className="btn btn-sm btn-success">
                Export
                <SVGIcon src={Icons.Upload} width={18} height={18} className="" />                
              </button>
            </div>
            <div className="agent-report__menu tabs">
              {Object.keys(tabs).map((tab, index) => (
                <button
                  key={index}
                  className={`btn ${ tab === selectedTab ? 'active' : ''}`}
                  onClick={() => setSelectedTab(tab)}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="agent-dashboard">
        <div className="container">
          <div className="agent-dashboard__wrapper">

            <div className="admin-partner__wrapper">
              <div className="admin-partner__header">
                <div className="admin-partner__header-split">
                  <div className="admin-header__search">
                    <input type="text" className="form-control" placeholder="Search" />
                    <SVGIcon src={Icons.Search} width={20} height={20} />
                  </div>
                  <div className="admin-partner__header-separator"></div>
                  <div className="custom-dropdown">
                    <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                      <SVGIcon src={Icons.Filter} width={20} height={20} />
                      <div style={{ whiteSpace: "nowrap" }}>Filter</div>
                      <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                    </div>
                    <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
                      <div className="custom-dropdown-menu__options">
                        <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                          Today
                        </Link>
                        <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                          This Week
                        </Link>                      
                        <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                          This Month
                        </Link>                      
                      </div>
                    </DropdownMenu>
                  </div>
                </div>  
                <div className="custom-dropdown">
                  <div onClick={() => setShowSortDropdown(true)} className="custom-dropdown-toggle">
                    <SVGIcon src={Icons.Filter} width={20} height={20} />
                    <div style={{ whiteSpace: "nowrap" }}>Sort</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  <DropdownMenu show={showSortDropdown} setShow={setShowSortDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        Status
                      </Link>
                      <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        Price
                      </Link>                      
                      <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        Date
                      </Link>                      
                    </div>
                  </DropdownMenu>
                </div>            
              </div>            
              <div className="admin-partner__content">
                <table className="agent-report__table">
                  <thead>
                    <tr className="agent-report__table-list">
                      <th>No.</th>
                      <th>Room type</th>
                      <th>Hotel name</th>
                      <th>Location</th>
                      <th>Date </th>
                      <th className="agent-report__table-list--center">Total Room</th>
                      <th className="agent-report__table-list--center">Status</th>                      
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                  {tabs[selectedTab].map((hotel, index) => (
                    <PartnerList {...hotel} key={index} />
                  ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

const AgentHeader = () => {
  return (
    <div className="agent-report__header">
      <h3>Report</h3>
      <div className="agent-report__menu">

      </div>
    </div>
  )
}

interface PartnerListProps {
  id: string,
  type: string,
  hotelName: string,
  location: string,
  date: string,  
  total: string,
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, type, hotelName, location, date, total, status, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="agent-report__table-list">
      <td>{id}</td>
      <td>{type}</td>
      <td>{hotelName}</td>
      <td>
        <div className="agent-report__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />                
          {location}
        </div>
      </td>
      <td>
        <div className="agent-report__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
          {date}
        </div>
      </td>
      <td>
        <div className="agent-report__table-list--icon agent-report__table-list--room">
          <SVGIcon src={Icons.Door} width={20} height={20} className="" />                
          {total}
        </div>
      </td>
      <td>
        {(status === '0') && (
          <div className="agent-report__table-status agent-report__table-status--upcoming">Upcoming</div>
        )}  
        {(status === '1') && (
          <div className="agent-report__table-status agent-report__table-status--active">Active</div>
        )}
        {(status === '2') && (
          <div className="agent-report__table-status agent-report__table-status--completed">Completed</div>
        )}
        {(status === '3') && (
          <div className="agent-report__table-status agent-report__table-status--unpaid">Unpaid</div>
        )}
        {(status === '4') && (
          <div className="agent-report__table-status agent-report__table-status--cancelled">Cancelled</div>
        )}
      </td>
      <td>                        
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-partner__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -80, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/partner/hotel/details?status=review" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                View Details
              </Link>
              <Link href="/admin/partner/hotel/details?status=approve" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                Edit
              </Link>                      
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                Delete
              </Link>                      
            </div>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}