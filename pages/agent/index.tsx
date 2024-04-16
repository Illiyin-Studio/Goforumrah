import { useEffect, useState } from "react"
import Link from "next/link"
import Layout from "@/components/layout"
import AgentNavbar from "@/components/layout/agentNavbar"
import Footer from "@/components/layout/footer"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import { Chart as ChartJS, ArcElement, CategoryScale, Filler, Legend, LinearScale, LineElement, PointElement, Title, Tooltip, ScriptableContext } from "chart.js";
import { Doughnut, Line } from "react-chartjs-2"
import { callAPI } from "@/lib/axiosHelper"
import { useSession } from "next-auth/react"
import LoadingOverlay from "@/components/loadingOverlay"
import moment from "moment"

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Dashboard() {
  //get id_agent from session
  const { data: session, status } = useSession()
  const id_agent = (status === 'authenticated' || session ? Number(session.user.id) : null)

  // get year now
  const yearNow = new Date().getFullYear()

  const [summaryData, setSummaryData] = useState<any>(null)
  const [salesOverview, setSalesOverview] = useState<any>(null)
  const [allBookedType, setAllBookedType] = useState<any>(null)
  const [sideBookedType, setSideBookedType] = useState<any>(null)
  const [recentBooking, setRecentBooking] = useState<any>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [errorStatus, setErrorStatus] = useState<string>("")
  const [errorMsg, setErrorMsg] = useState<string>("")

  // console.log('summary data', summaryData);
  // console.log('sales overview', salesOverview);
  // console.log('all booked type', allBookedType);
  // console.log('side booked type', sideBookedType);
  // console.log('recent booking', recentBooking);

  useEffect(() => {
    if (!id_agent) return

    //fetch data summary
    const getSummaryData = async () => {
      try {
        const { data, error, ok, status } = await callAPI('/agent-home/summary', 'POST', { id_agent: id_agent }, true)

        if (ok && data) {
          setSummaryData(data)
          setLoading(false)
        }

        if (status === 400) {
          setErrorMsg(error)
          setErrorStatus(status.toString())
        }
      } catch (error) {
        console.log('error', error);
        setLoading(false)
      }
    }

    getSummaryData()
  }, [id_agent])

  useEffect(() => {
    if (!id_agent) return

    //fetch data sales overview
    const getSalesOverview = async () => {
      try {
        const { data, error, ok, status } = await callAPI('/agent-home/sales-overview', 'POST', { id_agent: id_agent, year: yearNow }, true)

        if (ok && data) {
          //set Line Chart Data
          const lineChartData = data

          console.log('line chart data', lineChartData)

          const labels = Object.keys(lineChartData)
          const dataEarnings = Object.values(lineChartData)

          const getChart = getChartData(labels, dataEarnings)

          setSalesOverview(getChart)
        }

        if (status === 400) {
          setErrorMsg(error)
          setErrorStatus(status.toString())
        }

      } catch (error) {
        console.log('error', error);
        setLoading(false)
      }
    }

    getSalesOverview()
  }, [id_agent])

  useEffect(() => {
    if (!id_agent) return

    //fetch data all booked type
    const getAllBookedType = async () => {
      try {
        const { data, error, ok, status } = await callAPI('/agent-home/booking-type', 'POST', { id_agent: id_agent, year: yearNow }, true)

        if (ok && data) {
          setSideBookedType(data)

          //set Doughnut Chart Data
          const pieChartData = data
          const getBook = getBookData(pieChartData)
          setAllBookedType(getBook)
          setLoading(false)
        }

        if (status === 400) {
          setErrorMsg(error)
          setErrorStatus(status.toString())
        }
      } catch (error) {
        console.log('error', error);
        setLoading(false)
      }
    }

    getAllBookedType()
  }, [id_agent])

  useEffect(() => {
    if (!id_agent) return

    //fetch data recent booking
    const getRecentBooking = async () => {
      try {
        const { data, error, ok, status } = await callAPI('/agent-home/booking-list', 'POST', { id_agent: id_agent }, true)

        if (ok && data) {
          setRecentBooking(data)
          setLoading(false)
        }

        if (status === 400) {
          setErrorMsg(error)
          setErrorStatus(status.toString())
        }
      } catch (error) {
        console.log('error', error);
        setLoading(false)
      }
    }

    getRecentBooking()
  }, [id_agent])

  //Function to remove class modal-backdrop fade show when component is mounted
  useEffect(() => {
    const modalBackdrop = document.querySelector('.modal-backdrop');

    const timer = setTimeout(() => {
      if (modalBackdrop) modalBackdrop.classList.remove('modal-backdrop');
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Layout>
      <AgentNavbar />
      <div className="agent-dashboard">
        <div className="container">
          {loading ? (
            <LoadingOverlay title={errorStatus} subtitle={errorMsg} />
          ) : (
            <>
              <div className="agent-dashboard__wrapper">
                <AgentSummary dataSummary={summaryData} />
                <DashboardContent
                  dataChart={salesOverview}
                  dataDoughnut={allBookedType}
                  sideDoughnut={sideBookedType}
                />
                <DashboardTable bookingData={recentBooking} />
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </Layout>
  )
}

const AgentSummary = ({ dataSummary }) => {
  return (
    <div className="agent-dashboard__summary">
      <div className="agent-dashboard__summary-box">
        <div className="agent-dashboard__summary-row">
          <p className="agent-dashboard__summary-header-text">Total Transaction </p>
          <SVGIcon src={Icons.Money} width={20} height={20} className="agent-dashboard__summary-header-icon" />
        </div>
        <div className="agent-dashboard__summary-row">
          <p className="agent-dashboard__summary-content-value">$ {dataSummary?.total_transaction}</p>
          <div className="agent-dashboard__summary-content-recap agent-dashboard__summary-content-recap--success">
            {/* <p className="agent-dashboard__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="agent-dashboard__summary-header-icon" /> */}
          </div>
        </div>
      </div>

      <div className="agent-dashboard__summary-box">
        <div className="agent-dashboard__summary-row">
          <p className="agent-dashboard__summary-header-text">Total Booking</p>
          <SVGIcon src={Icons.Book} width={20} height={20} className="agent-dashboard__summary-header-icon" />
        </div>
        <div className="agent-dashboard__summary-row">
          <p className="agent-dashboard__summary-content-value">{dataSummary?.total_booking} {dataSummary?.total_booking < 2 ? 'Booking' : 'Bookings'}</p>
          <div className="agent-dashboard__summary-content-recap agent-dashboard__summary-content-recap--success">
            {/* <p className="agent-dashboard__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="agent-dashboard__summary-header-icon" /> */}
          </div>
        </div>
      </div>

      <div className="agent-dashboard__summary-box">
        <div className="agent-dashboard__summary-row">
          <p className="agent-dashboard__summary-header-text">Completed Booking</p>
          <SVGIcon src={Icons.ChartBar} width={20} height={20} className="agent-dashboard__summary-header-icon" />
        </div>
        <div className="agent-dashboard__summary-row">
          <p className="agent-dashboard__summary-content-value">{dataSummary?.complete_booking} {dataSummary?.complete_booking < 2 ? 'Booking' : 'Bookings'}
          </p>
          <div className="agent-dashboard__summary-content-recap agent-dashboard__summary-content-recap--success">
            {/* <p className="agent-dashboard__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="agent-dashboard__summary-header-icon" /> */}
          </div>
        </div>
      </div>
    </div>
  )
}

const DashboardContent = ({ dataChart, dataDoughnut, sideDoughnut }) => {
  return (
    <div className="agent-dashboard__content">
      <div className="agent-dashboard__overview">
        <div className="agent-dashboard__overview-header">
          <h5 className="agent-dashboard__overview-header-title">Sales Overview</h5>
          {/* <button className="btn btn-sm">
            <SVGIcon src={Icons.More} width={16} height={16} />
          </button> */}
        </div>
        {dataChart && (
          <div style={{ height: 278 }} className="agent-dashboard__overview-chartbox">
            <Line
              className="agent-dashboard__overview-chart"
              options={options}
              data={dataChart}
              height={200}
            />
          </div>
        )}
      </div>
      <div className="agent-dashboard__content-split">
        <div className="agent-dashboard__customer">
          <div className="agent-dashboard__customer-header">
            <h5>All Booked Type</h5>
            {/* <button className="btn btn-sm">
              <SVGIcon src={Icons.More} width={16} height={16} />
            </button> */}
          </div>
          <div className="agent-dashboard__book">
            {dataDoughnut && (
              <div style={{ width: '180px', height: '180px' }}>
                <Doughnut options={bookOptions} data={dataDoughnut} height={180} width={180} />
              </div>
            )}
            <div className="agent-dashboard__book-list">
              <div className="agent-dashboard__book-legend">
                <div className="agent-dashboard__book-legend-point agent-dashboard__book-legend-point--hotel"></div>
                <div className="">
                  <p className="agent-dashboard__book-legend-title">Hotel</p>
                  <div className="agent-dashboard__book-legend-value">
                    <p>{sideDoughnut?.hotel_booking} Order</p>
                    {/* <p>42%</p> */}
                  </div>
                </div>
              </div>
              <div className="agent-dashboard__book-legend">
                <div className="agent-dashboard__book-legend-point agent-dashboard__book-legend-point--cars"></div>
                <div className="">
                  <p className="agent-dashboard__book-legend-title">Cars</p>
                  <div className="agent-dashboard__book-legend-value">
                    <p>{sideDoughnut?.car_booking} Order</p>
                    {/* <p>42%</p> */}
                  </div>
                </div>
              </div>
              <div className="agent-dashboard__book-legend">
                <div className="agent-dashboard__book-legend-point agent-dashboard__book-legend-point--tour"></div>
                <div className="">
                  <p className="agent-dashboard__book-legend-title">Tour</p>
                  <div className="agent-dashboard__book-legend-value">
                    <p>{sideDoughnut?.tour_booking} Order</p>
                    {/* <p>42%</p> */}
                  </div>
                </div>
              </div>
              <div className="agent-dashboard__book-legend">
                <div className="agent-dashboard__book-legend-point agent-dashboard__book-legend-point--flight"></div>
                <div className="">
                  <p className="agent-dashboard__book-legend-title">Flight</p>
                  <div className="agent-dashboard__book-legend-value">
                    <p>{sideDoughnut?.flight_booking} Order</p>
                    {/* <p>42%</p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend);
export const options = {
  maintainAspectRatio: false,
  responsive: true,
  scales: {
    x: {
      grid: { display: false }
    },
    y: {
      ticks: { stepSize: 100 }
    }
  },
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: { enabled: false },
  }
};
export const bookOptions = {
  maintainAspectRatio: false,
  responsive: true,
  cutout: "80%",
  spacing: 8,
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: { enabled: false },
  }
};

// export const bookData = {
//   labels: ["Hotel", "Cars", "Tour", "Flight"],
//   datasets: [
//     {
//       label: "Book Type",
//       data: [42, 42, 42, 42],
//       backgroundColor: [
//         "#5EBD4E",
//         "#E4DE51",
//         "#D98352",
//         "#AA2E20"
//       ],
//       borderWidth: 0
//     }
//   ]
// };

const getBookData = (dataPie) => {
  const hotelBooking = dataPie?.hotel_booking || 0.02;
  const carBooking = dataPie?.car_booking || 0.02;
  const tourBooking = dataPie?.tour_booking || 0.02;
  const flightBooking = dataPie?.flight_booking || 0.02;

  return {
    labels: ["Hotel", "Cars", "Tour", "Flight"],
    datasets: [
      {
        label: "Book Type",
        data: [hotelBooking, carBooking, tourBooking, flightBooking],
        backgroundColor: [
          "#5EBD4E",
          "#E4DE51",
          "#D98352",
          "#AA2E20"
        ],
        borderWidth: 0
      }
    ]
  }
}

const getChartData = (labels, dataEarnings) => {
  return {
    labels: labels,
    datasets: [
      {
        fill: true,
        label: "Sales",
        data: dataEarnings,
        borderColor: 'rgba(28, 183, 141, 0.4)',
        borderWidth: 1,
        backgroundColor: (context: ScriptableContext<"line">) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0.21, "rgba(28, 183, 141, 0.4)");
          gradient.addColorStop(0.42, "rgba(28, 183, 141, 0.3)");
          gradient.addColorStop(0.63, "rgba(28, 183, 141, 0.2)");
          gradient.addColorStop(0.84, "rgba(28, 183, 141, 0.1)");
          gradient.addColorStop(1, "rgba(28, 183, 141, 0)");
          return gradient;
        },
        pointBackgroundColor: '#1CB78D',
        pointBorderWidth: 2,
        pointBorderColor: '#FFFFFF',
        pointRadius: 5,
        pointHoverRadius: 6
      },
    ],
  }
}

const DashboardTable = ({ bookingData }) => {
  const data = bookingData || []

  //filter data by newest created_at first
  data.sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })

  //filter data by 5 recent booking
  data.splice(5)

  console.log('booking list', data);

  return (
    <div className="agent-dashboard__data" style={{ marginBottom: '2rem' }}>
      <table className="agent-dashboard__data-table">
        <thead>
          <tr className="agent-dashboard__data-list">
            <th>Order ID</th>
            <th>Booking Date</th>
            <th>Name</th>
            <th>Trips</th>
            <th>Total</th>
            <th className="agent-dashboard__data-list--center">Payment status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            <>
              {data.map((d, index) => (
                <tr key={index} className="agent-dashboard__data-list">
                  <td>#{d?.id}</td>
                  <td>{moment(d?.created_at).format('DD/MM/YYYY')}</td>
                  <td>{d?.agent_name}</td>
                  <td>{d?.booking_type}</td>
                  <td>$ {d?.total_price}</td>
                  <td>
                    {d?.booking_type === 'Hotel' && (
                      <>
                        {(d?.status === 0) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--ongoing">Need Payment</div>
                        )}
                        {(d?.status === 1) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--unpaid">Waiting Verification</div>
                        )}
                        {(d?.status === 2) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--complete">Confirmed</div>
                        )}
                        {(d?.status === 3) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Rejected</div>
                        )}
                        {(d?.status === 4) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Cancelled</div>
                        )}
                        {(d?.status === 5) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Suspended</div>
                        )}
                        {(d?.status === 6) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--complete">Completed</div>
                        )}
                      </>
                    )}
                    {d?.booking_type === 'car' && (
                      <>
                        {(d?.status === 0) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--ongoing">Need Payment</div>
                        )}
                        {(d?.status === 1) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--unpaid">Waiting Verification</div>
                        )}
                        {(d?.status === 2) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--complete">Confirmed</div>
                        )}
                        {(d?.status === 3) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Rejected</div>
                        )}
                        {(d?.status === 4) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Cancelled</div>
                        )}
                        {(d?.status === 5) && (
                          <div className="agent-report__table-status agent-report__table-status--canceled">Suspended</div>
                        )}
                        {(d?.status === 6) && (
                          <div className="agent-report__table-status agent-report__table-status--completed">Completed</div>
                        )}
                      </>
                    )}
                    {d?.booking_type === 'Tour Package' && (
                      <>
                        {(d?.status === 0) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--ongoing">Need Payment</div>
                        )}
                        {(d?.status === 1) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--unpaid">Waiting Verification</div>
                        )}
                        {(d?.status === 2) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--complete">Confirmed</div>
                        )}
                        {(d?.status === 3) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Rejected</div>
                        )}
                        {(d?.status === 4) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--canceled">Cancelled</div>
                        )}
                        {(d?.status === 5) && (
                          <div className="agent-dashboard__data-status agent-dashboard__data-status--complete">Completed</div>
                        )}
                      </>
                    )}
                  </td>
                  <td><Link href={`/agent/report/${d?.booking_type === 'Hotel' ? 'hotel' : d?.booking_type === 'car' ? 'car' : 'tour'}/${d?.id}`} className="agent-dashboard__data-link">See Details</Link></td>
                </tr>
              ))}
            </>
          ) : (
            <tr>
              <td colSpan={7} className="agent-dashboard__data-list--center p-1">No data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}