import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { Images } from "@/types/enums"
import hotelImagery1 from '@/assets/images/hotel_details_imagery_1.png'
import hotelImagery2 from '@/assets/images/hotel_details_imagery_2.png'
import hotelImagery3 from '@/assets/images/hotel_details_imagery_3.png'
import hotelImagery4 from '@/assets/images/hotel_details_imagery_4.png'
import hotelImagery5 from '@/assets/images/hotel_details_imagery_5.png'
import reviewerProfile1 from '@/assets/images/reviewer_profile_1.png'
import reviewerProfile2 from '@/assets/images/reviewer_profile_2.png'
import reviewerProfile3 from '@/assets/images/reviewer_profile_3.png'
import BannerInfo from '@/components/pages/home/bannerInfo'


export default function PartnerCarDetail()  {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerCarDetailHeader />
      <div className="admin-partner__detail">      
        <div className="container">    
          <PartnerCarEdit />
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
          <Link href="/admin/partner/car" className="admin-partner__detail-header-back">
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

const PartnerCarEdit = () => {
  return (
    <div className="admin-partner__edit">      
      <div className="admin-partner__edit-detail__content">
        <div className="admin-partner__edit-detail__item">
          <div className="admin-partner__edit-detail__item-icon">
            <SVGIcon src={Icons.Info} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
          </div>
          <div className="admin-partner__edit-detail__item-content">
            <h5 className="admin-partner__edit-detail__item-content__title">Fleet</h5>
            <p className="admin-partner__edit-detail__item-content__desc">General details about your property like facilities available, internet, parking</p>
          </div>
          <Link href={'/admin/partner/car/fleet'} className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</Link>
        </div>
        <div className="admin-partner__edit-detail__item">
          <div className="admin-partner__edit-detail__item-icon">
            <SVGIcon src={Icons.SquaresFor} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
          </div>
          <div className="admin-partner__edit-detail__item-content">
            <h5 className="admin-partner__edit-detail__item-content__title">Allocation</h5>
            <p className="admin-partner__edit-detail__item-content__desc">Edit property's name, contact details, and address.</p>
          </div>
          <Link href="/admin/partner/car/allocation" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</Link>
        </div>
        <div className="admin-partner__edit-detail__item">
          <div className="admin-partner__edit-detail__item-icon">
            <SVGIcon src={Icons.WifiHigh} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
          </div>
          <div className="admin-partner__edit-detail__item-content">
            <h5 className="admin-partner__edit-detail__item-content__title">Location</h5>
            <p className="admin-partner__edit-detail__item-content__desc">Choose you room type to fill the details</p>
          </div>
          <Link href="/admin/partner/car/location" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</Link>
        </div>
        <div className="admin-partner__edit-detail__item">
          <div className="admin-partner__edit-detail__item-icon">
            <SVGIcon src={Icons.Bed} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
          </div>
          <div className="admin-partner__edit-detail__item-content">
            <h5 className="admin-partner__edit-detail__item-content__title">Facilities</h5>
            <p className="admin-partner__edit-detail__item-content__desc">General details about your property like facilities available, internet, parking</p>
          </div>
          <Link href="/admin/partner/car/amenities" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</Link>
        </div>
        <div className="admin-partner__edit-detail__item">
          <div className="admin-partner__edit-detail__item-icon">
            <SVGIcon src={Icons.Image} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
          </div>
          <div className="admin-partner__edit-detail__item-content">
            <h5 className="admin-partner__edit-detail__item-content__title">Photos</h5>
            <p className="admin-partner__edit-detail__item-content__desc">Great photos invite guests to get the full experience of your property</p>
          </div>
          <Link href="/admin/partner/car/photos" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</Link>
        </div>         
      </div>      
    </div>
  )
}