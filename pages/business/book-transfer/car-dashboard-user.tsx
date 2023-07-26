import Layout from '@/components/layout'
import React from 'react'
import ReactDOM from 'react-dom';
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import DropdownMenu from "@/components/elements/dropdownMenu"
import { useState } from "react"
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { Chart as ChartJS, ScriptableContext, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend} from "chart.js";
import { Chart, Line } from "react-chartjs-2"

export default function DashboardUser() {
  return (
    <Layout>
        <div className="car-dashboard">
          <Navbar showHelp={false}  hideAuthButtons={true}/>
          <div className="container">
            <div className='car-dashboard__content-container'>
              <NotificationDashboard />
              <CarDashboardUser />
              <DashboardTable />
            </div>
          </div>
        </div>
    </Layout>
  )
};

const NotificationDashboard: React.FC = () => {

  const [showNotification, setShowNotification] = useState(true);

  const handleClose = () => {
    setShowNotification(false);
  };

  return(
    <>
      {showNotification && (
        <div className="notification" 
        style={showNotification ? 
        { border: '1px solid #C2C8ED', 
        padding: '1.875rem 1.5rem', 
        backgroundColor: '#F8F8FD', 
        borderRadius: '12px', 
        marginBottom: '1.25rem'} : {}}>
          <div className="car-dashboard__notification-content">
            <div className="car-dashboard__notification-content--left">
              <SVGIcon src={Icons.InfoBlue} width={48} height={48} color="#475BCA" />
              <div className="car-dashboard__notification-text">
                <p className="car-dashboard__notification-title">New Reservation</p>
                <p className="car-dashboard__notification-caption">You have a new booking, please check it to know more details</p>
              </div>
            </div>
            <div onClick={handleClose} className='closeButton'>
              <SVGIcon src={Icons.CloseIcon} width={11} height={11} color="#1B1B1BF5"/>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

const CarDashboardUser = () => {
  return(
    <Layout>
      <form >
        <div className="car-dashboard__content-form">
          <div className="car-dashboard__content-user">
            <div className="car-dashboard__user-title">
              <SVGIcon src={Icons.DashoardUserIcon} width={48} height={48}/>
              <div className="car-dashboard__content-text">
                <h4 className="car-dashboard__title-caption">Big Makkah Hotel</h4>
                <p className="car-dashboard__content-caption">#10292827</p>
              </div>
            </div>
            <button className="goform-live">
              <p className="car-dashboard__content-button">See Live</p>
              <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" />
            </button>
          </div>
        </div>
        <div className="car-dashboard__content-form">
          <div className="car-dashboard__content row">
            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="car-dashboard__content-statistic">
                <div className="car-dashboard__statistic-wrapper">
                  <div className="car-dashboard__content-progress">
                    <div className="car-dashboard__progress-title">
                      <p className="car-dashboard__content-caption-title">Available Car</p>
                    </div>
                    <div className="car-dashboard__progress-wrapper">
                      <div className="car-dashboard__progress-card">
                        <div className="car-dashboard__progress-content">
                          <p className="car-dashboard__caption-content">Office</p>
                          <div className="progress-circular" data-percentage="75">
                            <span className="progress-left">
                              <span className="progress-bar"></span>
                            </span>
                            <span className="progress-right">
                              <span className="progress-bar"></span>
                            </span>
                            <div className="progress-value">
                              <div>
                                <h5>3</h5><span>/4</span>
                              </div>
                            </div>
                          </div> 
                        </div>
                      </div>
                      <div className="car-dashboard__progress-card">
                        <div className="car-dashboard__progress-content">
                          <p className="car-dashboard__caption-content">Group</p>
                          <div className="progress-circular" data-percentage="75">
                            <span className="progress-left">
                              <span className="progress-bar"></span>
                            </span>
                            <span className="progress-right">
                              <span className="progress-bar"></span>
                            </span>
                            <div className="progress-value">
                              <div>
                                <h5>3</h5><span>/4</span>
                              </div>
                            </div>
                          </div> 
                        </div>               
                      </div>                   
                    </div>
                  </div>
                  <div className="car-dashboard__content-progress">
                    <div className="car-dashboard__progress-title">
                      <p className="car-dashboard__content-caption-title">Reservation Status</p>
                      <Link href={"/business/book-transfer/reservation"} className="goform-live goform-live--borderless">
                        <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                        <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                      </Link>
                    </div>
                    <div className="car-dashboard__progress-wrapper">
                      <div className="car-dashboard__progress-card">
                        <div className="car-dashboard__reservation-content">
                          <p className="car-dashboard__caption-reservation">Today</p>
                          <h5 className="car-dashboard__reservation-status">5</h5>
                        </div>
                      </div>
                      <div className="car-dashboard__progress-card">
                        <div className="car-dashboard__reservation-content">
                          <p className="car-dashboard__caption-reservation">Tomorow</p>
                          <h5 className="car-dashboard__reservation-status">5</h5>
                        </div>               
                      </div>                   
                    </div>
                  </div>
                </div>
                <div className="car-dashboard__chart-wrapper">
                  <h5>Order Overview</h5>
                  <div style={{ height: 278 }}>
                    <Line options={options} data={getChartData()} height={278} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="car-dashboard__feedback">
                <p className="car-dashboard__user-title">Customer Feedback</p>
                <div className="car-dashboard__feedback-card">
                  <div className="car-dashboard__card-content">
                    <div className="car-dashboard__feedback-card--left">
                      <div className="car-dashboard__content-wrapper">
                        <SVGIcon src={Icons.Star} width={24} height={24} color="#EECA32" />
                        <div className="car-dashboard__feedback-rating">
                          <h5 className="car-dashboard__rating-active">4.5</h5>
                          <p className='car-dashboard__rating-default'>/5.0</p>
                        </div>
                      </div>
                      <p className="car-dashboard__user-caption">Base on 10 Customer review</p>
                    </div>
                    <button className="goform-live goform-live--borderless">
                      <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                      <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                    </button>
                  </div>
                </div>
                <p className="car-dashboard__user-title">Quick Menu</p>
                <div className="car-dashboard__card-menu">
                  <div className="car-dashboard__card-content">
                    <div className="car-dashboard__card-menu--left">
                      <SVGIcon src={Icons.Car} width={20} height={20} color="#1CB78D"/>
                      <p className="car-dashboard__card-menu-title">My Fleet</p>
                    </div>
                    <button className="goform-live goform-live--borderless">
                      <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                      <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                    </button>
                  </div>
                </div>
                <div className="car-dashboard__card-menu">
                  <div className="car-dashboard__card-content">
                    <div className="car-dashboard__card-menu--left">
                      <SVGIcon src={Icons.MapPin} width={20} height={20} color="#1CB78D"/>
                      <p className="car-dashboard__card-menu-title">Location Management</p>
                    </div>
                    <Link href={"/business/book-transfer/locationmanagement"} className="goform-live goform-live--borderless">
                      <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                      <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                    </Link>
                  </div>
                </div>
                <div className="car-dashboard__card-menu">
                  <div className="car-dashboard__card-content">
                    <div className="car-dashboard__card-menu--left">
                      <SVGIcon src={Icons.UserThree} width={20} height={20} color="#1CB78D"/>
                      <p className="car-dashboard__card-menu-title">User Management</p>
                    </div>
                    <Link href={"#"} className="goform-live goform-live--borderless">
                      <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                      <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                    </Link>
                  </div>
                </div>
                <div className="car-dashboard__card-menu">
                  <div className="car-dashboard__card-content">
                    <div className="car-dashboard__card-menu--left">
                      <SVGIcon src={Icons.ChartPie} width={20} height={20} color="#1CB78D"/>
                      <p className="car-dashboard__card-menu-title">Allocation</p>
                    </div>
                    <Link href={"/business/book-transfer/all-allocation"} className="goform-live goform-live--borderless">
                      <p className="car-dashboard__content-button car-dashboard__content-button--green">See all</p>
                      <SVGIcon src={Icons.ArrowCircleRight} width={20} height={20} color="#1CB78D" className='car-dashboard__svg-button'/>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form> 
    </Layout>
  )
}

ChartJS.register( CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend);
export const options = {  
  maintainAspectRatio: false,  
  responsive: true,
  scales: {
    x: {
      grid: {display: false}
    },
    y:{
      ticks: {stepSize: 100}
    }
  },
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: { enabled: false },    
  }
};
const getChartData = () => {  
  return{
    labels : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        fill: true,
        label: "Sales",
        // data: [350, 150, 320, 240, 100, 250, 50, 290, 310, 190, 110, 290],
        data: [0, 150, 80, 300],
        borderColor: '#1CB78D',       
        borderWidth: 1, 
        backgroundColor: (context: ScriptableContext<"line">) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0.21, "rgba(28, 183, 141, 0.4)");
          gradient.addColorStop(0.84, "rgba(28, 183, 141, 0)");
          return gradient;
        },
        pointBackgroundColor: '#1CB78D',
        pointBorderWidth: 2,
        pointBorderColor: '#FFFFFF',
        pointRadius: 8,
        pointHoverRadius: 10
      },
    ],    
  }  
}

const DashboardTable = () => {
  const data = [
    { id: '11045211312', date: '7/Sept/2022', customer:'John Doe', car: 'Lexus RX 350', rentDate: 'Mon, Jan 4, 2022', rentTime: '10:05 AM ', returnDate: 'Mon, Jan 5, 2022', returnTime: '10:05 AM ', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', customer:'John Doe', car: 'Lexus RX 350', rentDate: 'Mon, Jan 4, 2022', rentTime: '10:05 AM ', returnDate: 'Mon, Jan 5, 2022', returnTime: '10:05 AM ', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', customer:'John Doe', car: 'Lexus RX 350', rentDate: 'Mon, Jan 4, 2022', rentTime: '10:05 AM ', returnDate: 'Mon, Jan 5, 2022', returnTime: '10:05 AM ', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', customer:'John Doe', car: 'Lexus RX 350', rentDate: 'Mon, Jan 4, 2022', rentTime: '10:05 AM ', returnDate: 'Mon, Jan 5, 2022', returnTime: '10:05 AM ', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', customer:'John Doe', car: 'Lexus RX 350', rentDate: 'Mon, Jan 4, 2022', rentTime: '10:05 AM ', returnDate: 'Mon, Jan 5, 2022', returnTime: '10:05 AM ', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', customer:'John Doe', car: 'Lexus RX 350', rentDate: 'Mon, Jan 4, 2022', rentTime: '10:05 AM ', returnDate: 'Mon, Jan 5, 2022', returnTime: '10:05 AM ', status: 'paid', total: '$120.00' },
  ]

  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const handleFilterToggle = () => {
    setShowFilterDropdown(!showFilterDropdown);
    setShowSortDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
  };

  const handleSortToggle = () => {
    setShowSortDropdown(!showSortDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
  };

  return(
    <div className="dashboard__data">
      <h5 className="car-dashboard__content-title">Recent Order</h5>
      <div className="car-dashboard__content-wrappers">
        <div className="admin-customer__header-search">
          <input type="text" className="form-control car-dashboard__input-search" placeholder="Search" />
          <SVGIcon src={Icons.Search} width={20} height={20}/>
        </div>
        <div className="car-dashboard__content-filter">
          <div className="custom-dropdown">
            <div onClick={handleFilterToggle} className="custom-dropdown-toggle">
              <SVGIcon src={Icons.Filter} width={20} height={20} />
              <div style={{ whiteSpace: "nowrap" }}>Filter</div>
              <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
            </div>
            {showFilterDropdown && (
              <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px'}}>                    
                <div className="custom-dropdown-menu__options">
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                    Today
                  </Link>
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                    This Week
                  </Link>                      
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                    This Month
                  </Link>                      
                </div>
              </div>
            )}
          </div>
          <div className="custom-dropdown">
              <div onClick={handleSortToggle} className="custom-dropdown-toggle">
                <SVGIcon src={Icons.Filter} width={20} height={20} />
                  <div style={{ whiteSpace: "nowrap" }}>Sort by</div>
                <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
              </div>
              {showSortDropdown && (
                <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px'}}>                    
                  <div className="custom-dropdown-menu__options">
                    <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                      Id
                    </Link>
                    <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                      Date
                    </Link>                      
                    <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                      Customer
                    </Link>                      
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
      <div className="table-responsive">
        <table className="dashboard__data-table table">
          <thead>
            <tr className="dashboard__data-list">
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Car</th>
              <th>Rent</th>
              <th>Return</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
          {data.map((d, index) => (
            <tr key={index} className="dashboard__data-list">
              <td>{d.id}</td>
              <td>{d.date}</td>
              <td>{d.customer}</td>
              <td>{d.car}</td>
              <td>
                {d.rentDate}
                <br/>{d.rentTime}
              </td>
              <td>
                {d.returnDate}
                <br/>{d.returnTime}
              </td>
              <td><Link href="#" className="dashboard__data-link">See Details</Link></td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
        
