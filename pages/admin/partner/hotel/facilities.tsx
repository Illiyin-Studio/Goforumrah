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
      {/* <div className="admin-partner__basic-headline">
          <h4 className="admin-partner__basic-headline">Basic Info</h4>
          <p className="admin-partner__basic-headline">Edit property's name, contact details, and address.</p>
      </div> */}
      <PartnerHotelEditName />
      <PartnerHotelEditContact />      
      <PartnerHotelEditButtons />
    </form>
  )
}

const PartnerHotelEditName = () => {
  return (
    <div className="admin-partner__basic-card">      
      <div className="admin-partner__basic-card__field">        
        <div className="admin-partner__basic-card__block">
          <label htmlFor="facilities-property-parking">Available Parking</label>
          <select name="facilities-property-parking" id="facilities-property-parking">
            <option value="yes">yes</option>
            <option value="no">no</option>
          </select>
        </div>
        <div className="admin-partner__basic-card__block">
          <label htmlFor="facilities-property-breakfast">Available Breakfast</label>
          <select name="facilities-property-breakfast" id="facilities-property-breakfast">
            <option value="yes">yes</option>
            <option value="no">no</option>
          </select>
        </div>        
      </div>
      <div className="admin-partner__facilites-language">
        <div className="admin-partner__basic-card__block">
          <label htmlFor="facilities-property-language">Languages</label>
          <select name="facilities-property-language" id="facilities-property-language">
            <option value="english">English</option>
            <option value="arabic">Arabic</option>
          </select>
        </div>
        <Link href="/admin/partner/hotel/edit" className="btn btn-outline-success">
          <SVGIcon src={Icons.Plus} width={20} height={20} />
          Add another language
        </Link>
      </div>
    </div>
  )
}

const PartnerHotelEditContact = () => {
  return (
    <div className="admin-partner__basic-card">
      <p className="admin-partner__basic-card__title">Detail Facilities</p>\
      <div className="admin-partner__facilites-grid">        
        <HotelFacilityItem name="Free wifi" inputId="facilities-free-wifi" inputValue="facilities-free-wifi" />
        <HotelFacilityItem name="Non smoking room" inputId="facilities-no-smoking" inputValue="facilities-no-smoking" />
        <HotelFacilityItem name="Restaurant" inputId="facilities-restaurant" inputValue="facilities-restaurant" />
        <HotelFacilityItem name="Airport suffle" inputId="facilities-airport-suffle" inputValue="facilities-airport-suffle" />
        <HotelFacilityItem name="Room service" inputId="facilities-room-service" inputValue="facilities-room-service" />
        <HotelFacilityItem name="Family room" inputId="facilities-family-room" inputValue="facilities-family-room" />
        <HotelFacilityItem name="Bar" inputId="facilities-bar" inputValue="facilities-bar" />
        <HotelFacilityItem name="Spa" inputId="facilities-spa" inputValue="facilities-spa" />
        <HotelFacilityItem name="24 - Front desk" inputId="facilities-24-front-desk" inputValue="facilities-24-front-desk" />
        <HotelFacilityItem name="Hot tub/Jacuzzi" inputId="facilities-jacuzzi" inputValue="facilities-jacuzzi" />
        <HotelFacilityItem name="Sauna" inputId="facilities-sauna" inputValue="facilities-sauna" />
        <HotelFacilityItem name="Air conditioning" inputId="facilities-ac" inputValue="facilities-ac" />
        <HotelFacilityItem name="Fitness center" inputId="facilities-fitness" inputValue="facilities-fitness" />
        <HotelFacilityItem name="Waterpark" inputId="facilities-waterpark" inputValue="facilities-waterpark" />
        <HotelFacilityItem name="Garden" inputId="facilities-garden" inputValue="facilities-garden" />
        <HotelFacilityItem name="Terrace" inputId="facilities-terracce" inputValue="facilities-terracce" />
        <HotelFacilityItem name="Rooftop" inputId="facilities-rooftop" inputValue="facilities-rooftop" />
      </div>      
    </div>
  )
}

interface HotelFacilityItemProps {
  name: string
  inputId: string  
  inputValue: string
}

const HotelFacilityItem = (props: HotelFacilityItemProps) => {
  const {name, inputId, inputValue} = props
  return(
    <label htmlFor={inputId} className="admin-partner__facilites-item">
      <SVGIcon src={Icons.Filter} width={20} height={20} />
      <p>{name}</p>
      <input type="checkbox" name="hotel-facilities" id={inputId} value={inputValue} className="form-check-input"/>
    </label>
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