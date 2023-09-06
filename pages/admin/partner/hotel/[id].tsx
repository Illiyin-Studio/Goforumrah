import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import { callAPI } from '@/lib/axiosHelper'
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { Images } from "@/types/enums"
import profilePlaceholder from '@/assets/images/default_profile_64x64.png'
import hotelImagery1 from '@/assets/images/hotel_details_imagery_1.png'
import hotelImagery2 from '@/assets/images/hotel_details_imagery_2.png'
import hotelImagery3 from '@/assets/images/hotel_details_imagery_3.png'
import hotelImagery4 from '@/assets/images/hotel_details_imagery_4.png'
import hotelImagery5 from '@/assets/images/hotel_details_imagery_5.png'
import BannerInfo from '@/components/pages/home/bannerInfo'
import placeholder from '@/public/images/placeholder.svg'
import { useSession } from 'next-auth/react'
import DropdownMenu from "@/components/elements/dropdownMenu"

import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Filler, Legend, ScriptableContext} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register( ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Filler, Legend);

interface HotelDataProps{
  hotelData ?: any;
  hotel ?: any;
  monthly_overview ?: any;
}

const PartnerHotelDetail = (props) => {  
  const [isStatusApprove, setisStatusApprove] = useState(true)
  const router = useRouter()
  const { id } = router.query;
  const id_hotel  = props.id ?? id;
  
  //Retrive Data from API
  const [hotelData, setHotelData] = useState(null);
  const [hotelLoading, setHotelLoading] = useState(true);
  const [hotelError, setHotelError] = useState(null);

  
  useEffect(() => {
    if(!id_hotel) return
  
    // Check if personalData or hotelData is already available
    if (hotelData) return;

    const fetchHotelData = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/admin-hotel-business/hotel-details','POST',{ id_hotel: id_hotel },true);
        setHotelData(data);
        setHotelLoading(false);
      } catch (error) {
        setHotelError(error);
        setHotelLoading(false);
      }
    };

    fetchHotelData();
  }, [id_hotel]);
  

  if (hotelLoading) {
    return <div>Loading...</div>;
  }

  if (hotelError) {
    return <div>Error Fetching Data</div>;
  }
  
  console.log("data : ", hotelData)

  return (
    <Layout>      
      <AdminLayout pageTitle="Hotel Details" enableBack={true}>
        <div className="admin-partner__detail">      
          <div className="container">
            <PartnerHotelDetailContent hotelData={hotelData} />
          </div>
        </div>
      </AdminLayout>
      <ConfirmModal />
    </Layout>
  )
}

const PartnerHotelDetailContent = (props: HotelDataProps) => {
  const tabs = {
    'Overview': '',
    'Location': '',
    'Room': '',
    'Facilities': '',
    'Reviews': '',
    'More Information': '',
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const hotelStatus = ['Need Review', 'Active', 'Not Active', 'Declined'];
  const hotel = props.hotelData.hotel;
  const allData = props;
  const monthly_overview = props.hotelData.monthly_overview;

  return(
    <div className="admin-partner__detail-content">
      <div className="admin-partner__detail-split">
        <div className="admin-partner__detail-hotel">
          <BlurPlaceholderImage src={hotel.hotel_photo[0]?.photo || placeholder} className="admin-partner__detail-hotel__image" alt="Trending City" width={200} height={193} />
          <div className="admin-partner__detail-hotel__content">
            <div className="admin-partner__detail-hotel__row admin-partner__detail-hotel__content-code">
              <p className="admin-partner__detail-hotel__content-code--text">#{hotel?.id_hotel}</p> 
              <div className="admin-partner__detail-hotel__content-code--divider"></div>
              <p className="admin-partner__detail-hotel__content-code--text">
                Since {hotel.created_at && new Date(hotel.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/(\d+)(st|nd|rd|th)/, '$1')}
              </p> 
            </div>
            <h5 className="admin-partner__detail-hotel__name">{hotel?.property_name}</h5>
            <div className="admin-partner__detail-hotel__row">
              <div className="admin-partner__detail-hotel__col">
                <p className="admin-partner__detail-hotel__content-label">Status</p>
                <div className={`admin-partner__detail-content__header-chips admin-partner__detail-content__header-chips--review`}>{hotelStatus[hotel?.status]}</div>
              </div>
              <div className="admin-partner__detail-hotel__col">
                <p className="admin-partner__detail-hotel__content-label">Star Rating</p>     
                <div className="admin-partner__detail-hotel__content-inner">
                  <SVGIcon src={Icons.Star} width={16} height={16} className="" color="#EECA32"/>   
                  <p className="admin-partner__detail-hotel__content-text">{hotel?.star_rating}</p>
                </div>           
              </div>
              <div className="admin-partner__detail-hotel__col">
                <p className="admin-partner__detail-hotel__content-label">Last active</p>     
                <div className="admin-partner__detail-hotel__content-inner">
                  <SVGIcon src={Icons.CircleTime} width={16} height={16} className="admin-partner__detail-hotel__content-text" />   
                  <p className="admin-partner__detail-hotel__content-text">{hotel?.last_active}</p>
                </div>           
              </div>
            </div>
            <div className="admin-partner__detail-hotel__row">
              <Link href="/admin/partner/hotel/edit" className="btn btn-sm btn-success admin-partner__detail-hotel__content-buttons">Edit</Link>
              <Link href="/hotel-details" className="btn btn-sm btn-outline-success admin-partner__detail-hotel__content-buttons">Preview</Link>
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
            <HotelDetailsDescription hotelData={hotel} />
          </div>
        )}
        {(selectedTab === 'Location') && (
          <div className="admin-partner__detail-content__tab-content">
            <HotelDetailsLocation hotelData={hotel} />
          </div>
        )}
        {(selectedTab === 'Room') && (
          <div className="admin-partner__detail-content__tab-content">
            <HotelDetailsRoom hotelData={hotel} />          
          </div>
        )}
        {(selectedTab === 'Facilities') && (
          <div className="admin-partner__detail-content__tab-content">
            <HotelDetailsFacility hotelData={hotel} />
          </div>
        )}
        {(selectedTab === 'Reviews') && (
          <div className="admin-partner__detail-content__tab-content">
            <HotelDetailsGuestReview hotelData={hotel} />
          </div>
        )}    
        {(selectedTab === 'More Information') && (
          <div className="admin-partner__detail-content__tab-content">
            <HotelDetailsRoom hotelData={hotel} />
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
                  <p>{monthly_overview?.transaction}</p>
                  <SVGIcon src={Icons.Money} className="admin-partner__detail-hotel__monthly-box-icon" width={20} height={20} />
                </div>
              </div>
              <div className="admin-partner__detail-hotel__monthly-box">
                <p className="admin-partner__detail-hotel__monthly-box-label">New Booking</p>
                <div className="admin-partner__detail-hotel__monthly-box-content">
                  <p>{monthly_overview?.new_booking}</p>
                  <SVGIcon src={Icons.Plus} className="admin-partner__detail-hotel__monthly-box-icon" width={20} height={20} />
                </div>
              </div>
              <div className="admin-partner__detail-hotel__monthly-box">
                <p className="admin-partner__detail-hotel__monthly-box-label">Complete Booking</p>
                <div className="admin-partner__detail-hotel__monthly-box-content">
                  <p>{monthly_overview?.completed_booking}</p>
                  <SVGIcon src={Icons.BookingComplete} className="admin-partner__detail-hotel__monthly-box-icon" width={20} height={20} />
                </div>
              </div>
              <div className="admin-partner__detail-hotel__monthly-box">
                <p className="admin-partner__detail-hotel__monthly-box-label">Cancelled Booking</p>
                <div className="admin-partner__detail-hotel__monthly-box-content">
                  <p>{monthly_overview?.cancelled_booking}</p>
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
                <p className="admin-partner__detail-hotel__owner-detail--name">{hotel?.hotel_business?.firstname} {hotel?.hotel_business?.lastname}</p>
                <p className="admin-partner__detail-hotel__owner-detail--other">{hotel?.hotel_business?.email}</p>
                <p className="admin-partner__detail-hotel__owner-detail--other">{hotel?.hotel_business?.phone}</p>
              </div>
            </div>    
          </div>
      </div>
    </div>
  )
}

const HotelDetailsImagery = () => {
  return (
    <div className="hotel-details__imagery">
      <BlurPlaceholderImage src={hotelImagery1} alt="Trending City" width={644} height={468} />
      <div className="hotel-details__imagery-src">
        <BlurPlaceholderImage src={hotelImagery2} alt="Trending City" width={230} height={230} />
        <BlurPlaceholderImage src={hotelImagery3} alt="Trending City" width={230} height={230} />
        <BlurPlaceholderImage src={hotelImagery4} alt="Trending City" width={230} height={230} />
        <BlurPlaceholderImage src={hotelImagery5} alt="Trending City" width={230} height={230} />
      </div>
    </div>
  )
}

const HotelDetailsDescription = (props : HotelDataProps) => {
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  const [selectedFilter, setSelectedFilter] = useState(2); // Default filter: this month
  const hotel = props?.hotelData;
  const id_hotel = hotel?.id_hotel;
  
  //Retrive Data from API
  const [overviewRevenue, setOverviewRevenue] = useState(null);
  const [overviewRevenueLoading, setOverviewRevenueLoading] = useState(true);
  const [overviewRevenueError, setOverviewRevenueError] = useState(null);
  
  const options = {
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

  // Initial labels and data for the chart
  const [chartData, setChartData] = useState({
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Earnings",
        data: [180, 350, 340, 240, 100, 250, 50, 290, 310, 190, 110, 290],
        backgroundColor: "#1CB78D",
        barThickness: 6,
      },
      {
        label: "Booking",
        data: [100, 310, 240, 140, 370, 120, 220, 350, 160, 180, 330, 70],
        backgroundColor: "#8DDBC6",
        barThickness: 6,
      },
    ],
  });

  const payload = {
    id_hotel: id_hotel,
    filter: 2 //filter (1 = this week, 2 = this month, 3 = this year) default = 2.
  }; 

  
  useEffect(() => {
    if(!id_hotel) return
    // Check if personalData or OverviewRevenue is already available
    if (overviewRevenue) return;

    const fetchOverviewRevenue = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/admin-hotel-business/overview-revenue','POST', payload,true);
        
        // Update chart data based on fetched data
        const updatedChartData = {
          labels: data.map((item) => item.label), // Update labels based on fetched data
          datasets: [
            {
              label: "Earnings",
              data: data.map((item) => item.revenue), // Update data based on fetched data
              backgroundColor: "#1CB78D",
              barThickness: 6,
            },
            {
              label: "Booking",
              data: data.map((item) => item.revenue), // Update data based on fetched data
              backgroundColor: "#8DDBC6",
              barThickness: 6,
            },
          ],
        };

        setChartData(updatedChartData);
        setOverviewRevenue(data);
        setOverviewRevenueLoading(false);
      } catch (error) {
        setOverviewRevenueError(error);
        setOverviewRevenueLoading(false);
      }
    };

    fetchOverviewRevenue();
  }, [id_hotel]);
  

  if (overviewRevenueLoading) {
    return <div>Loading...</div>;
  }

  if (overviewRevenueError) {
    return <div>Error Fetching Data</div>;
  }

  
  const handleFilterChange = (filterValue) => {
    setSelectedFilter(filterValue);

    // Refetch data with the new filter value
    const newPayload = {
      id_hotel: id_hotel,
      filter: filterValue,
    };

    const fetchOverviewRevenue = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/admin-hotel-business/overview-revenue', 'POST', newPayload, true);

        // Update chart data based on fetched data
        const updatedChartData = {
          labels: data.map((item) => item.label), // Update labels based on fetched data
          datasets: [
            {
              label: "Earnings",
              data: data.map((item) => item.revenue), // Update data based on fetched data
              backgroundColor: "#1CB78D",
              barThickness: 6,
            },
            {
              label: "Booking",
              data: data.map((item) => item.booking), // Update data based on fetched data
              backgroundColor: "#8DDBC6",
              barThickness: 6,
            },
          ],
        };

        setChartData(updatedChartData);
        setOverviewRevenue(data);
        setOverviewRevenueLoading(false);
      } catch (error) {
        setOverviewRevenueError(error);
        setOverviewRevenueLoading(false);
      }
    };

    fetchOverviewRevenue();
  };
  return (
    <div className="hotel-details__information admin-partner__detail-content__inner">
    <div className="hotel-details__information-header">
      <h4>Total Revenue</h4>
      <div className="custom-dropdown">
        <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
          <SVGIcon src={Icons.Filter} width={20} height={20} />
          <div style={{ whiteSpace: "nowrap" }}>
            {selectedFilter === 1
              ? 'This Week'
              : selectedFilter === 2
              ? 'This Month'
              : 'This Year'}
          </div>
          <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
        </div>
        <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
          <div className="custom-dropdown-menu__options">
            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly" onClick={() => handleFilterChange(1)}>
              This Week
            </Link>
            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly" onClick={() => handleFilterChange(2)}>
              This Month
            </Link>
            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly" onClick={() => handleFilterChange(3)}>
              This Year
            </Link>
          </div>
        </DropdownMenu>
      </div>
    </div>
    <Bar options={options} data={chartData} />        
    </div>
  )
}

const HotelDetailsRoom = (props : HotelDataProps) => {
  return (
    <div className="hotel-details__room">
      <h4>Room</h4>
      <div className="hotel-details__room-wrapper">
        <BannerSection />
        <div className="hotel-details__room-item">
          <div className="hotel-details__room-item-preview">
            <BlurPlaceholderImage src={hotelImagery4} className="hotel-details__room-item-preview-image" alt="reviewer profile" width={265} height={265} />
            <div className="hotel-details__room-item-preview-title">
              <h5>Standard Room</h5>
            </div>
          </div>
          <div className="hotel-details__room-item-list">
            <div className="hotel-details__room-detail">
              <div className="hotel-details__room-detail-content">
                <div className="hotel-details__room-detail-title">
                  <p>Double or Twin Room</p>
                  <div className="hotel-details__room-detail-facilities">
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesDimension} width={20} height={20} />
                      <p>30m2</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesRestauran} width={20} height={20} />
                      <p>Breakfast 2 pax</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesWifi} width={20} height={20} />
                      <p>Free Wifi</p>
                    </div>
                  </div>
                </div>
                <div className="hotel-details__room-detail-content--separator"></div>
                <div className="hotel-details__room-detail-specification">
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Bed} width={20} height={20} />
                    <p>2 single beds</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.FacilitiesMoney} width={20} height={20} />
                    <p>Extra low price! (non-refundable)</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Users} width={20} height={20} />
                    <p>2 guests</p>
                  </div>
                </div>
              </div>
              <div className="hotel-details__room-detail-split">
                <div className="hotel-details__room-detail-split__price">
                  <h5>$ 350.00</h5>
                  <p className="hotel-details__room-detail-split__price-type">/ night</p>
                </div>
                <div className="hotel-details__room-detail-split__action">
                  <Link href='/booking/hotel/' className="btn btn-success">Book this Room</Link>
                  <Link href="#" className="hotel-details__room-detail-split__action-link">See room details</Link>
                </div>
              </div>
            </div>
            <div className="hotel-details__room-detail">
              <div className="hotel-details__room-detail-content">
                <div className="hotel-details__room-detail-title">
                  <p>Double or Twin Room, 4 Single Size Beds, City View</p>
                  <div className="hotel-details__room-detail-facilities">
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesDimension} width={20} height={20} />
                      <p>30m2</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesRestauran} width={20} height={20} />
                      <p>Breakfast 2 pax</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesWifi} width={20} height={20} />
                      <p>Free Wifi</p>
                    </div>
                  </div>
                </div>
                <div className="hotel-details__room-detail-content--separator"></div>
                <div className="hotel-details__room-detail-specification">
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Bed} width={20} height={20} />
                    <p>2 single beds</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.FacilitiesMoney} width={20} height={20} />
                    <p>Extra low price! (non-refundable)</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Users} width={20} height={20} />
                    <p>2 guests</p>
                  </div>
                </div>
              </div>
              <div className="hotel-details__room-detail-split">
                <div className="hotel-details__room-detail-split__price">
                  <h5>$ 350.00</h5>
                  <p className="hotel-details__room-detail-split__price-type">/ night</p>
                </div>
                <div className="hotel-details__room-detail-split__action">
                  <button className="btn btn-success">Book this Room</button>
                  <Link href="#" className="hotel-details__room-detail-split__action-link">See room details</Link>
                </div>
              </div>
            </div>
            <Link href="#" className="hotel-details__room-item-link">
              Show more room
              <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
            </Link>
          </div>
        </div>
        <div className="hotel-details__room-item">
          <div className="hotel-details__room-item-preview">
            <BlurPlaceholderImage src={hotelImagery4} className="hotel-details__room-item-preview-image" alt="reviewer profile" width={265} height={265} />
            <div className="hotel-details__room-item-preview-title">
              <h5>Standard Room</h5>
            </div>
          </div>
          <div className="hotel-details__room-item-list">
            <div className="hotel-details__room-detail">
              <div className="hotel-details__room-detail-content">
                <div className="hotel-details__room-detail-title">
                  <p>Double or Twin Room</p>
                  <div className="hotel-details__room-detail-facilities">
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesDimension} width={20} height={20} />
                      <p>30m2</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesRestauran} width={20} height={20} />
                      <p>Breakfast 2 pax</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesWifi} width={20} height={20} />
                      <p>Free Wifi</p>
                    </div>
                  </div>
                </div>
                <div className="hotel-details__room-detail-content--separator"></div>
                <div className="hotel-details__room-detail-specification">
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Bed} width={20} height={20} />
                    <p>2 single beds</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.FacilitiesMoney} width={20} height={20} />
                    <p>Extra low price! (non-refundable)</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Users} width={20} height={20} />
                    <p>2 guests</p>
                  </div>
                </div>
              </div>
              <div className="hotel-details__room-detail-split">
                <div className="hotel-details__room-detail-split__price">
                  <h5>$ 350.00</h5>
                  <p className="hotel-details__room-detail-split__price-type">/ night</p>
                </div>
                <div className="hotel-details__room-detail-split__action">
                  <button className="btn btn-success">Book this Room</button>
                  <Link href="#" className="hotel-details__room-detail-split__action-link">See room details</Link>
                </div>
              </div>
            </div>
            <div className="hotel-details__room-detail">
              <div className="hotel-details__room-detail-content">
                <div className="hotel-details__room-detail-title">
                  <p>Double or Twin Room, 4 Single Size Beds, City View</p>
                  <div className="hotel-details__room-detail-facilities">
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesDimension} width={20} height={20} />
                      <p>30m2</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesRestauran} width={20} height={20} />
                      <p>Breakfast 2 pax</p>
                    </div>
                    <div className="hotel-details__room-detail-facilities__dots"></div>
                    <div className="hotel-details__room-detail-facilities__item">
                      <SVGIcon src={Icons.FacilitiesWifi} width={20} height={20} />
                      <p>Free Wifi</p>
                    </div>
                  </div>
                </div>
                <div className="hotel-details__room-detail-content--separator"></div>
                <div className="hotel-details__room-detail-specification">
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Bed} width={20} height={20} />
                    <p>2 single beds</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.FacilitiesMoney} width={20} height={20} />
                    <p>Extra low price! (non-refundable)</p>
                  </div>
                  <div className="hotel-details__room-detail-facilities__item">
                    <SVGIcon src={Icons.Users} width={20} height={20} />
                    <p>2 guests</p>
                  </div>
                </div>
              </div>
              <div className="hotel-details__room-detail-split">
                <div className="hotel-details__room-detail-split__price">
                  <h5>$ 350.00</h5>
                  <p className="hotel-details__room-detail-split__price-type">/ night</p>
                </div>
                <div className="hotel-details__room-detail-split__action">
                  <button className="btn btn-success">Book this Room</button>
                  <Link href="#" className="hotel-details__room-detail-split__action-link">See room details</Link>
                </div>
              </div>
            </div>
            <Link href="#" className="hotel-details__room-item-link">
              Show more room
              <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

const HotelDetailsLocation = (props : HotelDataProps) => {
  const hotel = props?.hotelData;
  console.log("hotel detail location : ", hotel);
  return (
    <div className="hotel-details__location">
      <h4>Location</h4>
      <iframe src={`https://www.google.com/maps?q=${hotel?.property_name}&output=embed`} height="330" loading="lazy"></iframe>
      <div className="hotel-details__location-details">
        <div className="hotel-details__location-details-header">
          <p className="hotel-details__location-details-name">{hotel?.city}, {hotel?.country}</p>
          <div className="hotel-details__location-details-specific">
            <SVGIcon src={Icons.MapPin} width={24} height={24} className="hotel-details__location-details-specific--pin" />
            <p>{hotel?.street_address}</p>
          </div>
        </div>
        <Link href={`https://www.google.com/maps?q=${hotel?.property_name}`} target="_blank" className="btn btn-sm btn-success admin-partner__detail-hotel__content-buttons">Open in Google maps</Link>
      </div>
    </div>
  )
}

const HotelDetailsFacility = (props : HotelDataProps) => {
  return (
    <div className="hotel-details__facility">
      <h4>Amenities and Facilities</h4>
      <div className="hotel-details__facility-wrapper">
        <div className="hotel-details__facility-content">
          <p className="hotel-details__facility-content-title">Most Popular Amenities</p>
          <div className="hotel-details__facility-content-list hotel-details__facility-content-list--column hotel-details__facility-content-list--border">
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #1</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #2</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #3</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #4</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #1</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #2</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #3</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #4</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #1</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #2</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #3</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <SVGIcon src={Icons.Bed} width={20} height={20} />
              <p>Facility #4</p>
            </div>
          </div>
        </div>
        <div className="hotel-details__facility-content">
          <p className="hotel-details__facility-content-title">Public Facilities</p>
          <div className="hotel-details__facility-content-list hotel-details__facility-content-list--row hotel-details__facility-content-list--border">
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Air Conditioning</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Public WiFi</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Elevator/Lift</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Restaurant</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>ATM/Banking</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Designated smoking areas</p>
            </div>
          </div>
        </div>
        <div className="hotel-details__facility-content">
          <p className="hotel-details__facility-content-title">Hotel Services</p>
          <div className="hotel-details__facility-content-list hotel-details__facility-content-list--row hotel-details__facility-content-list--border">
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Safe-deposit box at front desk</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Luggage Storage</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Tours</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Wake-up service</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>24-hour Front Desk</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Laundry Service/Dry Cleaning</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Hotel Safe</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Concierge Services</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Doorman</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Currency Exchange</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>First Aid Kit</p>
            </div>
          </div>
        </div>
        <div className="hotel-details__facility-content">
          <p className="hotel-details__facility-content-title">Other Facilities</p>
          <div className="hotel-details__facility-content-list hotel-details__facility-content-list--row">
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Bar/Lounge</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Closet</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Car hire</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Parking onsite</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Carpeted Floors</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>Smoking Area</p>
            </div>
            <div className="hotel-details__facility-content-item">
              <div className="hotel-details__facility-content-item--dots"></div>
              <p>24-hour Security</p>
            </div>
          </div>
        </div>
        <Link href="#" className="hotel-details__facility-link">Show more facilities</Link>
      </div>
    </div>
  )
}

const HotelDetailsGuestReview = (props : HotelDataProps) => {
  return (
    <div className="hotel-details__guest">
      <h4>Guest Reviews</h4>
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
            <p>Location</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{ width: "92%" }}></div>
              </div>
              <p>4,6</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item">
            <p>Staff</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{ width: "96%" }}></div>
              </div>
              <p>4,8</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item">
            <p>Cleanliness</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{ width: "98%" }}></div>
              </div>
              <p>4,9</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item">
            <p>Comfort</p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{ width: "90%" }}></div>
              </div>
              <p>4,5</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item">
            <p>Value for money </p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{ width: "88%" }}></div>
              </div>
              <p>4,6</p>
            </div>
          </div>
          <div className="hotel-details__guest-summary-item">
            <p>Facilities </p>
            <div className="hotel-details__guest-summary-rate">
              <div className="hotel-details__guest-summary-bar">
                <div className="hotel-details__guest-summary-bar--filler" style={{ width: "98%" }}></div>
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

const BannerSection = () => {
  const bannerInfo =
  {
    title: '',
    description: 'Enjoy special discounts & other benefits! Log in or register now.',
    icon: Icons.Lamp,
    linkText: 'Login or register now',
    linkURL: '#'
  }

  return (
    <div className="">
      <BannerInfo {...bannerInfo} />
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

export default PartnerHotelDetail