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


export default function PartnerHotelDetail()  {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerHotelDetailHeader />
      <div className="admin-partner__detail">      
        <div className="container">    
          <PartnerHotelEdit />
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
            <button type="button" className="btn btn-sm btn-success">Save</button>
          </div>          
        </div>
      </div>
    </div>
  )
}

const PartnerHotelEdit = () => {
  return (
    <div className="admin-partner__edit">
      <div className="admin-partner__edit-headline">
        <div className="admin-partner__edit-headline-text">
          <h4 className="admin-partner__edit-headline-name">Sheraton Makkah Hotel</h4>
          <h4 className="admin-partner__edit-headline-id">ID : #1291029122</h4>
        </div>
        <div className="admin-partner__edit-headline-buttons">
          <button type="button" className="btn  btn-warning">Hold</button>
          <button type="button" className="btn  btn-danger">Delete</button>
        </div>
      </div>
      <div className="admin-partner__edit-type">
        <div className="admin-partner__edit-type__header">
          <p className="admin-partner__edit-type__header-title">Property type</p>
          <button type="button" className="btn btn-sm btn-outline-success">Edit</button>
        </div>
        <div className="admin-partner__edit-type__wrapper">
          <div className="admin-partner__edit-type__card">
            <div className="admin-partner__edit-type__card-icon">
              <SVGIcon src={Icons.Hotel} className="" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-type__card-content">
              <p className="admin-partner__edit-type__card-title">Hotel</p>
              <p className="admin-partner__edit-type__card-desc">Accommodations for travelers often with restaurants, meeting rooms and other guest services</p>
            </div>
          </div>
          <SVGIcon src={Icons.DoubleChevronRight} className="" width={24} height={24}/>
          <div className="admin-partner__edit-type__card">
            <div className="admin-partner__edit-type__card-icon">
              <SVGIcon src={Icons.Hotel} className="" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-type__card-content">
              <p className="admin-partner__edit-type__card-title">One hotel</p>
              <p className="admin-partner__edit-type__card-desc">One hotel with one or multiple rooms that guests can book</p>
            </div>
          </div>
        </div>
      </div>
      <div className="admin-partner__edit-detail">
        <p className="admin-partner__edit-detail__title">Property type</p>
        <div className="admin-partner__edit-detail__content">
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.Info} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Basic Info</h5>
              <p className="admin-partner__edit-detail__item-content__desc">Edit property's name, contact details, and address.</p>
            </div>
            <Link href="/admin/partner/hotel/basic" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</Link>
          </div>
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.SquaresFor} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Layout</h5>
              <p className="admin-partner__edit-detail__item-content__desc">Entering all the necessary info, you can fill in the details of your other rooms.</p>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</button>
          </div>
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.WifiHigh} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Facilities</h5>
              <p className="admin-partner__edit-detail__item-content__desc">General details about your property like facilities available, internet, parking</p>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</button>
          </div>
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.Bed} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Amenities</h5>
              <p className="admin-partner__edit-detail__item-content__desc">Details about specific features and services available.</p>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</button>
          </div>
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.Image} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Photos</h5>
              <p className="admin-partner__edit-detail__item-content__desc">Great photos invite guests to get the full experience of your property</p>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</button>
          </div>
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.Scale} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Policies</h5>
              <p className="admin-partner__edit-detail__item-content__desc">Specify some basic policies. </p>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</button>
          </div>
          <div className="admin-partner__edit-detail__item">
            <div className="admin-partner__edit-detail__item-icon">
              <SVGIcon src={Icons.Money} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            </div>
            <div className="admin-partner__edit-detail__item-content">
              <h5 className="admin-partner__edit-detail__item-content__title">Payment</h5>
              <p className="admin-partner__edit-detail__item-content__desc">Specify the payment types you accept and tax details</p>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success admin-partner__edit-detail__item-button">Edit</button>
          </div>
        </div>
      </div>
    </div>
  )
}