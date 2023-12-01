import React, {useState} from "react"
import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import DropdownMenu from "@/components/elements/dropdownMenu"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { useRouter } from "next/router"
import LoadingOverlay from "@/components/loadingOverlay"

export default function PartnerCarEdit()  {    
  const router = useRouter()
  const {id : id_car_business } = router.query;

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
    <Layout>      
      <AdminLayout pageTitle="Location" enableBack={true}>
        <div className="admin-partner__detail">      
          <div className="container">
            <form action="#" className="admin-partner__car-edit">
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
              <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                  <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
                  <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
              </div>   
            </form>
          </div>
        </div>
      </AdminLayout>
    </Layout>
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