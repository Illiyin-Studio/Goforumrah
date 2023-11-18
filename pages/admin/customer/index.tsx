import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import Link from "next/link"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"

export default function Customer() {
  const users = [
    { id: '01', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
    { id: '02', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
    { id: '03', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
    { id: '04', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
    { id: '05', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
    { id: '06', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
    { id: '07', name: 'John Doe', phone:'+966 11123 4567', email: 'johndoe@gmail.com', location: 'Saudi Arabia', lastActive: '2min ago', status: '1' },    
  ]

  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false)
  
  return (
    <Layout>
      <AdminLayout pageTitle="Customer">
        <div className="container">
          <div className="admin-customer">
            <CustomerSummary />
            <div className="admin-customer__wrapper">
              <div className="admin-customer__header">             
                <div className="admin-partner__header-search admin-customer__header-search">
                  <input type="text" className="form-control admin-customer__search-input" placeholder="Search" />
                  <SVGIcon src={Icons.Search} width={20} height={20} />
                </div>  
                <div className="custom-dropdown">
                  <div onClick={() => setShowFilterDropdown(true)} className="custom-dropdown-toggle">
                    <SVGIcon src={Icons.Filter} width={20} height={20} color="#1B1B1B"/>
                    <div style={{ whiteSpace: "nowrap" }}>This Month</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" color="#1B1B1B"/>
                  </div>
                  <DropdownMenu show={showFilterDropdown} setShow={setShowFilterDropdown} className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        Today
                      </Link>
                      <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        This Week
                      </Link>                      
                      <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                        This Month
                      </Link>                      
                    </div>
                  </DropdownMenu>
                </div>
              </div> 
              <div className="admin-customer__content">
                <div className="">
                  <table className="admin-customer__table">
                    <thead>
                      <tr className="admin-customer__table-list">
                        <th>No.</th>
                        <th>Customer Name</th>
                        <th>Email</th>
                        <th>Location</th>
                        <th>Number phone</th>
                        <th className="admin-customer__table-header-center">Status</th>
                        <th >Last Active</th>                      
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                    {users.map((hotel, index) => (
                      <CustomerList {...hotel} key={index} />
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

const CustomerSummary = () => {
  return(
    <div className="admin-customer__summary">
      <div className="admin-customer__summary-box">
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-header-text">Total Partner</p>
          <SVGIcon src={Icons.Hotel} width={20} height={20} className="admin-customer__summary-header-icon" />
        </div>
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-content-value">100 Partner</p>
          <div className="admin-customer__summary-content-recap admin-customer__summary-content-recap--success">
            <p className="admin-customer__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-customer__summary-header-icon" />
          </div>
        </div>

      </div>
      <div className="admin-customer__summary-box">
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-header-text">Revenue</p>
          <SVGIcon src={Icons.Money} width={20} height={20} className="admin-customer__summary-header-icon" />
        </div>
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-content-value">$ 100</p>
          <div className="admin-customer__summary-content-recap admin-customer__summary-content-recap--success">
            <p className="admin-customer__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-customer__summary-header-icon" />
          </div>
        </div>

      </div>
      <div className="admin-customer__summary-box">
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-header-text">Total Booking</p>
          <SVGIcon src={Icons.ChartBar} width={20} height={20} className="admin-customer__summary-header-icon" />
        </div>
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-content-value">200 Transaction</p>
          <div className="admin-customer__summary-content-recap admin-customer__summary-content-recap--success">
            <p className="admin-customer__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-customer__summary-header-icon" />
          </div>
        </div>

      </div>
    </div>
  )
}

interface CustomerListProps {
  id: string,
  name: string,
  phone: string,
  email: string,  
  location: string,
  lastActive: string,  
  status: string,
}
const CustomerList = (props: CustomerListProps) => {
  const { id, name, phone, email, location, lastActive, status } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="admin-customer__table-list">
      <td>{id}</td>
      <td>
        <div className="admin-customer__table-name">
          {name}
        </div>
      </td>
      <td>{email}</td>
      <td>
        <div className="admin-customer__table-list--icon">
          <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />                
          {location}
        </div>
      </td>
      <td>{phone}</td>
      <td>
        {(status === '0') && (
          <div className="admin-partner__table-status admin-partner__table-status--waiting">Need Review</div>
        )}  
        {(status === '1') && (
          <div className="admin-partner__table-status admin-partner__table-status--paid">Active</div>
        )}
        {(status === '2') && (
          <div className="admin-partner__table-status admin-partner__table-status--ongoing">Not Active</div>
        )}
        {(status === '3') && (
          <div className="admin-partner__table-status admin-partner__table-status--canceled">Declined</div>
        )}
      </td>
      <td>
        <div className="admin-customer__table-list--icon">
          <SVGIcon src={Icons.CircleTime} width={20} height={20} className="" />                
          {lastActive}
        </div>
      </td>      
      <td>                        
      <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-hotel__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-hotel__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href='/admin/customer/details' className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <div className="admin-customer__dropdown-separator"></div>
              <Link href="#" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Disabled} width={20} height={20} className="" color="#1B1B1B"/>
                  <p>Suspend</p>
                </div>
              </Link>
              <Link href="#" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-hotel__dropdown-menu-option-delete">
                  <SVGIcon src={Icons.Trash} width={20} height={20} className="" />
                  <p>Delete</p>
                </div>
              </Link>
            </div>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}