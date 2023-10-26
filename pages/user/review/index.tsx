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
import { fetchData } from 'next-auth/client/_utils'




const Pages = () => {
  const { data: session, status } = useSession()

  const [loading, setLoading] = useState<boolean>(true)
  const [hotelBookings, setHotelBookings] = useState<any[]>([])
  const [carBookings, setCarBookings] = useState<any[]>([])
  const bookingStatus = ['Payment Needed', 'Credit Card Not Verified', 'Confirmed', 'Rejected', 'Cancelled']
  const [review, setReview] = useState(null)

  const fetchHotelData = async () => {

    setLoading(true)

    if (!(status === 'authenticated') || !session) return

    await Promise.all([
      new Promise(async (resolve, reject) => {
        try {
          const { ok, data, error } = await callAPI('/my-review/show', 'POST', { id_customer: session.user.id }, true)

          if (ok && data) {
            const updatedData = await Promise.all(data.hotel.map(async (item) => {
              return ({ ...item })
            }))

            setHotelBookings(updatedData)
          }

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
  }

  useEffect(() => {

    fetchHotelData()
  }, [status])

  console.log(hotelBookings);
  const [idHotelBooking, setIdHotelBooking] = useState<any | null>(null); // State to store selected booking
  const [idCustomer, setIdCustomer] = useState<any | null>(null); // State to store selected booking
  const [nameHotel, setNameHotel] = useState<any | null>(null); // State to store selected booking
  const [imageHotel, setImageHotel] = useState<any | null>(null); // State to store selected booking

  const handleReviewButtonClick = (bookingId: any, customerId: any, nameHotel: any, imageHotel: any) => {
    setIdHotelBooking(bookingId);
    setIdCustomer(customerId);
    setNameHotel(nameHotel);
    setImageHotel(imageHotel);
  };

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
            <ManageReview hotelData={hotelBookings} onReviewButtonClick={handleReviewButtonClick} />
          </div>
        ))}
      </UserLayout>
      <ReviewModal1 />
      <ReviewModal2 idHotelBooking={idHotelBooking} idCustomer={idCustomer} nameHotel={nameHotel} imageHotel={imageHotel} onActionForm={fetchHotelData} />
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

interface ManageReviewProps {
  hotelData: any;
  onReviewButtonClick: (idBooking: any, idCustomer: any, nameHotel: any, imageHotel: any) => void; // Callback function
}
const ManageReview = (props: ManageReviewProps) => {
  const { data: session } = useSession()
  const bookingStatus = ['Payment Needed', 'Credit Card Not Verified', 'Confirmed', 'Rejected', 'Cancelled']
  const manages = [
    {
      type: Services.Hotel,
      image: Images.Placeholder,
      name: { name: 'Sheraton Makkah Jabal Al Kaaba' },
      status: 'confirm',
      location: 'Hotel in Ayjad, Makkah',
      desc: { date: 'Sun, 27 Oct 2022', people: '2 Guest', duration: '1 Day' },
      linkURL: '#'
    },
  ]
  const managesHotel = props.hotelData.map(data => ({
    type: Services.Hotel,
    image: data.profile_icon || Images.Placeholder,
    name: data.hotel.property_name,
    status: bookingStatus[data?.status],
    location: data.hotel.street_address,
    desc: {
      date: data.checkin, people: data.hotel_layout.guest_count,
      duration: `${Math.ceil(Number(new Date(data?.checkout)) - Number(new Date(data?.checkin))) / (1000 * 60 * 60 * 24)} Day`
    },
    linkURL: '#',
    id_booking: data.id_hotel_booking,
    id_customer: session.user.id,
    hotel_review: data.hotel_review
  }));

  console.log("ManageReview : ", props.hotelData)
  console.log("managesHotel ManageReview : ", managesHotel)

  const [idHotelBooking, setIdHotelBooking] = useState<any | null>(null); // State to store selected booking
  const [idCustomer, setIdCustomer] = useState<any | null>(null); // State to store selected booking


  const starRating = managesHotel?.hotel_review?.star;
  let stars = [];
  if (starRating >= 1) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 2) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 3) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 4) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }
  if (starRating >= 5) {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />);
  } else {
    stars.push(<SVGIcon src={Icons.Star} width={24} height={24} color="#D9E0E4" />);
  }

  return (
    <div className="manage-review__content-list">
      {managesHotel.map((data, index) => (
        <div key={index} className="manage-review__card">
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
                    {data.hotel_review == null
                      ? <button
                        type="button"
                        className="manage-review__buttons btn btn-lg btn-outline-success"
                        data-bs-toggle="modal"
                        data-bs-target="#reviewModal2"
                        onClick={(e) => {
                          e.preventDefault();
                          props.onReviewButtonClick(
                            data.id_booking,
                            data.id_customer,
                            data.name,
                            data.image
                          );
                        }}
                      >Write Review</button>
                      : <div style={{ display: 'flex' }}>
                        {Array.from({ length: data.hotel_review.star }, (_, index) => (
                          <SVGIcon key={index} src={Icons.Star} width={24} height={24} color="#EECA32" />
                          // <SVGIcon key={index} src={Icons.StarOutline} width={24} height={24} />
                        ))}
                      </div>
                    }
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

  return (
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

interface ReviewModal2Props {
  idHotelBooking?: number;
  idCustomer?: number;
  nameHotel?: string;
  imageHotel?: string;
  onActionForm?: any;
}
const ReviewModal2 = (props: ReviewModal2Props) => {
  const router = useRouter()
  console.log(props.idHotelBooking, ' -- ', props.idCustomer, '--', props.nameHotel, ' -- ', props.imageHotel);

  //For Text Description
  const [reviewDescription, setReviewDescription] = useState<string | null>(null);

  //For Review Star
  const [hoverStarOverall, setHoverStarOverall] = useState<number | null>(null);
  const [activeStarOverall, setActiveStarOverall] = useState<number | null>(null);

  const [hoverStarStaff, setHoverStarStaff] = useState<number | null>(null);
  const [activeStarStaff, setActiveStarStaff] = useState<number | null>(null);

  const [hoverStarFacilities, setHoverStarFacilities] = useState<number | null>(null);
  const [activeStarFacilities, setActiveStarFacilities] = useState<number | null>(null);

  const [hoverStarClean, setHoverStarClean] = useState<number | null>(null);
  const [activeStarClean, setActiveStarClean] = useState<number | null>(null);

  const [hoverStarComfort, setHoverStarComfort] = useState<number | null>(null);
  const [activeStarComfort, setActiveStarComfort] = useState<number | null>(null);

  const [hoverStarMoney, setHoverStarMoney] = useState<number | null>(null);
  const [activeStarMoney, setActiveStarMoney] = useState<number | null>(null);

  const [hoverStarLocation, setHoverStarLocation] = useState<number | null>(null);
  const [activeStarLocation, setActiveStarLocation] = useState<number | null>(null);


  const handleStarHover = (starNumber: number | null, category: string) => {
    if (starNumber !== null) {
      switch (category) {
        case 'ReviewStarOverall':
          setHoverStarOverall(starNumber);
          break;
        case 'ReviewStarStaff':
          setHoverStarStaff(starNumber);
          break;
        case 'ReviewStarFacilities':
          setHoverStarFacilities(starNumber);
          break;
        case 'ReviewStarClean':
          setHoverStarClean(starNumber);
          break;
        case 'ReviewStarComfort':
          setHoverStarComfort(starNumber);
          break;
        case 'ReviewStarMoney':
          setHoverStarMoney(starNumber);
          break;
        case 'ReviewStarLocation':
          setHoverStarLocation(starNumber);
          break;
        default:
          break;
      }
    } else {
      switch (category) {
        case 'ReviewStarOverall':
          setHoverStarOverall(null);
          break;
        case 'ReviewStarStaff':
          setHoverStarStaff(null);
          break;
        case 'ReviewStarFacilities':
          setHoverStarFacilities(null);
          break;
        case 'ReviewStarClean':
          setHoverStarClean(null);
          break;
        case 'ReviewStarComfort':
          setHoverStarComfort(starNumber);
          break;
        case 'ReviewStarMoney':
          setHoverStarMoney(starNumber);
          break;
        case 'ReviewStarLocation':
          setHoverStarLocation(starNumber);
          break;
        default:
          break;
      }
    }
  };

  const handleStarClick = (starNumber: number, category: string) => {
    switch (category) {
      case 'ReviewStarOverall':
        setActiveStarOverall(starNumber);
        break;
      case 'ReviewStarStaff':
        setActiveStarStaff(starNumber);
        break;
      case 'ReviewStarFacilities':
        setActiveStarFacilities(starNumber);
        break;
      case 'ReviewStarClean':
        setActiveStarClean(starNumber);
        break;
      case 'ReviewStarComfort':
        setActiveStarComfort(starNumber);
        break;
      case 'ReviewStarMoney':
        setActiveStarMoney(starNumber);
        break;
      case 'ReviewStarLocation':
        setActiveStarLocation(starNumber);
        break;
      default:
        break;
    }
  };

  //for Handle Submit to Submit to Apis Review
  //Forms
  const [formData, setFormData] = useState({
    "id_hotel_review": null,
    "id_customer": props.idCustomer,
    "id_hotel_booking": props.idHotelBooking,
    "star": activeStarOverall,
    "staff": activeStarStaff,
    "facilities": activeStarFacilities,
    "clean": activeStarClean,
    "comfortable": activeStarComfort,
    "money": activeStarMoney,
    "location": activeStarLocation,
    "description": reviewDescription
  });

  useEffect(() => {

    setFormData({
      "id_hotel_review": null,
      "id_customer": props.idCustomer,
      "id_hotel_booking": props.idHotelBooking,
      "star": activeStarOverall,
      "staff": activeStarStaff,
      "facilities": activeStarFacilities,
      "clean": activeStarClean,
      "comfortable": activeStarComfort,
      "money": activeStarMoney,
      "location": activeStarLocation,
      "description": reviewDescription
    });
    console.log('Updated Form Data : ', formData);
  }, [props.idCustomer, props.idHotelBooking, activeStarOverall, activeStarStaff, activeStarFacilities, activeStarClean, activeStarComfort, activeStarMoney, activeStarLocation, reviewDescription]);



  const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    console.log("formdata  : ", formData);
    event.preventDefault();

    const { status, data, ok, error } = await callAPI('/hotel-review/store', 'POST', formData, true)
    if (ok) {
      console.log("success api handle submit detail booking store   ", status, data, ok, error);
      props.onActionForm()
    } else {
      console.log("fail to handle submit post api detail booking store   ", status, data, ok, error);
    }
  };


  return (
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
              <BlurPlaceholderImage className="manage-review__modal-desc-question-image" src={props.imageHotel ? props.imageHotel : Images.Placeholder} alt="Review Image" width={120} height={120} />
              <div className="manage-review__modal-review-detail">
                <div className="manage-review__modal-review-title">
                  <h4>{props.nameHotel}</h4>
                </div>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarOverall !== null && starNumber <= hoverStarOverall && 'activeHovered'}
                        ${activeStarOverall !== null && starNumber <= activeStarOverall && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarOverall${starNumber}`}
                        name="ReviewStarOverall"
                        value={`ReviewStarOverall${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarOverall${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarOverall')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarOverall')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarOverall')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="manage-review__modal-review-question-wrapper">
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  How Were The Staff ?
                </span>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarStaff !== null && starNumber <= hoverStarStaff && 'activeHovered'}
                        ${activeStarStaff !== null && starNumber <= activeStarStaff && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarStaff${starNumber}`}
                        name="ReviewStarStaff"
                        value={`ReviewStarStaff${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarStaff${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarStaff')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarStaff')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarStaff')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  How Were The Facilities ?
                </span>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarFacilities !== null && starNumber <= hoverStarFacilities && 'activeHovered'}
                        ${activeStarFacilities !== null && starNumber <= activeStarFacilities && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarFacilities${starNumber}`}
                        name="ReviewStarFacilities"
                        value={`ReviewStarFacilities${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarFacilities${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarFacilities')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarFacilities')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarFacilities')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  Was it clean ?
                </span>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarClean !== null && starNumber <= hoverStarClean && 'activeHovered'}
                        ${activeStarClean !== null && starNumber <= activeStarClean && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarClean${starNumber}`}
                        name="ReviewStarClean"
                        value={`ReviewStarClean${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarClean${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarClean')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarClean')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarClean')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  Was it comfortable ?
                </span>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarComfort !== null && starNumber <= hoverStarComfort && 'activeHovered'}
                        ${activeStarComfort !== null && starNumber <= activeStarComfort && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarComfort${starNumber}`}
                        name="ReviewStarComfort"
                        value={`ReviewStarComfort${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarComfort${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarComfort')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarComfort')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarComfort')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  Was it good value for money ?
                </span>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarMoney !== null && starNumber <= hoverStarMoney && 'activeHovered'}
                        ${activeStarMoney !== null && starNumber <= activeStarMoney && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarMoney${starNumber}`}
                        name="ReviewStarMoney"
                        value={`ReviewStarMoney${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarMoney${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarMoney')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarMoney')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarMoney')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  How was the location ?
                </span>
                <div className="manage-review__modal-review-star">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <div
                      className={`modalContentReviewRatingItem
                        ${hoverStarLocation !== null && starNumber <= hoverStarLocation && 'activeHovered'}
                        ${activeStarLocation !== null && starNumber <= activeStarLocation && 'activeChecked'}`}
                      key={starNumber}
                    >
                      <input
                        type="checkbox"
                        id={`ReviewStarLocation${starNumber}`}
                        name="ReviewStarLocation"
                        value={`ReviewStarLocation${starNumber}`}
                        className="modalContentReviewRatingItemCheck"
                      />
                      <label
                        htmlFor={`ReviewStarLocation${starNumber}`}
                        className="modalContentReviewRatingItemCheckLabel"
                        onMouseEnter={() => handleStarHover(starNumber, 'ReviewStarLocation')}
                        onMouseLeave={() => handleStarHover(null, 'ReviewStarLocation')}
                        onClick={() => handleStarClick(starNumber, 'ReviewStarLocation')}
                      >
                        <SVGIcon className="modalContentReviewRatingItemCheckLabelIcon" src={Icons.StarOutline} width={24} height={24} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="manage-review__modal-review-question">
                <span className="manage-review__modal-review-question-title">
                  Tell us a litte more
                </span>
                <div className="manage-review__modal-review-form">
                  <textarea className="manage-review__modal-review-form-desc" name="ReviewDescription" placeholder="Type your taglines here.." rows={6} onChange={(e) => setReviewDescription(e.target.value)}></textarea>
                </div>
              </div>
            </div>
            <div className="manage-review__modal-footer">
              <div className="manage-review__buttons">
                <button type="button" className="manage-review__buttons btn btn-lg btn-outline-success" data-bs-toggle="modal" data-bs-target="#reviewModal2" > Cancel</button>
              </div>
              <div className="manage-review__buttons">
                <button type="button" className="manage-review__buttons btn btn-lg btn-success" data-bs-toggle="modal" data-bs-target="#reviewModalConfirmation"
                  onClick={handleSubmit} // Attach the onClick event handler here
                > Save </button>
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

  return (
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