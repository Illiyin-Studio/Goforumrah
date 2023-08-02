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
      <div className="admin-partner__basic-card">      
        <p className="admin-partner__basic-card__title">Standard Room</p>
        <div className="admin-partner__amenities">
          <div className="admin-partner__amenities-header">
            <p className="admin-partner__amenities-header-title">
              Double or Twin Room            
            </p>
            <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Edit</button>
          </div>
          <div className="admin-partner__amenities-list">
              <HotelAmenitiesItem name="Extra Bed" available={true} />          
              <HotelAmenitiesItem name="Electric kattle" available={true} />          
              <HotelAmenitiesItem name="Terrace" available={false} />          
              <HotelAmenitiesItem name="Air conditioning" available={false} />          
              <HotelAmenitiesItem name="Balcony" available={true} />          
              <HotelAmenitiesItem name="Flat-screen TV" available={true} />          
              <HotelAmenitiesItem name="Spa tub" available={true} />          
              <HotelAmenitiesItem name="View " available={false} />          
          </div>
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