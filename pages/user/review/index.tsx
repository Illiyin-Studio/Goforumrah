import React, { useEffect, useState } from 'react'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import ManageCardList from '@/components/pages/manage/manageReview'
import UserLayout from '@/components/user/layout'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { StaticImageData } from "next/image"
import { BlurPlaceholderImage } from "@/components/elements/images"
import ReviewStar from '@/assets/images/review-star.svg'
import CheckCircle from '@/assets/images/icon_check_circle.svg'




const Pages = () => {
  const { data: session, status } = useSession()

  const [loading, setLoading] = useState<boolean>(true)
  const [hotelBookings, setHotelBookings] = useState<any[]>([])
  const [carBookings, setCarBookings] = useState<any[]>([])
  const bookingStatus = ['Payment Needed', 'Credit Card Not Verified', 'Confirmed', 'Rejected', 'Cancelled']

  useEffect(() => {
    setLoading(true)

    if (!(status === 'authenticated') || !session) return

    (async () => {
      await Promise.all([
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI('/hotel-booking/show', 'POST', { id_customer: session.user.id }, true)

            if (ok && data) {
              const updatedData = await Promise.all(data.map(async (item) => {
                const { ok, data: hotel_booking_details, error } = await callAPI('/hotel-booking/detail', 'POST', { id_hotel_booking: item.id_hotel_booking }, true)
                return ({ ...item, hotel_booking_details })
              }))

              setHotelBookings(updatedData)
            }

            // TODO: Add an error exception when the data isn't retrieved or error occurred
            // console.error(error)

            resolve(true)
          } catch (error) {
            reject(error)
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI('/car-business-booking/show-booking', 'POST', { id_customer: session.user.id }, true)

            if (ok && data) {
              setCarBookings(data)
            }

            // TODO: Add an error exception when the data isn't retrieved or error occurred
            // console.error(error)

            resolve(true)
          } catch (error) {
            reject(error)
          }
        }),
      ])

      setLoading(false)
    })()
  }, [status])

  console.log(hotelBookings);


  return (
    <Layout>
      <Navbar showCurrency={true} />
      <UserLayout activeMenu='review' header={{ title: 'Back', url: '/' }}>
        {loading ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">Loading...</div>
        ) : (!hotelBookings.length ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">You don't have any active booking.</div>
        ) : (
          <div className="manage-review__content">
            <div className="manage-review__content-header">
                <h5 className="manage-review__content-header-title">Rate your trips</h5>
              <div className="manage-review__content-header-subtitle">Share with other travelers what you liked most about the places.</div>
            </div>
            <ManageReview hotelData={hotelBookings} />
          </div>
        ))}
      </UserLayout>
      <ReviewModal1 />
      <ReviewModal2 />
      <ReviewModalConfirmation />
      <Footer />
    </Layout>
  )
}

const BookingHeader = () => {
  return (
    <div className="booking-hotel__header">
      <div className="container">
        <div className="booking-hotel__header-wrapper">
          <Link href="/" className="booking-hotel__header-title">
            <div className="booking-hotel__header-title-button">
              <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
            </div>
            <h4>Back</h4>
          </Link>
        </div>
      </div>
    </div>
  )
}

const BreadCrumb = () => {
    return (
      <div className="manage-review__breadcrumb">
        <Link className="manage-review__breadcrumb--link" href="#">Home</Link>
        <p>/</p>      
        <p className="manage-review__breadcrumb--current">My Review</p>
      </div>
    )
  }

const MenuBar = () => {
  return (
    <div className="manage-review__menu">
      <div className="manage-review__menu-profile">
        <div className="manage-review__menu-avatar">
          <SVGIcon src={Icons.User} width={20} height={20} />
        </div>
        <div className="manage-review__menu-text">
          <p className="manage-review__menu-text-name">Abdurrahman</p>
          <p className="manage-review__menu-text-email">Abdurrahman@gmail.com</p>
        </div>
      </div>
      <div className="manage-review__menu-list">
        <Link href="/manage-account" className="manage-review__menu-item">
          <SVGIcon src={Icons.User} width={20} height={20} />
          <p>My account</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage-review__menu-item--arrow" />
        </Link>
        <Link href="/manage-booking" className="manage-review__menu-item">
          <SVGIcon src={Icons.Box} width={20} height={20} />
          <p>My booking</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage-review__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage-review__menu-item active">
          <SVGIcon className="manage-review__menu-item--icon" src={Icons.StarOutline} width={20} height={20} />
          <p>My review</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage-review__menu-item--arrow" />
        </Link>
        <Link href="/manage-account" className="manage-review__menu-item">
          <SVGIcon src={Icons.Setting} width={20} height={20} />
          <p>Account setting</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage-review__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage-review__menu-item">
          <SVGIcon src={Icons.Help} width={20} height={20} />
          <p>My review</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage-review__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage-review__menu-item">
          <SVGIcon src={Icons.Logout} width={20} height={20} />
          <p>Logout</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage-review__menu-item--arrow" />
        </Link>
      </div>
    </div>
  )
}

interface ManageReviewProps{
  hotelData : any;
}
const ManageReview = (props : ManageReviewProps) => {
  const bookingStatus = ['Payment Needed', 'Credit Card Not Verified', 'Confirmed', 'Rejected', 'Cancelled']
  const manages = [
    {type: Services.Hotel, image: Images.Placeholder, name: { name: 'Sheraton Makkah Jabal Al Kaaba' }, status: 'confirm', location: 'Hotel in Ayjad, Makkah', desc: { date: 'Sun, 27 Oct 2022', people: '2 Guest', duration: '1 Day' }, linkURL: '#' },
  ]
  const managesHotel = props.hotelData.map(data => ({
    type: Services.Hotel, image: `https://api.goforumrah.com/storage/${data.hotel.hotel_photo[0]?.photo}` || Images.Placeholder, name: data.hotel.property_name , status: bookingStatus[data?.status], location: data.hotel.street_address, desc: { date: data.checkin, people: data.hotel_layout.guest_count, duration: `${Math.ceil(Number(new Date(data?.checkout)) - Number(new Date(data?.checkin))) / (1000 * 60 * 60 * 24)} Day` }, linkURL: '#', id_booking: data.id_hotel_booking
  }));


  return (
    <div className="manage-review__content-list">
      {managesHotel.map((data, index) => (
        <div className="manage-review__card">
          <BlurPlaceholderImage className="manage-review__card-image" src={data.image} alt="Booking Image" width={220} height={220} />
          <div className="manage-review__card-content">
            <div className="manage-review__card-title">
              <h5 className="manage-review__card-title-name">{data.name}</h5>
            </div>
            <div className="manage-review__card-desc">
              <div className="manage-review__card-desc-content">
                <div className="manage-review__card-desc-description"> 
                  <div className="manage-review__card-desc-location">
                    <SVGIcon className="manage-review__card-desc-location--icon" src={Icons.MapPinOutline} width={24} height={24} />
                    <p>{data.location}</p>
                  </div>
                  <div className="manage-review__card-desc-detail">
                    <div className="manage-review__card-desc-item">
                      <SVGIcon src={Icons.Calendar} width={20} height={20} />
                      <p>{data.desc.date}</p>
                    </div>
                    <div className="manage-review__card-desc-item">
                      <SVGIcon src={Icons.User} width={20} height={20} />
                      <p>{data.desc.people}</p>
                    </div>
                    <div className="manage-review__card-desc-item">
                      <SVGIcon src={Icons.Sun} width={20} height={20} />
                      <p>{data.desc.duration}</p>
                    </div>
                    </div>
                </div>
                <div className="manage-review__buttons-wrapper">
                  <div className="manage-review__buttons">
                    <button type="button" className="manage-review__buttons btn btn-lg btn-outline-success" data-bs-toggle="modal" data-bs-target="#reviewModal2" data-id-booking={data.id_booking} > Write Review</button>            
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  )
}

const ReviewModal1 = () => {
  const router = useRouter()

  return(
    <>
      <div className="modal fade" id="reviewModal1" tabIndex={-1} aria-labelledby="reviewLabel" aria-hidden="true">
        <div className="modal-dialog manage-review__modal">
          <div className="modal-content manage-review__modal-body">
            <div className="manage-review__modal-header">
            <div>
              <h5 className="">Rate your reviews</h5>
            </div>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="manage-review__modal-desc">
              <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={120} height={120} />
              <div className="manage-review__modal-review-detail">
                <div className="manage-review__modal-review-title">
                  <h4>Sheraton Makkah Jabal Al Kaaba</h4>
                </div>
                <div className="manage-review__modal-review-star">
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
              </div>
            </div> 
          </div>
        </div>
      </div>
    </>
  )
}

const ReviewModal2 = () => {
  const router = useRouter()

  return(
    <>
      <div className="modal fade" id="reviewModal2" tabIndex={-1} aria-labelledby="reviewLabel" aria-hidden="true">
        <div className="modal-dialog manage-review__modal">
          <div className="modal-content manage-review__modal-body">
            <div className="manage-review__modal-header">
            <div>
              <h5 className="">Rate your reviews</h5>
            </div>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="manage-review__modal-desc-question">
              <BlurPlaceholderImage className="manage-review__modal-desc-question-image" src={Images.Placeholder} alt="Review Image" width={120} height={120} />
              <div className="manage-review__modal-review-detail">
                <div className="manage-review__modal-review-title">
                  <h4>Sheraton Makkah Jabal Al Kaaba</h4>
                </div>
                <div className="manage-review__modal-review-star">
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                  <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
              </div>
              </div> 
              <div className="manage-review__modal-review-question-wrapper">
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    How Were The Staff ?
                  </span>
                  <div className="manage-review__modal-review-star">
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
                </div>
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    How Were The Facilities ?
                  </span>
                  <div className="manage-review__modal-review-star">
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
                </div>
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    Was it clean ?
                  </span>
                  <div className="manage-review__modal-review-star">
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
                </div>
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    Was it comfortable ?
                  </span>
                  <div className="manage-review__modal-review-star">
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
                </div>
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    Was it good value for money ?
                  </span>
                  <div className="manage-review__modal-review-star">
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
                </div>
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    How was the location ?
                  </span>
                  <div className="manage-review__modal-review-star">
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                    <SVGIcon src={Icons.StarOutline} width={24} height={24} />
                </div>
                </div>
                <div className="manage-review__modal-review-question">
                  <span className="manage-review__modal-review-question-title">
                    Tell us a litte more
                  </span>
                  <div className="manage-review__modal-review-form">
                    <textarea className="manage-review__modal-review-form-desc" placeholder="Type your taglines here.." name="form-placeholder" rows={6}></textarea>
                  </div>
                </div>
              </div>  
              <div className="manage-review__modal-footer">
                  <div className="manage-review__buttons">
                    <button type="button" className="manage-review__buttons btn btn-lg btn-outline-success" data-bs-toggle="modal" data-bs-target="#reviewModal2" > Cancel</button>            
                  </div>
                  <div className="manage-review__buttons">
                    <button type="button" className="manage-review__buttons btn btn-lg btn-success" data-bs-toggle="modal" data-bs-target="#reviewModalConfirmation" > Save </button>            
                  </div>
              </div>
            </div>
        </div>
      </div>
    </>
  )
}

const ReviewModalConfirmation = () => {
  const router = useRouter()

  return(
    <>
      <div className="modal fade" id="reviewModalConfirmation" tabIndex={-1} aria-labelledby="confirmationModalLabel" aria-hidden="true">
        <div className="modal-dialog manage-review__modal-complete">
          <div className="modal-content manage-review__modal-complete-body">
          <div className="manage-review__modal-complete-header">
            <div>
            </div>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="manage-review__modal-complete-content">
              <div className="manage-review__modal-complete-image">
                <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
              </div>
              <div className="manage-review__modal-complete-text">
                <h4>Thank for your sharing</h4>
                <p className="manage-review__modal-complete-desc">
                We’ve just sent your review to our moderation team . They’ll check that it follows our guideline and let you know as soon as they add to the site.
                </p>
              </div>
            </div>       
          </div>
        </div>
      </div>
    </>
  )
}


export default Pages