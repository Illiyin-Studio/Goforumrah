import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { Images } from "@/types/enums"
import DropdownMenu from "@/components/elements/dropdownMenu"
import profilePlaceholder from '@/assets/images/default_profile_64x64.png'
import hotelImagery1 from '@/assets/images/hotel_details_imagery_1.png'
import hotelImagery2 from '@/assets/images/hotel_details_imagery_2.png'
import hotelImagery3 from '@/assets/images/hotel_details_imagery_3.png'
import hotelImagery4 from '@/assets/images/hotel_details_imagery_4.png'
import hotelImagery5 from '@/assets/images/hotel_details_imagery_5.png'
import BannerInfo from '@/components/pages/home/bannerInfo'
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Filler, Legend, ScriptableContext} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register( ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Filler, Legend);

export const options = {
  elements: {
    bar: {
      borderRadius: 30,
      borderSkipped: false,
      barPercentage: 0.1
    }
  },
  responsive: true,
  scales: {
    x: {
      grid: {
        display: false
      }
    },
    y:{
      ticks: {
        stepSize: 100
      }
    }
  },
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: { enabled: false },    
  }
};

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const dataOverview = {
  labels,
  datasets: [
    {
      label: "Earnings",
      data: [180, 350, 340, 240, 100, 250, 50, 290, 310, 190, 110, 290],
      backgroundColor: "#1CB78D",
      barThickness: 6
    },
    {
      label: "Booking",
      data: [100, 310, 240, 140, 370, 120, 220, 350, 160, 180, 330, 70],
      backgroundColor: "#8DDBC6",
      barThickness: 6
    },
    {
      label: "User",
      data: [50, 220, 340, 160, 230, 370, 190, 140, 330, 270, 210, 150],
      backgroundColor: "#E8F8F4",
      barThickness: 6
    }
  ]
};

const PartnerCarDetail = (props) => {  
  const [isStatusActive, setisStatusActive] = useState(false)
  const [isStatusReview, setisStatusReview] = useState(false)
  const [isStatusNotActive, setisStatusNotActive] = useState(false)
  const [isStatusDeclined, setisStatusDeclined] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (router.query?.status) {      
      setisStatusReview(router.query.status === '0')
    }
    if (router.query?.status) {      
      setisStatusActive(router.query.status === '1')
    }
    if (router.query?.status) {      
      setisStatusNotActive(router.query.status === '2')
    }
    if (router.query?.status) {      
      setisStatusDeclined(router.query.status === '3')
    }
  }, [router.query?.status])

  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      
      <div className="admin-partner__detail">      
        <div className="container">
          <PartnerCarDetailContent isStatusActive={isStatusActive} isStatusReview={isStatusReview} isStatusNotActive={isStatusNotActive} isStatusDeclined={isStatusDeclined} />
        </div>
      </div>
      <ConfirmModal />
    </Layout>
  )
}

interface HotelApprovedProps {
  isStatusActive?: boolean
  isStatusReview?: boolean
  isStatusNotActive?: boolean
  isStatusDeclined?: boolean
}

const PartnerCarDetailHeader = (props: HotelApprovedProps) => {
  return (
    <div className="admin-partner__detail-header">
      <div className="container">
        <div className="admin-partner__detail-header-row">
          <Link href="/admin/partner/hotel" className="admin-partner__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-partner__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Hotel Details</h4>
          </Link>
          {!props.isStatusActive && (
          <div className="admin-partner__detail-header-buttons">
            <button type="button" className="btn btn-sm btn-danger" >Reject</button>
            <button type="button" className="btn btn-sm btn-success" data-bs-toggle="modal" data-bs-target="#confirmationModal" >Approve</button>
          </div>
          )}
        </div>
      </div>
    </div>
  )
}

const PartnerCarDetailContent = (props: HotelApprovedProps) => {
  const tabs = {
    'Overview': '',
    'Details': '',    
    'Reviews': '',    
    'Important Info': '',
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  return(
    <div className="admin-partner__detail-content">
      <div className="admin-partner__detail-split admin-partner__detail-split--main">
        <div className="admin-partner__detail-hotel">
          <BlurPlaceholderImage src={hotelImagery1} className="admin-partner__detail-hotel__image" alt="Trending City" width={200} height={193} />
          <div className="admin-partner__detail-hotel__content">
            <div className="admin-partner__detail-hotel__row admin-partner__detail-hotel__content-code">
              <p className="admin-partner__detail-hotel__content-code--text">#1291029122</p> 
              <div className="admin-partner__detail-hotel__content-code--divider"></div>
              <p className="admin-partner__detail-hotel__content-code--text">Since 22 June 2022</p> 
            </div>
            <h5 className="admin-partner__detail-hotel__name">Sheraton Makkah Hotel</h5>
            <div className="admin-partner__detail-hotel__row">
              <div className="admin-partner__detail-hotel__col">
                <p className="admin-partner__detail-hotel__content-label">Status</p>
                {props.isStatusActive && (
                  <div className="admin-partner__detail-content__header-chips admin-partner__detail-content__header-chips--active">Active</div>
                )}
                {props.isStatusReview && (
                  <div className="admin-partner__detail-content__header-chips admin-partner__detail-content__header-chips--review">Waiting Review</div>
                )}
                {props.isStatusNotActive && (
                  <div className="admin-partner__detail-content__header-chips admin-partner__detail-content__header-chips--inactive">Not Active</div>
                )}
                {props.isStatusDeclined && (
                  <div className="admin-partner__detail-content__header-chips admin-partner__detail-content__header-chips--declined">Declined</div>
                )}                
              </div>
              <div className="admin-partner__detail-hotel__col">
                <p className="admin-partner__detail-hotel__content-label">Star Rating</p>     
                <div className="admin-partner__detail-hotel__content-inner">
                  <SVGIcon src={Icons.Star} width={16} height={16} className="admin-partner__detail-hotel__content-star" />   
                  <p className="admin-partner__detail-hotel__content-text">5</p>
                </div>           
              </div>
              <div className="admin-partner__detail-hotel__col">
                <p className="admin-partner__detail-hotel__content-label">Last active</p>     
                <div className="admin-partner__detail-hotel__content-inner">
                  <SVGIcon src={Icons.CircleTime} width={16} height={16} className="admin-partner__detail-hotel__content-text" />   
                  <p className="admin-partner__detail-hotel__content-text">24min ago</p>
                </div>           
              </div>
            </div>
            <div className="admin-partner__detail-hotel__row">
              <Link href="/admin/partner/car/edit" className="btn btn-sm btn-success admin-partner__detail-hotel__content-buttons">Edit</Link>
              <Link href="/car-details" className="btn btn-sm btn-outline-success admin-partner__detail-hotel__content-buttons">Preview</Link>
            </div>
          </div>          
        </div>      
        <div className="admin-partner__header-tab-menu admin-partner__detail-content__tab">
          {Object.keys(tabs).map((tab, index) => (
            <button
              key={index}
              className={`btn ${ tab === selectedTab ? 'active' : ''}`}
              onClick={() => setSelectedTab(tab)}>
              {tab}
            </button>
          ))}
        </div>        
        {(selectedTab === 'Overview') && (
          <div className="admin-partner__detail-content__tab-content">                      
            <CarDetailsOverview />
            <CarBookingOverview />
          </div>
        )}
        {(selectedTab === 'Details') && (
          <div className="admin-partner__detail-content__tab-content">
            <CarDetailsDescription />
          </div>
        )}        
        {(selectedTab === 'Reviews') && (
          <div className="admin-partner__detail-content__tab-content">
            <CarDetailsGuestReview />
          </div>
        )}
        {(selectedTab === 'Important Info') && (
          <div className="admin-partner__detail-content__tab-content">
            <CarDetailsImportantInfo />
          </div>
        )}
      </div>
      <div className="admin-partner__detail-split admin-partner__detail-split--right">
        <div className="admin-partner__detail-hotel__action">            
          <Link href="#" className="admin-partner__detail-hotel__action-button btn btn-md btn-warning admin-partner__detail-hotel__content-buttons">
            <SVGIcon src={Icons.Disabled} width={20} height={20} />
            Suspend
          </Link>
          <Link href="#" className="admin-partner__detail-hotel__action-button btn btn-md btn-danger admin-partner__detail-hotel__content-buttons">
            <SVGIcon src={Icons.Trash} width={20} height={20} />
            Delete
          </Link>
        </div>
        <div className="admin-partner__detail-hotel__monthly">
          <h5 className="admin-partner__detail-hotel__monthly-title">Monthly Overview</h5>
          <div className="admin-partner__detail-hotel__monthly-grid">
            <div className="admin-partner__detail-hotel__monthly-box">
              <p className="admin-partner__detail-hotel__monthly-box-label">Transaction</p>
              <div className="admin-partner__detail-hotel__monthly-box-content">
                <p>120.00</p>
                <SVGIcon src={Icons.Money} className="admin-partner__detail-hotel__monthly-box-icon" width={20} height={20} />
              </div>
            </div>
            <div className="admin-partner__detail-hotel__monthly-box">
              <p className="admin-partner__detail-hotel__monthly-box-label">New Booking</p>
              <div className="admin-partner__detail-hotel__monthly-box-content">
                <p>200</p>
                <SVGIcon src={Icons.Plus} className="admin-partner__detail-hotel__monthly-box-icon" width={20} height={20} />
              </div>
            </div>
            <div className="admin-partner__detail-hotel__monthly-box">
              <p className="admin-partner__detail-hotel__monthly-box-label">Complete Booking</p>
              <div className="admin-partner__detail-hotel__monthly-box-content">
                <p>100</p>
                <SVGIcon src={Icons.BookingComplete} className="admin-partner__detail-hotel__monthly-box-icon" width={20} height={20} />
              </div>
            </div>
            <div className="admin-partner__detail-hotel__monthly-box">
              <p className="admin-partner__detail-hotel__monthly-box-label">Cancelled Booking</p>
              <div className="admin-partner__detail-hotel__monthly-box-content">
                <p>50</p>
                <SVGIcon src={Icons.BookingCancel} className="admin-partner__detail-hotel__monthly-box-icon admin-partner__detail-hotel__monthly-box-icon--cancel " width={20} height={20} />
              </div>
            </div>
          </div>
        </div>
        <div className="admin-partner__detail-hotel__owner">
          <div className="admin-partner__detail-hotel__owner-header">
            <h5 className="admin-partner__detail-hotel__owner-header-title">Owner</h5>
            <Link href="#" className="admin-partner__detail-hotel__owner-header-link">See Details</Link>
          </div>        
          <div className="admin-partner__detail-hotel__owner-content">
            <BlurPlaceholderImage src={profilePlaceholder} className="admin-partner__detail-hotel__owner-photo" alt="Profile Picture" width={64} height={64} />
            <div className="admin-partner__detail-hotel__owner-detail">
              <p className="admin-partner__detail-hotel__owner-detail--name">John Doe</p>
              <p className="admin-partner__detail-hotel__owner-detail--other">Johndoe@gmail.com</p>
              <p className="admin-partner__detail-hotel__owner-detail--other">+1 888 888 888</p>
            </div>
          </div>    
        </div>
      </div>
    </div>
  )
}

const CarDetailsOverview = () => {
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  return (
    <div className="hotel-details__information admin-partner__detail-content__inner">
      <div className="hotel-details__information-header">
        <h4>More Information</h4>
        <div className="custom-dropdown">
          <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
            <SVGIcon src={Icons.Filter} width={20} height={20} />
            <div style={{ whiteSpace: "nowrap" }}>This Month</div>
            <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
          </div>
          <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                Today
              </Link>
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                This Week
              </Link>                      
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                This Month
              </Link>                      
            </div>
          </DropdownMenu>
        </div>
      </div>
      <Bar options={options} data={dataOverview} />      
    </div>
  )
}

const CarBookingOverview = () => {
  const booking = [
    { id: '01', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '02', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '03', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '04', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '05', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '06', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '07', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },
    { id: '08', type: 'Mercedez-Benz E-Class Estate', pickupDate:'Fri, 05 Oct 22', pickupLocation:'King Abdulaziz International Airport - Jeddah', dropoffDate: 'Mon, 8 Oct 22', dropoffLocation: 'Makkah Station - Mekkah', status: '0', linkURL: '#' },    
  ]
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return(
    <div className="admin-partner__detail-content__inner">
      <div className="admin-partner__detail-content__inner-head">
        <div className="admin-partner__detail-content__inner-head--left">
          <h5>Booking Overview</h5>
          <div className="admin-partner__header-search">
            <input type="text" className="form-control" placeholder="Search" />
            <SVGIcon src={Icons.Search} width={20} height={20} />
          </div>
        </div>
        <div className="custom-dropdown">
          <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
            <SVGIcon src={Icons.Filter} width={20} height={20} />
            <div style={{ whiteSpace: "nowrap" }}>This Month</div>
            <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
          </div>
          <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                Today
              </Link>
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                This Week
              </Link>                      
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                This Month
              </Link>                      
            </div>
          </DropdownMenu>
        </div>
      </div>
      <div className="admin-partner__content">
        <table className="admin-partner__table">
          <thead>
            <tr className="admin-partner__table-list">
              <th>No.</th>
              <th>Car Type</th>
              <th>Pick-up</th>
              <th>Drop-off</th>
              <th className="admin-partner__table-list--center">Status</th>                                    
              <th></th>
            </tr>
          </thead>
          <tbody>
          {booking.map((car, index) => (
            <BookingList {...car} key={index} />
          ))}
          </tbody>
        </table>
      </div>
      <div className="admin-booking-hotel__pagination">
        <div className="pagination">
          <button type="button" className="pagination__button pagination__button--arrow">
            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
          </button>
          <button type="button" className="pagination__button active">1</button>
          <button type="button" className="pagination__button">2</button>
          <button type="button" className="pagination__button">3</button>
          <button type="button" className="pagination__button">...</button>
          <button type="button" className="pagination__button">12</button>
          <button type="button" className="pagination__button pagination__button--arrow">
            <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
          </button>
        </div>
      </div>
    </div>    
  )
}

const CarDetailsDescription = () => {
  return (
    <div className="hotel-details__summary" style={{paddingTop: "0"}}>
      <div className="hotel-details__summary-main">
        <div className="hotel-details__summary-item">
          <h3>Mercedez-Benz E-Class Estate</h3>
          <div className="hotel-details__summary-left-stars">
              <SVGIcon src={Icons.Star} width={32} height={32} color="#EECA32" />
              <SVGIcon src={Icons.Star} width={32} height={32} color="#EECA32" />
              <SVGIcon src={Icons.Star} width={32} height={32} color="#EECA32" />
              <SVGIcon src={Icons.Star} width={32} height={32} color="#EECA32" />
              <SVGIcon src={Icons.Star} width={32} height={32} color="#EECA32" />
          </div>
          <div className="hotel-details__summary-left-location">
            <div className="hotel-details__summary-left-details">
              <SVGIcon src={Icons.Users} width={20} height={20} className="" />
              <p>4 passengers</p>
            </div>
            <div className="hotel-details__summary-left-location--dots"></div>
            <div className="hotel-details__summary-left-details">
              <SVGIcon src={Icons.Users} width={20} height={20} className="" />
              <p>2 baggages</p>
            </div>
          </div>
        </div>
        <div className="hotel-details__summary-item">
          <div className="hotel-details__summary-benefit">
            <SVGIcon src={Icons.MapPinOutline} width={24} height={24} color="#616161" />
            <div className="mb-1">
              <p className="hotel-details__summary-benefit-title">King Abdulaziz International Airport</p>
              <p className="hotel-details__summary-benefit-subtitle">Free Shuttle Bus</p>
            </div>
          </div>
          <div className="hotel-details__summary-benefit">
            <SVGIcon src={Icons.Help} width={24} height={24} color="#616161" />
            <div className="mb-1">
              <p className="hotel-details__summary-benefit-title">Helpful counter staff</p>
              <p className="hotel-details__summary-benefit-subtitle">97% of recent passengers rated our staff 5-star in communication.</p>
            </div>
          </div>
          <div className="hotel-details__summary-benefit">
            <SVGIcon src={Icons.Car} width={24} height={24} color="#616161" />
            <div className="mb-1">
              <p className="hotel-details__summary-benefit-title">Great Driver Communication</p>
              <p className="hotel-details__summary-benefit-subtitle">97% of recent passengers rated our drivers 5-star in communication.</p>
            </div>
          </div>
          
        </div>
        <div className="hotel-details__summary-item">
          <p className="hotel-details__summary-item-title">Facilities</p>
          <div className="hotel-details__desc-facilities">
          <div className="hotel-details__desc-facilities-item hotel-details__desc-facilities-item--grow">
            <SVGIcon src={Icons.Seats} width={20} height={20} />
            <p>4 Seats</p>
          </div>          
          <div className="hotel-details__desc-facilities-item hotel-details__desc-facilities-item--grow">
            <SVGIcon src={Icons.Door} width={20} height={20} />
            <p>4 Doors</p>
          </div>          
          <div className="hotel-details__desc-facilities-item hotel-details__desc-facilities-item--grow">
            <SVGIcon src={Icons.Compas} width={20} height={20} />
            <p>Manual</p>
          </div>          
          <div className="hotel-details__desc-facilities-item hotel-details__desc-facilities-item--grow">
            <SVGIcon src={Icons.AirConditioner} width={20} height={20} />
            <p>Air Conditioning</p>
          </div>          
          <button className="hotel-details__desc-facilities-more btn btn-lg btn-outline-success text-neutral-primary">See more fasilities</button>
        </div>
          
        </div>
        <div className="hotel-details__summary-item hotel-details__summary-item--row">          
          <div className="hotel-details__summary-item hotel-details__summary-item--borderless">
            <p className="hotel-details__summary-item-title">Included</p>
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Free cancellation up to 48 hours before pick-up</p>
            </div>          
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Theft Protection with $1,336 excess</p>
            </div>          
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Collision Damage Waiver with $1,336 deductible</p>
            </div>                              
          </div>
          <div className="hotel-details__summary-item hotel-details__summary-item--borderless">
            <p className="hotel-details__summary-item-title">Not Included</p>
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Entrance ticket to tourist attraction</p>
            </div>          
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Overtime</p>
            </div>          
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Entrance ticket to tourist attraction</p>
            </div>                              
            <div className="hotel-details__summary-disclaimer">
              <SVGIcon className="hotel-details__summary-disclaimer-icon" src={Icons.Check} width={20} height={20} />
              <p>Usage’s outside the main lease zone</p>
            </div>                              
          </div>          
        </div>
      </div>      
    </div>
  )
}

const CarDetailsGuestReview = () => {
  return (
    <div className="hotel-details__guest">
      <h4>Passengers Reviews</h4>
      <div className="hotel-details__guest-header">
        <div className="hotel-details__guest-header-rating">
          <div className="hotel-details__guest-header-chips">4.9</div>
          <p className="hotel-details__guest-header-overall">Good</p>
          <div className="hotel-details__guest-header-dots"></div>
          <p>255 reviews</p>          
        </div>
        <select className="hotel-details__guest-header-filter" name="filterSort" id="filterSort">
          <option value="highestRating">Sort : Highest Rating</option>
          <option value="newestRating">Sort : Newest Rating</option>
          <option value="popularRating">Sort : Popular Rating</option>
        </select>
      </div>
      <div className="hotel-details__guest-wrapper"> 
        <div className="hotel-details__guest-summary"> 
          <div className="hotel-details__guest-summary-item"> 
            <p>Value for money </p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{width: "92%"}}></div>
              </div>
              <p>4,6</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item"> 
            <p>Condition</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{width: "96%"}}></div>
              </div>
              <p>4,8</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item"> 
            <p>Cleanliness</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{width: "98%"}}></div>
              </div>
              <p>4,9</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item"> 
            <p>Facilities</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{width: "90%"}}></div>
              </div>
              <p>4,5</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item"> 
            <p>Comfort </p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{width: "88%"}}></div>
              </div>
              <p>4,6</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item"> 
            <p>Staff </p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{width: "98%"}}></div>
              </div>
              <p>4,9</p>
            </div>
          </div>
        </div>
        <div className="hotel-details__guest-content">
          <div className="hotel-details__guest-review">
            <div className="hotel-details__guest-review-guest">
              <BlurPlaceholderImage src={Images.Placeholder} className="hotel-details__guest-review-guest--profile" alt="Guest Profile" width={48} height={48} />              
              <div className="hotel-details__guest-review-guest--bio">
                <p className="hotel-details__guest-review-guest--name">Jerome Bell</p>
                <div className="hotel-details__guest-review-guest--location">
                  <SVGIcon src={Icons.countryFlagIndonesia} width={16} height={16} />
                  <p>Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="hotel-details__guest-review-content">
              <div className="hotel-details__guest-review-content--chips">4.5/5</div>
              <p>“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. “</p>
              <button className="hotel-details__guest-review-content--reaction">
                <SVGIcon src={Icons.ThumbsUp} width={16} height={16} />
                Is this review helpful?
              </button>
            </div>
          </div>
          <div className="hotel-details__guest-review">
            <div className="hotel-details__guest-review-guest">
              <BlurPlaceholderImage src={Images.Placeholder} className="hotel-details__guest-review-guest--profile" alt="Guest Profile" width={48} height={48} />              
              <div className="hotel-details__guest-review-guest--bio">
                <p className="hotel-details__guest-review-guest--name">Marvin McKinney</p>
                <div className="hotel-details__guest-review-guest--location">
                  <SVGIcon src={Icons.countryFlagIndonesia} width={16} height={16} />
                  <p>Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="hotel-details__guest-review-content">
              <div className="hotel-details__guest-review-content--chips">4.5/5</div>
              <p>“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. “</p>
              <button className="hotel-details__guest-review-content--reaction">
                <SVGIcon src={Icons.ThumbsUp} width={16} height={16} />
                Is this review helpful?
              </button>
            </div>
          </div>
          <div className="hotel-details__guest-review">
            <div className="hotel-details__guest-review-guest">
              <BlurPlaceholderImage src={Images.Placeholder} className="hotel-details__guest-review-guest--profile" alt="Guest Profile" width={48} height={48} />              
              <div className="hotel-details__guest-review-guest--bio">
                <p className="hotel-details__guest-review-guest--name">Darlene Robertson</p>
                <div className="hotel-details__guest-review-guest--location">
                  <SVGIcon src={Icons.countryFlagIndonesia} width={16} height={16} />
                  <p>Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="hotel-details__guest-review-content">
              <div className="hotel-details__guest-review-content--chips">4.5/5</div>
              <p>“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. “</p>
              <button className="hotel-details__guest-review-content--reaction">
                <SVGIcon src={Icons.ThumbsUp} width={16} height={16} />
                Is this review helpful?
              </button>
            </div>
          </div>
          <div className="hotel-details__guest-review">
            <div className="hotel-details__guest-review-guest">
              <BlurPlaceholderImage src={Images.Placeholder} className="hotel-details__guest-review-guest--profile" alt="Guest Profile" width={48} height={48} />              
              <div className="hotel-details__guest-review-guest--bio">
                <p className="hotel-details__guest-review-guest--name">Cameron Williamson</p>
                <div className="hotel-details__guest-review-guest--location">
                  <SVGIcon src={Icons.countryFlagIndonesia} width={16} height={16} />
                  <p>Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="hotel-details__guest-review-content">
              <div className="hotel-details__guest-review-content--chips">4.5/5</div>
              <p>“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. “</p>
              <button className="hotel-details__guest-review-content--reaction">
                <SVGIcon src={Icons.ThumbsUp} width={16} height={16} />
                Is this review helpful?
              </button>
            </div>
          </div>
          <div className="hotel-details__guest-review">
            <div className="hotel-details__guest-review-guest">
              <BlurPlaceholderImage src={Images.Placeholder} className="hotel-details__guest-review-guest--profile" alt="Guest Profile" width={48} height={48} />              
              <div className="hotel-details__guest-review-guest--bio">
                <p className="hotel-details__guest-review-guest--name">Arlene McCoy</p>
                <div className="hotel-details__guest-review-guest--location">
                  <SVGIcon src={Icons.countryFlagIndonesia} width={16} height={16} />
                  <p>Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="hotel-details__guest-review-content">
              <div className="hotel-details__guest-review-content--chips">4.5/5</div>
              <p>“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. “</p>
              <button className="hotel-details__guest-review-content--reaction">
                <SVGIcon src={Icons.ThumbsUp} width={16} height={16} />
                Is this review helpful?
              </button>
            </div>
          </div>
          <div className="hotel-details__guest-pagination">
            <div className="pagination">
              <button type="button" className="pagination__button pagination__button--arrow">
                <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
              </button>
              <button type="button" className="pagination__button active">1</button>
              <button type="button" className="pagination__button">2</button>
              <button type="button" className="pagination__button">3</button>
              <button type="button" className="pagination__button">...</button>
              <button type="button" className="pagination__button">12</button>
              <button type="button" className="pagination__button pagination__button--arrow">
                <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
              </button>
            </div>
          </div>
        </div>        
      </div>
    </div>
  )
}

const CarDetailsImportantInfo = () => {
  return (
    <div className="hotel-details__information">
      <h4>Important Information</h4>
      <div className="hotel-details__information-wrapper">              
        <div className="hotel-details__information-content">
          <p className="hotel-details__information-content-title">Requirements</p>
          <div className="hotel-details__information-content-details">            
            <div className="hotel-details__information-content-desc">
              <div>
                <p className="mb-2">When you pick the car up, you'll need:</p>
                <ul className="hotel-details__information-content-list">
                  <li>Passport or national ID card</li>
                  <li>Driving licence</li>
                  <li>Credit or debit card</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="hotel-details__information-content">
          <p className="hotel-details__information-content-title">Security Deposit</p>
          <div className="hotel-details__information-content-details">            
            <div className="hotel-details__information-content-desc">              
              <ul>
                <li>At pick-up, the main driver will leave a refundable security deposit of <b>US$ 300.00</b> on their credit or debit card.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="hotel-details__information-content">
          <p className="hotel-details__information-content-title">Damage Excess</p>
          <div className="hotel-details__information-content-details">            
            <div className="hotel-details__information-content-desc">
              <div>                
                <ul className="hotel-details__information-content-list">
                  <li>If the car’s bodywork was damaged during your rental, you wouldn't pay anything at all towards repairs.</li>
                  <li>
                    This cover is only valid if you stick to the terms of the rental agreement. It doesn't cover other parts of 
                    the car (e.g. windows, wheels, interior or undercarriage), or charges (e.g. for towing or off-road time), 
                    or anything in the car (e.g. child seats, GPS devices or personal belongings).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="hotel-details__information-content">
          <p className="hotel-details__information-content-title">Fuel Policy</p>
          <div className="hotel-details__information-content-details">            
            <div className="hotel-details__information-content-desc">              
              <ul>
                <li>
                  When you pick your car up, the fuel tank will be full or partly full. 
                  You will leave a deposit to cover the cost of the fuel: the counter staff 
                  will block this money on your credit card. Just before you return your car, 
                  please replace the fuel you’ve used.
                </li>
              </ul>
            </div>
          </div>
        </div>   
        <div className="hotel-details__information-content">
          <p className="hotel-details__information-content-title">Mileage</p>
          <div className="hotel-details__information-content-details">            
            <div className="hotel-details__information-content-desc">              
              <ul>
                <li>Your rental includes unlimited free kilometre.</li>
              </ul>
            </div>
          </div>
        </div>   
        <Link href="#" className="hotel-details__information-link">Show more information</Link>
      </div>
    </div>
  )
}

const ConfirmModal = () => {
  const router = useRouter()

  return(
    <>
      <div className="modal fade" id="confirmationModal" tabIndex={-1} aria-labelledby="confirmationModalLabel" aria-hidden="true">
        <div className="modal-dialog admin-partner__modal">
          <div className="modal-content admin-partner__modal-body">
            <div className="admin-partner__modal-content">
              <div className="admin-partner__modal-image">
                <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
              </div>
              <div className="admin-partner__modal-text">
                <h3>Approve Items</h3>
                <p className="admin-partner__modal-desc">Do you really want to agree to this item? Changes made cannot be changed again</p>
              </div>
            </div>
            <div className="admin-partner__modal-footer">
              <button data-bs-dismiss="modal" className="btn btn-lg btn-outline-primary admin-partner__modal-button">Cancel</button>
              <a type='button' onClick={() => router.push('/admin-partner/hotel/done/')} className="btn btn-lg btn-success admin-partner__modal-button" data-bs-dismiss="modal">Request a refund</a>
            </div>            
          </div>
        </div>
      </div>
    </>
  )
}

interface BookingListProps {
  id: string,
  type: string,
  pickupDate: string,
  pickupLocation: string,
  dropoffDate: string,    
  dropoffLocation: string,    
  status: string,
  linkURL: string,
}
const BookingList = (props: BookingListProps) => {
  const { id, type, pickupDate, pickupLocation, dropoffDate, dropoffLocation, status,linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="admin-partner__table-list">
      <td>{id}</td>
      <td className="admin-partner__table-list--truncate">{type}</td>
      <td className="admin-partner__table-list--truncate">
        <div className="admin-partner__table-list--col">
          <p>{pickupLocation}</p>
          <p className="admin-partner__table-list--col-desc">{pickupDate}</p>
        </div>
      </td>
      <td className="admin-partner__table-list--truncate">
        <div>
          <p>{dropoffLocation}</p>
          <p className="admin-partner__table-list--col-desc">{dropoffDate}</p>
        </div>
      </td>      
      <td>
        <div className="admin-partner__table-status admin-partner__table-status--ongoing">Ongoing</div>        
      </td>      
      <td>                        
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-partner__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>          
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={`/admin/partner/car/details?status=${status}`} className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-partner__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-partner__dropdown-menu-option-delete">
                  <SVGIcon src={Icons.Trash} width={20} height={20} className="" />
                  <p>Delete</p>
                </div>
              </Link>
            </div>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}

export async function getStaticPaths() {
  return {
    paths: [{ params: { id: 'details' } }],
    fallback: false
  }
}

export async function getStaticProps(context) {
  return {
    props: {
      id: context.params.id
    },
  }
}

export default PartnerCarDetail