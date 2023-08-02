import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function PartnerHotelDetail()  {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerHotelDetailHeader />
      <div className="admin-partner__detail">      
        <div className="container">    
          <PartnerHotelEditBasic />
        </div>
      </div>      
    </Layout>
  )
}

const PartnerHotelDetailHeader = () => {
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

const PartnerHotelEditBasic = () => {
  return (
    <form action="#" className="admin-partner__basic">      
      <PartnerHotelEditName />      
      <PartnerHotelEditButtons />      
    </form>
  )
}


const PartnerHotelEditName = () => {
  return (
    <>
      <div className="admin-partner__policies">
        <div className="admin-partner__basic-card">      
          <p className="admin-partner__basic-card__title">Check - in/out Time</p>
          <div className="admin-partner__policies-wrap">
            <div className="admin-partner__policies-schedule">
              <SVGIcon src={Icons.CircleTime} className="" width={20} height={20}/>
              <p>Check-in Time : </p>
              <p className="admin-partner__policies-schedule--time">2PM</p>
            </div>
            <div className="admin-partner__policies-schedule">
              <SVGIcon src={Icons.CircleTime} className="" width={20} height={20}/>
              <p>Check-in Time : </p>
              <p className="admin-partner__policies-schedule--time">2PM</p>
            </div>
            <div className="admin-partner__policies-warning">
              <SVGIcon src={Icons.Warning} className="" width={20} height={20}/>
              <p>Guests are required to show a photo identification and credit card upon check-in</p>              
            </div>
          </div>
          <Link href="#" className="btn btn-lg btn-outline-success">Edit</Link>
        </div>                         
        <div className="admin-partner__basic-card">      
          <p className="admin-partner__basic-card__title">Policy</p>
          <div className="admin-partner__policies-wrap">
            <ul>
              <li className="admin-partner__policies-policy">
                Cancellation and prepayment policies vary according to accommodation type. Please check what conditions may apply to each option when making your selection.
              </li>
            </ul>
          </div>
          <Link href="#" className="btn btn-lg btn-outline-success admin-partner__policies-button">Edit</Link>
        </div>                         
        <div className="admin-partner__basic-card">      
          <p className="admin-partner__basic-card__title">Cancellation/ Prepayment</p>
          <div className="admin-partner__policies-wrap">
            <ul>
              <li className="admin-partner__policies-policy">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </li>
            </ul>
          </div>
          <Link href="#" className="btn btn-lg btn-outline-success admin-partner__policies-button">Edit</Link>
        </div>                         
      </div>
    </>
  )
}

const PartnerHotelEditButtons = () => {
  return(
    <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
        <Link href="/admin/partner/hotel/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
        <Link href="/admin/partner/hotel/edit" className="btn btn-lg btn-success">Save</Link>
    </div>
  )
}

interface HotelAmenitiesItemProps {
  name: string
  available: boolean
}

const HotelAmenitiesItem = (props: HotelAmenitiesItemProps) => {
  const {name, available} = props
  return(
    <label htmlFor={""} className="admin-partner__amenities-item">
      {props.available &&
        <SVGIcon src={Icons.Check} width={20} height={20} className="admin-partner__amenities-item--available" />      
      }
      {!props.available &&
        <SVGIcon src={Icons.Cancel} width={20} height={20} className="admin-partner__amenities-item--unavailable" />      
      }
      <p>{name}</p>      
    </label>
  )
}