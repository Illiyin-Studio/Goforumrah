import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import DropdownMenu from "@/components/elements/dropdownMenu"
import { Images } from "@/types/enums"
import { Chart as ChartJS, ScriptableContext, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend} from "chart.js";
import { Chart, Line } from "react-chartjs-2"
import type { ChartArea, ChartData } from "chart.js"


export default function PartnerHotelDetail() {    
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <PartnerHotelDetailHeader />
      <div className="admin-customer__detail">      
        <div className="container">
          <div className="admin-customer__detail-wrapper">
            <PartnerHotelDetailContent />
            <CustomerSalesOverview />
            <DashboardTable />
          </div>          
        </div>
      </div>      
    </Layout>
  )
}

const PartnerHotelDetailHeader = () => {
  return (
    <div className="admin-customer__detail-header">
      <div className="container">
        <div className="admin-customer__detail-header-row">
          <Link href="/admin/partner/hotel" className="admin-customer__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-customer__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Customer Details</h4>
          </Link>          
        </div>
      </div>
    </div>
  )
}

const PartnerHotelDetailContent = () => {  
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false)

  return(
    <div className="admin-customer__detail-content">
      <div className="admin-customer__detail-content__header">
        <div className="admin-customer__detail-content__header-text">
          <div className="admin-customer__detail-content__header-row">
            <h4>Devone lane</h4>
            <div className="admin-customer__detail-content__header-chips">Active</div>
          </div>
          <div className="admin-customer__detail-content__header-row">
            <p>#001</p>
            <div className="admin-customer__detail-content__header-row--divider"></div>
            <p>Joining date : 12 / 06 / 22</p>
          </div>          
        </div>        
        <div className="custom-dropdown" style={{marginLeft: 'auto'}}>
          <div onClick={() => setShowFilterDropdown(true)} className="custom-dropdown-toggle" style={{ border: 'none' }}>
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>
          <DropdownMenu show={showFilterDropdown} setShow={setShowFilterDropdown} className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -80, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/customer-details" className="admin-customer__detail-content__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                <SVGIcon src={Icons.Pencil} width={20} height={20} className="" />  
                Edit detail
              </Link>
              <Link href="#" className="admin-customer__detail-content__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                <SVGIcon src={Icons.Block} width={20} height={20} className="" />  
                Block
              </Link>                      
              <Link href="#" className="admin-customer__detail-content__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                <SVGIcon src={Icons.Trash} width={20} height={20} className="" />  
                Delete
              </Link>                      
            </div>
          </DropdownMenu>
        </div>
      </div>
      <div className="admin-customer__detail-content__divider"></div>
      <div className="admin-customer__detail-profile">
        <BlurPlaceholderImage className="admin-customer__detail-profile__picture" alt="profilePhoto" src={Images.Placeholder} width={180} height={180} />
        <div className="admin-customer__detail-profile__content">
          <div>
            <p className="admin-customer__detail-profile__content-label">Firstname</p>
            <p className="admin-customer__detail-profile__content-desc">Devon</p>
          </div>
          <div>
            <p className="admin-customer__detail-profile__content-label">Lastname</p>
            <p className="admin-customer__detail-profile__content-desc">Lane</p>
          </div>
          <div>
            <p className="admin-customer__detail-profile__content-label">Country</p>
            <p className="admin-customer__detail-profile__content-desc">Makkah, Saudi arab</p>
          </div>
          <div>
            <p className="admin-customer__detail-profile__content-label">Username</p>
            <p className="admin-customer__detail-profile__content-desc">@Devonlane</p>
          </div>
          <div>
            <p className="admin-customer__detail-profile__content-label">Email</p>
            <p className="admin-customer__detail-profile__content-desc">Devomelane@gmail.com</p>
          </div>
          <div>
            <p className="admin-customer__detail-profile__content-label">Phone Number</p>
            <p className="admin-customer__detail-profile__content-desc">+966 11123 4567</p>
          </div>
          <div>
            <p className="admin-customer__detail-profile__content-label">Address</p>
            <p className="admin-customer__detail-profile__content-desc">7781, Mecca 24331, Saudi Arabia</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const CustomerSalesOverview = () => {
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false)

  return (
    <div className="admin-customer__sales">
      <div className="admin-customer__sales-overview">
        <div className="admin-customer__sales-overview__header">
          <h5>Sales Overview</h5>
          <div className="custom-dropdown">
            <div onClick={() => setShowFilterDropdown(true)} className="custom-dropdown-toggle">
              <SVGIcon src={Icons.Filter} width={20} height={20} />
              <div style={{ whiteSpace: "nowrap" }}>This Month</div>
              <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
            </div>
            <DropdownMenu show={showFilterDropdown} setShow={setShowFilterDropdown} className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>                    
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
            </DropdownMenu>
          </div>
        </div>        
        <div style={{ height: 200 }}>
          <Line options={options} data={getChartData()} height={200} />        
        </div>
      </div>
      <div className="admin-customer__sales-split">
        <div className="admin-customer__sales-split__card">
          <p className="admin-customer__sales-split__properties">Customer Satisfaction</p>
          <div className="admin-customer__sales-split__content">
            <p className="admin-customer__sales-split__content-text">7.20 / 10.00</p>
            <SVGIcon src={Icons.StarOutline} width={20} height={20} className="admin-customer__sales-split__content-icon" />                            
          </div>
        </div>
        <div className="admin-customer__sales-split__card">
          <p className="admin-customer__sales-split__properties">Total Spent</p>
          <div className="admin-customer__sales-split__content">
            <p className="admin-customer__sales-split__content-text">$ 100</p>
            <SVGIcon src={Icons.ChartBar} width={20} height={20} className="admin-customer__sales-split__content-icon" />                            
          </div>
        </div>
        <div className="admin-customer__sales-split__card">
          <p className="admin-customer__sales-split__properties">Total Booking</p>
          <div className="admin-customer__sales-split__content">
            <p className="admin-customer__sales-split__content-text">209 Booking</p>
            <SVGIcon src={Icons.Book} width={20} height={20} className="admin-customer__sales-split__content-icon" />                            
          </div>
        </div>
      </div>
    </div>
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
        data: [100, 20, 280, 130, 400, 150],
        borderColor: '#1CB78D',       
        borderWidth: 2, 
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
    { id: '11045211312', type:'Hotel', name: 'Sheraton Makkah Hotel', date: '12 / 06 / 22', status: 'Complete', total: '$120.00' },
    { id: '11045211312', type:'Flight', name: 'Jakarta to Jeddah', date: '14 / 06 / 22', status: 'Complete', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Makkah Hotel', date: '22 / 06 / 22', status: 'Complete', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Madinnah Hotel', date: '30 / 06 / 22', status: 'Complete', total: '$120.00' },
    { id: '11045211312', type:'Flight', name: 'Jakarta to Madinnah', date: '08 / 06 / 22', status: 'Complete', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Makkah Hotel', date: '19 / 06 / 22', status: 'Complete', total: '$120.00' },
    
  ]
  return(
    <div className="admin-customer__data">
      <h5>Recent Booking</h5>
      <table className="admin-customer__data-table">
        <thead>
          <tr className="admin-customer__data-list">
            <th>No.</th>
            <th>Order ID</th>
            <th>Booking type</th>
            <th>Booking name</th>
            <th>Date</th>
            <th className="admin-customer__data-list--center">Booking Status</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
        {data.map((d, index) => (
          <tr key={index} className="admin-customer__data-list">
            <td>0{index+1}</td>
            <td>{d.id}</td>
            <td>{d.type}</td>
            <td>{d.name}</td>
            <td>{d.date}</td>
            <td>
              {(d.status === "Complete") && (
               <div className="admin-customer__data-status admin-customer__data-status--paid">Complete</div>
              )}
            </td>
            <td>{d.total}</td>
            <td><Link href="#" className="admin-customer__data-link">See Details</Link></td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  )
}