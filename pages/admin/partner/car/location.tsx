import React, {useState} from "react"
import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import SVGIcon from "@/components/elements/icons"
import DropdownMenu from "@/components/elements/dropdownMenu"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function PartnerCarDetail()  {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerCarDetailHeader />
      <div className="admin-partner__detail">      
        <div className="container">
          <PartnerCarEditLocation />
        </div>
      </div>      
    </Layout>
  )
}

const PartnerCarDetailHeader = () => {
  return (
    <div className="admin-partner__detail-header">
      <div className="container">
        <div className="admin-partner__detail-header-row">
          <Link href="/admin/partner/hotel/edit" className="admin-partner__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Hotel Details</h4>
          </Link>          
          <div className="admin-partner__detail-header-buttons">            
            <button type="button" className="btn btn-sm btn-success">Save</button>
          </div>          
        </div>
      </div>
    </div>
  )
}

const PartnerCarEditLocation = () => {
  return (
    <form action="#" className="admin-partner__car-edit">      
      <PartnerCarEditLocationTable />      
      <PartnerCarEditButtons />      
    </form>
  )
}


const PartnerCarEditLocationTable = () => {
  const locations = [
    { id: '01', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '02', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '03', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '04', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '05', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '06', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '07', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },
    { id: '08', name: 'Jeddah', location:'Corniche Street, Al Shatie District', city:'Jeddah', pascode: '23415', linkURL: '#' },    
  ]
  return (
    <>
      <div className="admin-partner__location">
        <table className="admin-partner__table">
            <thead>
              <tr className="admin-partner__table-list">
                <th>Number</th>
                <th>Name</th>
                <th>Address</th>
                <th>City</th>
                <th className="admin-partner__table-list--center">Pascode</th>                                    
                <th></th>
              </tr>
            </thead>
            <tbody>
            {locations.map((location, index) => (
              <CarLocationList {...location} key={index} />
            ))}
            </tbody>
          </table>
      </div>
    </>
  )
}

const PartnerCarEditButtons = () => {
  return(
    <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
        <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
        <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
    </div>
  )
}

interface CarLocationListProps {
  id: string,
  name: string,
  location: string,
  city: string,   
  pascode: string,
  linkURL: string,
}
const CarLocationList = (props: CarLocationListProps) => {
  const { id, name, location, city, pascode, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="admin-partner__table-list">
      <td>{id}</td>
      <td className="admin-partner__table-list--truncate">{name}</td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />                
          {location}
        </div>
      </td>
      <td className="admin-partner__table-list--center">{city}</td>               
      <td className="admin-partner__table-list--center">{pascode}</td>               
      <td>                        
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-partner__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>          
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={`/car/details`} className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-partner__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-partner__dropdown-menu-option-delete">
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