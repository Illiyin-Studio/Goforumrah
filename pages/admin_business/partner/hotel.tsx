import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function PartnerHotel() {
  const tabs = {
    'All': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '1', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0', linkURL: '#' },
    ],
    'Pending': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '0', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0', linkURL: '#' },
    ],
    'Complete': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '1', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '1', linkURL: '#' },
    ],
    'Canceled': [
      { id: '01', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '06', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', type: 'Double or Twin Room', hotelName:'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '2', linkURL: '#' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-partner">
            <PartnerSummary />
            <div className="admin-partner__wrapper">
              <div className="admin-partner__header">
                <div className="admin-partner__header-split">
                  <div className="admin-partner__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${ tab === selectedTab ? 'active' : ''}`}
                        onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-partner__header-separator"></div>
                  <div className="custom-dropdown">
                    <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                      <SVGIcon src={Icons.Filter} width={20} height={20} />
                      <div style={{ whiteSpace: "nowrap" }}>This Month</div>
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
                <button type="button" className="btn btn-sm btn-success">
                  Add Hotel
                  <SVGIcon src={Icons.Plus} width={20} height={20} className="" />                
                </button>
              </div>            
              <div className="admin-partner__content">
                <table className="admin-partner__table">
                  <thead>
                    <tr className="admin-partner__table-list">
                      <th>No.</th>
                      <th>Room type</th>
                      <th>Hotel name</th>
                      <th>Location</th>
                      <th>Date </th>
                      <th className="admin-partner__table-list--center">Total Room</th>
                      <th className="admin-partner__table-list--center">Status</th>                      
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
      </AdminLayout>
    </Layout>
  )
}

const PartnerSummary = () => {
  return(
    <div className="admin-partner__summary">
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Total Partner</p>
          <SVGIcon src={Icons.Hotel} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">100 Partner</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-partner__summary-header-icon" />
          </div>
        </div>

      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Revenue</p>
          <SVGIcon src={Icons.Money} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">$ 100</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-partner__summary-header-icon" />
          </div>
        </div>

      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Total Booking</p>
          <SVGIcon src={Icons.ChartBar} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">200 Transaction</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-partner__summary-header-icon" />
          </div>
        </div>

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
    <tr className="admin-partner__table-list">
      <td>{id}</td>
      <td>{type}</td>
      <td>{hotelName}</td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />                
          {location}
        </div>
      </td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
          {date}
        </div>
      </td>
      <td>
        <div className="admin-partner__table-list--icon admin-partner__table-list--room">
          <SVGIcon src={Icons.Door} width={20} height={20} className="" />                
          {total}
        </div>
      </td>
      <td>
        {(status === '0') && (
          <div className="admin-partner__table-status admin-partner__table-status--waiting">Waiting</div>
        )}  
        {(status === '1') && (
          <div className="admin-partner__table-status admin-partner__table-status--paid">Done</div>
        )}
        {(status === '2') && (
          <div className="admin-partner__table-status admin-partner__table-status--canceled">Canceled</div>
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