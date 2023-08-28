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
            <h4 className="">Car Facilities</h4>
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
      <FacilitiesEditModal />
    </form>
  )
}


const PartnerHotelEditName = () => {
  return (
    <>
      <div className="admin-partner__basic-card">              
        <div className="admin-partner__amenities">
          <div className="admin-partner__amenities-header">
            <p className="admin-partner__amenities-header-title">
              Mercedez-Benz E-Class Estate
            </p>
            <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Edit</button>
          </div>
          <div className="admin-partner__amenities-list">
              <CarFacilitiesItem name="4 Seat" available={true} />          
              <CarFacilitiesItem name="Air Conditioning" available={true} />          
              <CarFacilitiesItem name="Air Conditioning" available={true} />          
              <CarFacilitiesItem name="4 Doors" available={false} />          
              <CarFacilitiesItem name="Baggage" available={false} />          
              <CarFacilitiesItem name="Baggage" available={false} />          
              <CarFacilitiesItem name="Manual" available={true} />          
              <CarFacilitiesItem name="Baby Seat" available={true} />          
              <CarFacilitiesItem name="Baby Seat" available={true} />                        
          </div>
        </div>                                    
        <div className="admin-partner__amenities">
          <div className="admin-partner__amenities-header">
            <p className="admin-partner__amenities-header-title">
              Mercedez-Benz E-Class Estate
            </p>
            <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Edit</button>
          </div>
          <div className="admin-partner__amenities-list">
              <CarFacilitiesItem name="4 Seat" available={true} />          
              <CarFacilitiesItem name="Air Conditioning" available={true} />          
              <CarFacilitiesItem name="Air Conditioning" available={true} />          
              <CarFacilitiesItem name="4 Doors" available={false} />          
              <CarFacilitiesItem name="Baggage" available={false} />          
              <CarFacilitiesItem name="Baggage" available={false} />          
              <CarFacilitiesItem name="Manual" available={true} />          
              <CarFacilitiesItem name="Baby Seat" available={true} />          
              <CarFacilitiesItem name="Baby Seat" available={true} />                        
          </div>
        </div>                                    
        <div className="admin-partner__amenities">
          <div className="admin-partner__amenities-header">
            <p className="admin-partner__amenities-header-title">
              Mercedez-Benz E-Class Estate
            </p>
            <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Edit</button>
          </div>
          <div className="admin-partner__amenities-list">
              <CarFacilitiesItem name="4 Seat" available={true} />          
              <CarFacilitiesItem name="Air Conditioning" available={true} />          
              <CarFacilitiesItem name="Air Conditioning" available={true} />          
              <CarFacilitiesItem name="4 Doors" available={false} />          
              <CarFacilitiesItem name="Baggage" available={false} />          
              <CarFacilitiesItem name="Baggage" available={false} />          
              <CarFacilitiesItem name="Manual" available={true} />          
              <CarFacilitiesItem name="Baby Seat" available={true} />          
              <CarFacilitiesItem name="Baby Seat" available={true} />                        
          </div>
        </div>                                    
      </div>                 
    </>
  )
}

const FacilitiesEditModal = () => {
  return(
    <div className="modal fade" id="facilitesEditModal" tabIndex={-1} aria-labelledby="facilityLabel" aria-hidden="true">      
      <div className="modal-dialog ">
        <div className="modal-content admin-partner__amenities-modal">
          <div className="admin-partner__amenities-modal__body">
            <h5 className="admin-partner__amenities-modal__header">Edit</h5>
            <div  className="admin-partner__amenities-modal__content">
              <CarFacilitiesItemEdit name="Seat" inputId="facilities-car-seat" inputValue="facilities-car-seat" />        
              <CarFacilitiesItemEdit name="Doors" inputId="facilities-car-doors" inputValue="facilities-car-doors" />        
              <CarFacilitiesItemEdit name="Transmission" inputId="facilities-car-transmision" inputValue="facilities-car-transmision" />        
              <CarFacilitiesItemEdit name="Air Condition" inputId="facilities-car-airconditioner" inputValue="facilities-car-airconditioner" />        
              <CarFacilitiesItemEdit name="Bagage" inputId="facilities-car-bagage" inputValue="facilities-car-bagage" />        
              <CarFacilitiesItemEdit name="Baby Seat " inputId="facilities-car-baby-seat" inputValue="facilities-car-baby-seat" />        
              <CarFacilitiesItemEdit name="Bagage" inputId="facilities-car-bagage" inputValue="facilities-car-bagage" />        
              <CarFacilitiesItemEdit name="Baby Seat " inputId="facilities-car-baby-seat" inputValue="facilities-car-baby-seat" />        
              <CarFacilitiesItemEdit name="Bagage" inputId="facilities-car-bagage" inputValue="facilities-car-bagage" />        
              <CarFacilitiesItemEdit name="Baby Seat " inputId="facilities-car-baby-seat" inputValue="facilities-car-baby-seat" />        
            </div>          

          </div>
          <div className="admin-partner__amenities-modal__footer">
            <button type="button" data-bs-dismiss="modal" aria-label="Close" className="btn btn-lg btn-outline-success">Cancel</button>
            <button type="button" data-bs-dismiss="modal" aria-label="Close" className="btn btn-lg btn-success">Save</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const PartnerHotelEditButtons = () => {
  return(
    <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
        <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
        <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
    </div>
  )
}

interface CarFacilitiesItemProps {
  name: string
  available: boolean
}

const CarFacilitiesItem = (props: CarFacilitiesItemProps) => {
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

interface CarFacilitiesItemEditProps {
  name: string
  inputId: string  
  inputValue: string
}

const CarFacilitiesItemEdit = (props: CarFacilitiesItemEditProps) => {
  const {name, inputId, inputValue} = props
  return(
    <label htmlFor={inputId} className="admin-partner__amenities-modal__content-item">      
      <p>{name}</p>
      <input type="checkbox" name="hotel-facilities" id={inputId} value={inputValue} className="form-check-input"/>
    </label>
  )
}