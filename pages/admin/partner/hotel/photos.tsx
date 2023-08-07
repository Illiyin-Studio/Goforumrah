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
        <h5>Standard Room</h5>
        <div className="admin-partner__photos">
          <div className="admin-partner__photos-header">
            <p className="admin-partner__photos-header-title">
              Double or Twin Room            
            </p>
            <div className="admin-partner__photos-header-buttons">
              <button type="button" className="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Remove Photos</button>
              <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Add Photos</button>
            </div>
          </div>
          <div className="admin-partner__photos-list">
            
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
  photos: string
  remove: boolean
}

const HotelAmenitiesItem = (props: HotelAmenitiesItemProps) => {
  const {photos, remove} = props
  return(
    <p>{photos}</p>
  )
}