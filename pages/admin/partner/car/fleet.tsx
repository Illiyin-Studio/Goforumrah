import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { dv } from "@fullcalendar/core/internal-common"


export default function PartnerCarDetail()  {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerCarDetailHeader />
      <div className="admin-partner__detail">      
        <div className="container">    
          <PartnerCarEditBasic />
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
          <Link href="/admin/partner/car/edit" className="admin-partner__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Car Details</h4>
          </Link>          
          <div className="admin-partner__detail-header-buttons">            
            <button type="button" className="btn btn-sm btn-success">Save</button>
          </div>          
        </div>
      </div>
    </div>
  )
}

const PartnerCarEditBasic = () => {
  return (
    <form action="#" className="admin-partner__fleet">      
      <PartnerCarFleetHead />
      <PartnerCarFleetBody />      
      <PartnerCarEditButtons />
    </form>
  )
}

const PartnerCarFleetHead = () => {
  return(
    <div className="admin-partner__fleet-card">
      <div className="admin-partner__fleet-header">
        <p className="admin-partner__fleet-header-title">Add car</p>
        <button type="button" className="admin-partner__fleet-header-button btn btn-outline-success">
          <SVGIcon src={Icons.Plus} className="" width={18} height={18}/>
          Add New
        </button>
      </div>
    </div>
  )
}

const PartnerCarFleetBody = () => {
  return(
    <div className="admin-partner__fleet-card admin-partner__fleet-body">
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-fuel-type">Fuel type :</label>
        <select name="fuel-type" id="fleet-fuel-type">
          <option value="hydrogen">Hydrogen</option>
          <option value="petrol">Petrol</option>
          <option value="diesel">Diesel</option>
        </select>
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-brand">Car Brand</label>
        <select name="car-brand" id="fleet-car-brand">
          <option value="bmw">BMW</option>
          <option value="mercedez">Mercedez</option>
          <option value="toyota">Toyota</option>
        </select>
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-model">Moidel</label>
        <select name="car-model" id="fleet-car-model">
          <option value="series1">Series 1</option>
          <option value="series2">Series 2</option>
          <option value="series3">Series 3</option>
        </select>
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-edition">Edition</label>
        <select name="car-edition" id="fleet-car-edition">
          <option value="first">1 1 6i 5dr</option>
          <option value="second">2022</option>
          <option value="third">All New</option>
        </select>
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-transmition">Transmition</label>
        <select name="car-transmition" id="fleet-car-transmition">
          <option value="auto">Automatic</option>
          <option value="manual">Manual</option>          
        </select>
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-aircon">Aircon</label>
        <select name="car-aircon" id="fleet-car-aircon">
          <option value="enable">Yes</option>
          <option value="disable">No</option>          
        </select>
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-photos">Photos</label>
        <input type="number" name="car-photos" id="fleet-car-photos" placeholder="e.g 12" />
      </div>
      <div className="admin-partner__fleet-body-block">
        <label htmlFor="fleet-car-quantity">Quantity</label>
        <input type="number" name="car-quantity" id="fleet-car-quantity" placeholder="e.g 12" />
      </div>
    </div>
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