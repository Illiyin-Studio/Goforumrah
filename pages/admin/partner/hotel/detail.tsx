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
      <Navbar showCurrency={true} lightMode={true} />

      <div className="container">      

      </div>      
    </Layout>
  )
}

const PartnerHotelDetailHeader = () => {
  return (
    <div className="container">
      <div className="">

      </div>
    </div>
  )
}