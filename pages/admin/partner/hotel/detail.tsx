import Layout from "@/components/layout"
import Header from "@/components/admin/layout/header"
import DashboadNavbar from "@/components/layout/dashboardNavbar"
import Navbar from "@/components/layout/navbar"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"

export default function PartnerHotel() {  
  // const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerHotelDetailHeader />
      <div className="admin-partner__detail">      
        <div className="container">
          <PartnerHotelDetailContent />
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
          <Link href="/admin/partner/hotel" className="admin-partner__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Hotel Details</h4>
          </Link>
          <div className="admin-partner__detail-header-buttons">
            <button type="button" className="btn btn-sm btn-danger" >Reject</button>
            <button type="button" className="btn btn-sm btn-success" >Approve</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const PartnerHotelDetailContent = () => {
  return(
    <div className="admin-partner__detail-content">
      <div className="admin-partner__detail-content__header">
        <div className="admin-partner__detail-content__header-text">
          <h4>Sheraton Makkah Hotel</h4>
          <p className="admin-partner__detail-content__header-text--subtitle">#1291029122</p>
        </div>
        <div className="admin-partner__detail-content__header-chips">Waiting Review</div>
      </div>
    </div>
  )
}