import { useEffect, useContext, useState } from "react"
import AdminAuth from "./AdminAuth"
import StateContext from "@/components/context/StateContext"
import DispatchContext from '@/components/context/DispatchContext';
import Link from "next/link"
import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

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
export const dataPage = {
  labels,
  datasets: [
    {
      label: "Page View",
      data: [350, 150, 320, 240, 100, 250, 50, 290, 310, 190, 110, 290],
      backgroundColor: "#1CB78D",
      barThickness: 10
    },    
  ]
};

const Dashboard = () => {
  return (
    <Layout>
        <AdminLayout>
          <div className="container dashboard">
            <DashboardContent />
            <DashboardTable />
          </div>
        </AdminLayout>
    </Layout>
  )
}

const DashboardContent = () => {
  const tabs = {
    'Hotel': '',
    'Flight': '',
    'Car': '',
  }
  const [selectedTab, setSelectedTab] = useState<String>(Object.keys(tabs)[0])
  const { loggedIn } = useContext(StateContext);
  const dispatch = useContext(DispatchContext);

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    if (!userData) {
      dispatch({ type: 'LOGOUT' });
    }
  }, [dispatch]);

  if (loggedIn === undefined) {
    return <div>Loading...</div>; // Show loading state when the authentication status is still being determined
  }

  if (!loggedIn) {
    return <div>You are not logged in.</div>; // Show a message or redirect to a login page if the user is not logged in
  }

  return(
    <div className="dashboard__content">
      <div className="dashboard__content-split">
        <div className="dashboard__overview">
          <div className="dashboard__overview-header">
            <h5 className="dashboard__overview-header-title">Booking Overview</h5>
          </div>
          <div className="dashboard__overview-summary">
            <div className="dashboard__overview-summary__box">
              <div className="dashboard__overview-summary__box-content">
                <p className="dashboard__overview-summary__box-title">Earning Summary</p>
                <SVGIcon src={Icons.Money} width={20} height={20} />
              </div>
              <div className="dashboard__overview-summary__box-content">
                <p className="dashboard__overview-summary__box-data">$ 100</p>
                <div className="dashboard__overview-summary__box-recap dashboard__overview-summary__box-recap--up">
                  <p>20%</p>
                  <SVGIcon src={Icons.TrendUp} width={16} height={16} />
                </div>
              </div>
            </div>
            <div className="dashboard__overview-summary__box">
              <div className="dashboard__overview-summary__box-content">
                <p className="dashboard__overview-summary__box-title">Total Booking</p>
                <SVGIcon src={Icons.Book} width={20} height={20} />
              </div>
              <div className="dashboard__overview-summary__box-content">
                <p className="dashboard__overview-summary__box-data">$ 100</p>
                <div className="dashboard__overview-summary__box-recap dashboard__overview-summary__box-recap--down">
                  <p>20%</p>
                  <SVGIcon src={Icons.TrendDown} width={16} height={16} />
                </div>
              </div>
            </div>
            <div className="dashboard__overview-summary__box">
              <div className="dashboard__overview-summary__box-content">
                <p className="dashboard__overview-summary__box-title">Active User</p>
                <SVGIcon src={Icons.Group} width={20} height={20} />
              </div>
              <div className="dashboard__overview-summary__box-content">
                <p className="dashboard__overview-summary__box-data">120 User</p>
                <div className="dashboard__overview-summary__box-recap dashboard__overview-summary__box-recap--down">
                  <p>20%</p>
                  <SVGIcon src={Icons.TrendDown} width={16} height={16} />
                </div>
              </div>
            </div>
          </div>
          <Bar options={options} data={dataOverview} />
        </div>
        <div className="dashboard__overview">
          <div className="dashboard__overview-header">
            <h5 className="dashboard__overview-header-title">Booking Overview</h5>
          </div>
          <div className="dashboard__overview-page__number">
                <SVGIcon className="dashboard__overview-page__number-icon" src={Icons.Money} width={20} height={20} />
                <p className="dashboard__overview-page__number-text">Earning Summary</p>
              </div>
          <Bar options={options} data={dataPage} />
        </div>
      </div>
      <div className="dashboard__content-split">
        <div className="dashboard__calculate">
          <div className="dashboard__calculate-header">
            <h5>Calculate Monthly Report</h5>
            <button className="btn btn-sm">
              <SVGIcon src={Icons.More} width={16} height={16} />
            </button>
          </div>
          <div className="dashboard__calculate-tab">
            <div className="dashboard__calculate-tabs-menu">
              {Object.keys(tabs).map((tab, index) => (
                <button
                  key={index}
                  className={`btn ${ tab === selectedTab ? 'active' : ''}`}
                  onClick={() => setSelectedTab(tab)}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="dashboard__calculate-content">
              {(selectedTab === 'Hotel') && (
                <>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">Total Properties</p>
                    <div className="dashboard__calculate-box-content">
                      <p>100 Hotel</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Hotel} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">New Booking</p>
                    <div className="dashboard__calculate-box-content">
                      <p>5K</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Book} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">New customer</p>
                    <div className="dashboard__calculate-box-content">
                      <p>2K</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Group} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">Transaction</p>
                    <div className="dashboard__calculate-box-content">
                      <p>120 M</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.ChartBar} width={24} height={24} />
                    </div>
                  </div>
                </>
              )}
              {(selectedTab === 'Flight') && (
                <>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">Total Properties</p>
                    <div className="dashboard__calculate-box-content">
                      <p>44 Planes</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Flight} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">New Booking</p>
                    <div className="dashboard__calculate-box-content">
                      <p>2K</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Book} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">New customer</p>
                    <div className="dashboard__calculate-box-content">
                      <p>1.5K</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Group} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">Total Revenue</p>
                    <div className="dashboard__calculate-box-content">
                      <p>44 M</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Money} width={24} height={24} />
                    </div>
                  </div>
                </>
              )}
              {(selectedTab === 'Car') && (
                <>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">Total Properties</p>
                    <div className="dashboard__calculate-box-content">
                      <p>203 Cars</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Car} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">New Booking</p>
                    <div className="dashboard__calculate-box-content">
                      <p>899</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Book} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">New customer</p>
                    <div className="dashboard__calculate-box-content">
                      <p>1.1K</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Group} width={24} height={24} />
                    </div>
                  </div>
                  <div className="dashboard__calculate-box">
                    <p className="dashboard__calculate-title">Total Revenue</p>
                    <div className="dashboard__calculate-box-content">
                      <p>20K</p>
                      <SVGIcon className="dashboard__calculate-box-icon" src={Icons.Money} width={24} height={24} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="dashboard__customer">
          <div className="dashboard__customer-header">
            <h5>Calculate Monthly Report</h5>
            <button className="btn btn-sm">
              <SVGIcon src={Icons.More} width={16} height={16} />
            </button>
          </div>
          <div className="dashboard__customer-rating">
            <div className="dashboard__customer-rating-summary">
              <div className="dashboard__customer-rating-number">
                <h5>9.3<span className="dashboard__customer-rating-percentage">+ 21 %</span></h5>
              </div>
              <p className="dashboard__customer-rating-score">Performance score</p>
            </div>
            <div className="dashboard__customer-rating-progress">
              <div className="dashboard__customer-rating-legend dashboard__customer-rating-legend--carnelian"></div>
              <div className="dashboard__customer-rating-legend dashboard__customer-rating-legend--siena"></div>
              <div className="dashboard__customer-rating-legend dashboard__customer-rating-legend--yellow"></div>
              <div className="dashboard__customer-rating-legend dashboard__customer-rating-legend--lime"></div>
              <div className="dashboard__customer-rating-legend dashboard__customer-rating-legend--mantis"></div>
            </div>
            <div>
              <div className="dashboard__customer-desc">
                <div className="dashboard__customer-desc-dot dashboard__customer-rating-legend--carnelian"></div>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--name">Excellent</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--total">100 User</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--percentage">42%</p>
              </div>
              <div className="dashboard__customer-desc">
                <div className="dashboard__customer-desc-dot dashboard__customer-rating-legend--siena"></div>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--name">Very Good</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--total">100 User</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--percentage">42%</p>
              </div>
              <div className="dashboard__customer-desc">
                <div className="dashboard__customer-desc-dot dashboard__customer-rating-legend--yellow"></div>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--name">Good</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--total">100 User</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--percentage">42%</p>
              </div>
              <div className="dashboard__customer-desc">
                <div className="dashboard__customer-desc-dot dashboard__customer-rating-legend--lime"></div>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--name">Poor</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--total">100 User</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--percentage">42%</p>
              </div>
              <div className="dashboard__customer-desc">
                <div className="dashboard__customer-desc-dot dashboard__customer-rating-legend--mantis"></div>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--name">Very Poor</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--total">100 User</p>
                <p className="dashboard__customer-desc-text dashboard__customer-desc-text--percentage">42%</p>
              </div>

            </div>
          </div>
        </div>        
      </div>
    </div>
  )
}

const DashboardTable = () => {
  const data = [
    { id: '11045211312', date: '7/Sept/2022', name:'John Doe', address: 'Makkah, Saudi Arab', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', name:'John Doe', address: 'Makkah, Saudi Arab', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', name:'John Doe', address: 'Makkah, Saudi Arab', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', name:'John Doe', address: 'Makkah, Saudi Arab', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', name:'John Doe', address: 'Makkah, Saudi Arab', status: 'paid', total: '$120.00' },
    { id: '11045211312', date: '7/Sept/2022', name:'John Doe', address: 'Makkah, Saudi Arab', status: 'paid', total: '$120.00' },
  ]
  return(
    <div className="dashboard__data">
      <table className="dashboard__data-table">
        <thead>
          <tr className="dashboard__data-list">
            <th>Order ID</th>
            <th>Date</th>
            <th>Name</th>
            <th>Address</th>
            <th className="dashboard__data-list--center">Payment status</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
        {data.map((d, index) => (
          <tr key={index} className="dashboard__data-list">
            <td>{d.id}</td>
            <td>{d.date}</td>
            <td>{d.name}</td>
            <td>{d.address}</td>
            <td>
              {(d.status === "paid") && (
               <div className="dashboard__data-status dashboard__data-status--paid">paid</div>
              )}
            </td>
            <td>{d.total}</td>
            <td><Link href="#" className="dashboard__data-link">See Details</Link></td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminAuth(Dashboard);