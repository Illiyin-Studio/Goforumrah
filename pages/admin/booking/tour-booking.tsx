import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { type } from "os"


export default function PartnerHotel() {
  const tabs = {
    'All': [
      { id: '01', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '02', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '13 / 06 / 22', status: '3', linkURL: '#' },
      { id: '03', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '3', linkURL: '#' },
      { id: '04', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '3', linkURL: '#' },
      { id: '05', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '15 / 06 / 22', status: '3', linkURL: '#' },
      { id: '06', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '16 / 06 / 22', status: '3', linkURL: '#' },
      { id: '07', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '17 / 06 / 22', status: '3', linkURL: '#' },
      { id: '08', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '19 / 06 / 22', status: '3', linkURL: '#' },
    ],
    'Ongoing': [
      { id: '01', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '02', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '13 / 06 / 22', status: '3', linkURL: '#' },
      { id: '03', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '3', linkURL: '#' },
      { id: '04', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '2', linkURL: '#' },
      { id: '05', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '15 / 06 / 22', status: '3', linkURL: '#' },
      { id: '06', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '16 / 06 / 22', status: '3', linkURL: '#' },
      { id: '07', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '17 / 06 / 22', status: '0', linkURL: '#' },
      { id: '08', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '19 / 06 / 22', status: '3', linkURL: '#' },
    ],
    'Complete': [
      { id: '01', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '12 / 06 / 22', status: '0', linkURL: '#' },
      { id: '02', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '13 / 06 / 22', status: '3', linkURL: '#' },
      { id: '03', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '1', linkURL: '#' },
      { id: '04', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '2', linkURL: '#' },
      { id: '05', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '15 / 06 / 22', status: '3', linkURL: '#' },
      { id: '06', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '16 / 06 / 22', status: '2', linkURL: '#' },
      { id: '07', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '17 / 06 / 22', status: '3', linkURL: '#' },
      { id: '08', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '19 / 06 / 22', status: '0', linkURL: '#' },
    ],
    'Canceled': [
      { id: '01', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '02', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '13 / 06 / 22', status: '3', linkURL: '#' },
      { id: '03', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '3', linkURL: '#' },
      { id: '04', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '14 / 06 / 22', status: '3', linkURL: '#' },
      { id: '05', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '15 / 06 / 22', status: '3', linkURL: '#' },
      { id: '06', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '16 / 06 / 22', status: '3', linkURL: '#' },
      { id: '07', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '17 / 06 / 22', status: '3', linkURL: '#' },
      { id: '08', name: 'John Doe', tourPackage:'Saudia Arabia Explor...', location: 'Riyadh, Saudi Arabia', quantity:"1", type:"Plan A", date: '19 / 06 / 22', status: '3', linkURL: '#' },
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
                  <div className="admin-customer__header-search">
                    <input type="text" className="form-control car-dashboard__input-search" placeholder="Search" />
                    <SVGIcon src={Icons.Search} width={20} height={20}/>
                  </div>
                </div>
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
              <div className="admin-partner__content">
                <div className="table-responsive w-100">
                  <table className="admin-partner__table w-100">
                    <thead>
                      <tr className="admin-partner__table-list">
                        <th>No.</th>
                        <th>Name</th>
                        <th>Tour Package</th>
                        <th>Country</th>
                        <th>Quantity</th>
                        <th>Package type</th>
                        <th>Date </th>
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
        </div>
      </AdminLayout>
    </Layout>
  )
}

const PartnerSummary = () => {
  return(
    <div className="admin-booking__summary">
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
          <SVGIcon src={Icons.Book} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">200</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--danger">
            <p className="admin-partner__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} color="#CA3232" className="admin-partner__summary-header-icon" />
          </div>
        </div>
      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Booking Cancelled</p>
          <SVGIcon src={Icons.BookingCancelled} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">200</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--danger">
            <p className="admin-partner__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} color="#CA3232" className="admin-partner__summary-header-icon" />
          </div>
        </div>
      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Booking Complete</p>
          <SVGIcon src={Icons.BookingCompleted} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">200</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--danger">
            <p className="admin-partner__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} color="#CA3232" className="admin-partner__summary-header-icon" />
          </div>
        </div>
      </div>

      <div className="admin-partner__summary">
        <Link href="/admin/booking/package-form" className="btn btn-sm btn-outline-success">
            Add New Package
        </Link>
      </div>
    </div>
  )
}

interface PartnerListProps {
  id: string,
  name: string,
  tourPackage: string,
  location: string,
  quantity: string,
  type: string,
  date: string,  
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, name, tourPackage, location, quantity, type, date, status, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="admin-partner__table-list">
      <td>{id}</td>
      <td>{name}</td>
      <td>{tourPackage}</td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />                
          {location}
        </div>
      </td>
      <td><div className="admin-booking__table-list--center">{quantity}</div></td>
      <td><div className="admin-booking__table-list--center">{type}</div></td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
          {date}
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
        {(status === '3') && (
          <div className="admin-partner__table-status admin-partner__table-status--ongoing">Ongoing</div>
        )}
      </td>
      <td>                        
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-partner__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -80, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                View Details
              </Link>
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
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