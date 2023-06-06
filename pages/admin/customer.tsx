import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"

export default function Customer() {
  const users = [
    { id: '01', name: 'Brooklyn Simmons', phone:'+966 11123 4567', email: 'Devonlane@gmail.com', location: 'Makkah, Saudi Arab', join: '12 / 06 / 22', linkURL: '#' },    
  ]

  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false)
  
  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-customer">
            <CustomerSummary />
            <div className="admin-customer__wrapper">
              <div className="admin-customer__header">
                <div className="admin-customer__header-split">             
                  <div className="admin-customer__header-search">
                    <input type="text" className="form-control" placeholder="Search name, ID, or phone number" />
                    <SVGIcon src={Icons.Search} width={20} height={20} />
                  </div>  
                  <div className="admin-customer__header-separator"></div>
                  <div className="custom-dropdown">
                    <div onClick={() => setShowFilterDropdown(true)} className="custom-dropdown-toggle">
                      <SVGIcon src={Icons.Filter} width={20} height={20} />
                      <div style={{ whiteSpace: "nowrap" }}>This Month</div>
                      <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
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
                <button type="button" className="btn btn-sm btn-success">
                  Add Hotel
                  <SVGIcon src={Icons.Plus} width={20} height={20} className="" />                
                </button>
              </div> 
              <div className="admin-customer__content">
                <table className="admin-customer__table">
                  <thead>
                    <tr className="admin-customer__table-list">
                      <th>No.</th>
                      <th>Name</th>
                      <th>Phone Number</th>
                      <th>Email</th>
                      <th>Country</th>
                      <th>Joining date</th>                      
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
  join: string,  
  linkURL: string,
}
const CustomerList = (props: CustomerListProps) => {
  const { id, name, phone, email, location, join, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="admin-customer__table-list">
      <td>{id}</td>
      <td>{name}</td>
      <td>
        <div className="admin-customer__table-list--icon">
          <SVGIcon src={Icons.Phone} width={20} height={20} className="" />                
          {phone}
        </div>
      </td>
      <td>
        <div className="admin-customer__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
          {email}
        </div>
      </td>
      <td>
        <div className="admin-customer__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />                
          {location}
        </div>
      </td>
      <td>
        <div className="admin-customer__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
          {join}
        </div>
      </td>      
      <td>                        
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-customer__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -80, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/partner/hotel/details?status=review" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                View Details
              </Link>
              <Link href="/admin/partner/hotel/details?status=approve" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                Edit
              </Link>                      
              <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                Delete
              </Link>                      
            </div>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}