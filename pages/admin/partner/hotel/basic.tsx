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
      <PartnerHotelEditLocation />
      <PartnerHotelEditButtons />
    </form>
  )
}

const PartnerHotelEditName = () => {
  return (
    <div className="admin-partner__basic-card">
      <p className="admin-partner__basic-card__title">Property Name</p>
      <div className="admin-partner__basic-card__field">
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-property-name">Property Name</label>
          <input className="admin-partner__basic-card__input" type="text" name="property-name" id="basic-property-name" value="Sheraton Hotel" />
          <p className="admin-partner__basic-card__footer">Guests will see this name when they search for a place to stay.</p>
        </div>
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-property-name">Start Rating</label>
          <select name="property-rating" id="basic-property-rating">
            <option value="1">1 Stars</option>
            <option value="2">2 Stars</option>
            <option value="3">3 Stars</option>
          </select>
        </div>
      </div>
    </div>
  )
}

const PartnerHotelEditContact = () => {
  return (
    <div className="admin-partner__basic-card">
      <p className="admin-partner__basic-card__title">Contact Details</p>
      <div className="admin-partner__basic-card__field">
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-contact-name">Contact Name</label>
          <input className="admin-partner__basic-card__input" type="text" name="contact-name" id="basic-contact-name" value="Sheraton Hotel" />
          <p className="admin-partner__basic-card__footer">Contact number (so we can assist with your registration when needed)</p>
        </div>
        <div className="admin-partner__basic-card__multiple">
          <p className="admin-partner__basic-card__multiple-label">Do you own multiple hotels, or are you part of a property management company or group?</p>
          <div className="admin-partner__basic-card__multiple-row">
            <div className="admin-partner__basic-card__multiple-radio form-check">
              <input type="radio" id="own-multiple-yes"name="own-multiple" value="yes" className="form-check-input" />
              <label htmlFor="own-multiple-yes">Yes</label>              
            </div>
            <div className="admin-partner__basic-card__multiple-radio form-check">
              <input type="radio" id="own-multiple-no"name="own-multiple" value="no" className="form-check-input" defaultChecked />
              <label htmlFor="own-multiple-no">No</label>
            </div>
          </div>
        </div>
      </div>
      <div className="admin-partner__basic-card__field">
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-contact-phone">Phone Number</label>
          <div className="admin-partner__basic-card__contact-combobox">
            <select name="contact-title" id="contact-title" placeholder="Select your country" defaultValue="us">
              <option value="id">+62</option>
              <option value="us">+1</option>
              <option value="arab">+966</option>
            </select>
            <div className="admin-partner__basic-card__contact-combobox-separator"></div>
            <input type="number" name="contact-phone" id="basic-contact-phone" placeholder="(888) 888-8888" className="admin-partner__basic-card__input" />
          </div>
        </div>
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-contact-phone-2">Alternative Phone Number <span>(optional)</span></label>
          <div className="admin-partner__basic-card__contact-combobox">
            <select name="contact-title" id="contact-title" placeholder="Select your country" defaultValue="us">
              <option value="id">+62</option>
              <option value="us">+1</option>
              <option value="arab">+966</option>
            </select>
            <div className="admin-partner__basic-card__contact-combobox-separator"></div>
            <input type="number" name="contact-phone-2" id="basic-contact-phone-2" placeholder="(888) 888-8888" className="admin-partner__basic-card__input" />
          </div>
        </div>        
      </div>
    </div>
  )
}

const PartnerHotelEditLocation = () => {
  return (
    <div className="admin-partner__basic-card">
      <p className="admin-partner__basic-card__title">Property Location</p>
      <div className="admin-partner__basic-card__field">
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-property-adress">Street Address</label>
          <input className="admin-partner__basic-card__input" type="text" name="property-adress" id="basic-property-adress" placeholder="Enter street address" />
        </div>
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-property-address-2">Street Address 2</label>
          <input className="admin-partner__basic-card__input" type="text" name="property-address-2" id="basic-property-address-2" placeholder="Enter street address 2" />
        </div>        
      </div>
      <div className="admin-partner__basic-card__block">
        <label htmlFor="basic-property-country">Country/Region</label>
        <select name="property-country" id="basic-property-country">
          <option value="">---</option>
          <option value="ind">IND</option>
          <option value="sgp">SGP</option>
          <option value="usa">USA</option>
        </select>
      </div>
      <div className="admin-partner__basic-card__field">
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-property-city">City</label>
          <input className="admin-partner__basic-card__input" type="text" name="property-city" id="basic-property-city" placeholder="E.g district 12" />
        </div>        
        <div className="admin-partner__basic-card__block">
          <label htmlFor="basic-property-name">Zipcode</label>
          <input className="admin-partner__basic-card__input" type="number" name="property-name" id="basic-property-name" placeholder="XXXXXXXX" />
        </div>        
      </div>
    </div>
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