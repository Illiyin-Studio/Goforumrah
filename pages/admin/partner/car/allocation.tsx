import React from "react"
import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import carImagery1 from '@/assets/images/car_details_image_2.png'


export default function PartnerCarAllocation()  {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerCarAllocationHeader />
      <div className="admin-partner__detail">      
        <div className="container">
          <PartnerCarEditBasic />
        </div>
      </div>      
    </Layout>
  )
}

const PartnerCarAllocationHeader = () => {
  return (
    <div className="admin-partner__detail-header">
      <div className="container">
        <div className="admin-partner__detail-header-row">
          <Link href="/admin/partner/car/edit" className="admin-partner__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Allocation</h4>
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
    <form action="#" className="admin-partner__car-edit">
      {/* <div className="admin-partner__basic-headline">
          <h4 className="admin-partner__basic-headline">Basic Info</h4>
          <p className="admin-partner__basic-headline">Edit property's name, contact details, and address.</p>
      </div> */}
      <PartnerCarAllocationOption />
      <PartnerCarAllocationList />
      <PartnerCarEditButtons />
    </form>
  )
}

const PartnerCarAllocationOption = () => {
  return (
    <div className="admin-partner__allocation admin-partner__allocation-option">
      <div className="admin-partner__allocation-option__left">
        <div className="admin-partner__allocation-option__left-select">
          <label htmlFor="allocationLocation">Select location:</label>
          <select name="allocationLocation" id="allocationLocation">
            <option value="all">All Location</option>
            <option value="region1">Region 1</option>
            <option value="region2">Region 2</option>
          </select>
        </div>        
        <div className="admin-partner__allocation-option__left-checkbox form-check">
          <input type="checkbox" name="hideInactiveVehicle" id="hideInactiveVehicle" className="form-check-input" defaultChecked />
          <label htmlFor="hideInactiveVehicle">Hide inactive vehicles</label>
        </div>
      </div>
      <div className="admin-partner__allocation-option__calendar">
        <div className="admin-partner__allocation-option__calendar-navigation">
          <button className="admin-partner__allocation-option__calendar-button">
            <SVGIcon src={Icons.ArrowLeft} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            October
          </button>
          <p className="admin-partner__allocation-option__calendar-title">November 2023</p>
          <button className="admin-partner__allocation-option__calendar-button">
            December
            <SVGIcon src={Icons.ArrowRight} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
          </button>
        </div>
        <div className="admin-partner__allocation-option__scroll">
          <CarAllocationItem month={8} />
        </div>
      </div>
    </div>
  )
}

const PartnerCarAllocationList = () => {
  return (
    <div className="admin-partner__allocation admin-partner__allocation-list">
      <div className="admin-partner__allocation-list__car">
        <div className="admin-partner__allocation-list__car-info">
          <BlurPlaceholderImage src={carImagery1} className="admin-partner__allocation-list__car-image" alt="Trending City" width={56} height={56} />
          <div className="admin-partner__allocation-list__car-detail">
            <p className="admin-partner__allocation-list__car-merk">Mercedez-Benz E-Class Estate</p>
            <Link href="#">Edit</Link>
          </div>
        </div>
        <div className="admin-partner__allocation-list__car-scroll">
          <div className="admin-partner__allocation-list__car-operating">
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
          </div>
        </div>
      </div>
      <div className="admin-partner__allocation-list__car">
        <div className="admin-partner__allocation-list__car-info">
          <BlurPlaceholderImage src={carImagery1} className="admin-partner__allocation-list__car-image" alt="Trending City" width={56} height={56} />
          <div className="admin-partner__allocation-list__car-detail">
            <p className="admin-partner__allocation-list__car-merk">Mercedez-Benz E-Class Estate</p>
            <Link href="#">Edit</Link>
          </div>
        </div>
        <div className="admin-partner__allocation-list__car-scroll">
          <div className="admin-partner__allocation-list__car-operating">
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
          </div>
        </div>
      </div>
      <div className="admin-partner__allocation-list__car">
        <div className="admin-partner__allocation-list__car-info">
          <BlurPlaceholderImage src={carImagery1} className="admin-partner__allocation-list__car-image" alt="Trending City" width={56} height={56} />
          <div className="admin-partner__allocation-list__car-detail">
            <p className="admin-partner__allocation-list__car-merk">Mercedez-Benz E-Class Estate</p>
            <Link href="#">Edit</Link>
          </div>
        </div>
        <div className="admin-partner__allocation-list__car-scroll">
          <div className="admin-partner__allocation-list__car-operating">
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
            <p className="admin-partner__allocation-list__car-amount">5</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const CarAllocationItem = ({month}) => {
  function generateDaysAndDates(month) {
    const daysInMonth = new Date(new Date().getFullYear(), month + 1, 0).getDate();

    return Array.from({ length: daysInMonth }, (_, day) => {
      const date = new Date(new Date().getFullYear(), month, day + 1);
      return { day: day + 1, date };
    });
  }
  const daysAndDates = generateDaysAndDates(month);
  return(
    <div className="admin-partner__allocation-option__list">
      {daysAndDates.map((item, index) => (      
        <button type="button" className="admin-partner__allocation-option__list-item" key={index}>
          <p className="admin-partner__allocation-option__list-item--label">{item.day}</p>
          <p className="admin-partner__allocation-option__list-item--date">{item.date.getDate()}</p>
      </button>
      ))}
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