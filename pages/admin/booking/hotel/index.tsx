import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import useFetch from "@/hooks/useFetch"


export default function BookingHotel() {
  const tabs = {
    'All': [
      { id: '01', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '05', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '07', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '1', linkURL: '#' },
    ],
    'Ongoing': [
      { id: '01', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '3', linkURL: '#' },
      { id: '02', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '3', linkURL: '#' },
      { id: '03', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '04', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '3', linkURL: '#' },
      { id: '05', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '06', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '07', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '3', linkURL: '#' },
      { id: '08', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '3', linkURL: '#' },
    ],
    'Pending': [
      { id: '01', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '02', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '0', linkURL: '#' },
      { id: '03', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '04', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '05', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '06', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '07', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '08', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '0', linkURL: '#' },
    ],
    'Complete': [
      { id: '01', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '02', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '1', linkURL: '#' },
      { id: '03', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '05', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '07', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '08', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '1', linkURL: '#' },
    ],
    'Canceled': [
      { id: '01', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '15 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '06', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', customerName: 'John Doe', type: 'Double or Twin Room', hotelName: 'Sheraton Hotel', location: 'Makkah, Saudi Arab', date: '19 / 06 / 22', total: '3 Room', status: '2', linkURL: '#' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <Layout>
      <AdminLayout pageTitle="Hotel Booking">
        <div className="container">
          <div className="admin-booking-hotel">
            <BookingSummary />
            <div className="admin-booking-hotel__wrapper">
              <div className="admin-booking-hotel__header">
                <div className="admin-booking-hotel__header-split">
                  <div className="admin-booking-hotel__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${tab === selectedTab ? 'active' : ''}`}
                        onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-booking-hotel__header-separator"></div>
                  <div className="admin-header__search">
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
                  <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-booking-hotel__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        Today
                      </Link>
                      <Link href="#" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Week
                      </Link>
                      <Link href="#" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Month
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
              </div>
              <div className="admin-booking-hotel__content">
                <div className="table-responsive">
                  <table className="admin-booking-hotel__table w-100">
                    <thead>
                      <tr className="admin-booking-hotel__table-list">
                        <th>No.</th>
                        <th>Customer Name</th>
                        <th>Hotel name</th>
                        <th>Room type</th>
                        <th>Location</th>
                        <th>Date </th>
                        <th className="admin-booking-hotel__table-list--center">Total Room</th>
                        <th className="admin-booking-hotel__table-list--center">Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tabs[selectedTab].map((hotel, index) => (
                        <PartnerList {...hotel} key={index} />
                      ))}
                    </tbody>
                  </table>
                </div>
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
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}

const BookingSummary = () => {
  const { ok, loading, data, error } = useFetch('/admin-hotel-booking/summary', 'GET', null, true)

  return (
    <div className="admin-booking-hotel__summary">
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">{loading ? 'Loading...' : 'Revenue'}</p>
          <SVGIcon src={Icons.Money} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">{loading ? '-' : `$ ${data?.total_revenue ? (parseFloat(data?.total_revenue) || 0).toFixed(2) : 0}`}</p>
          {!loading && (
            <div className={`admin-booking-hotel__summary-content-recap ${data?.percentage_total_revenue > 0 ? 'admin-booking-hotel__summary-content-recap--success' : (data?.percentage_total_revenue < 0 ? 'admin-booking-hotel__summary-content-recap--unsuccessfull' : '')}`}>
              <p className="admin-booking-hotel__summary-content-recap--text">{data?.percentage_total_revenue ? (parseFloat(data?.percentage_total_revenue) || 0).toFixed(2) : 0}%</p>
              {data?.percentage_total_revenue > 0 && (
                <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
              )}
              {data?.percentage_total_revenue < 0 && (
                <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
              )}
            </div>
          )}
        </div>
      </div>
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">{loading ? 'Loading...' : 'Total Booking'}</p>
          <SVGIcon src={Icons.Book} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">{loading ? '-' : `${data?.total_booking || 0}`}</p>
          {!loading && (
            <div className={`admin-booking-hotel__summary-content-recap ${data?.percentage_total_booking > 0 ? 'admin-booking-hotel__summary-content-recap--success' : (data?.percentage_total_booking < 0 ? 'admin-booking-hotel__summary-content-recap--unsuccessfull' : '')}`}>
              <p className="admin-booking-hotel__summary-content-recap--text">{data?.percentage_total_booking ? (parseFloat(data?.percentage_total_booking) || 0).toFixed(2) : 0}%</p>
              {data?.percentage_total_booking > 0 && (
                <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
              )}
              {data?.percentage_total_booking < 0 && (
                <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
              )}
            </div>
          )}
        </div>
      </div>
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">{loading ? 'Loading...' : 'Booking Cancelled'}</p>
          <SVGIcon src={Icons.BookingCancel} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">{loading ? '-' : `${data?.booking_canceled || 0}`}</p>
          {!loading && (
            <div className={`admin-booking-hotel__summary-content-recap ${data?.percentage_booking_canceled > 0 ? 'admin-booking-hotel__summary-content-recap--success' : (data?.percentage_booking_canceled < 0 ? 'admin-booking-hotel__summary-content-recap--unsuccessfull' : '')}`}>
              <p className="admin-booking-hotel__summary-content-recap--text">{data?.percentage_booking_canceled ? (parseFloat(data?.percentage_booking_canceled) || 0).toFixed(2) : 0}%</p>
              {data?.percentage_booking_canceled > 0 && (
                <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
              )}
              {data?.percentage_booking_canceled < 0 && (
                <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
              )}
            </div>
          )}
        </div>
      </div>
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">{loading ? 'Loading...' : 'Booking Complete'}</p>
          <SVGIcon src={Icons.BookingComplete} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">{loading ? '-' : `${data?.booking_complete || 0}`}</p>
          {!loading && (
            <div className={`admin-booking-hotel__summary-content-recap ${data?.percentage_booking_complete > 0 ? 'admin-booking-hotel__summary-content-recap--success' : (data?.percentage_booking_complete < 0 ? 'admin-booking-hotel__summary-content-recap--unsuccessfull' : '')}`}>
              <p className="admin-booking-hotel__summary-content-recap--text">{data?.percentage_booking_complete ? (parseFloat(data?.percentage_booking_complete) || 0).toFixed(2) : 0}%</p>
              {data?.percentage_booking_complete > 0 && (
                <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-booking-hotel__summary-header-icon" />
              )}
              {data?.percentage_booking_complete < 0 && (
                <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface PartnerListProps {
  id: string,
  customerName: string,
  type: string,
  hotelName: string,
  location: string,
  date: string,
  total: string,
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, customerName, type, hotelName, location, date, total, status, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return (
    <tr className="admin-booking-hotel__table-list">
      <td>{id}</td>
      <td>{customerName}</td>
      <td>{hotelName}</td>
      <td>{type}</td>
      <td>
        <div className="admin-booking-hotel__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />
          {location}
        </div>
      </td>
      <td>
        <div className="admin-booking-hotel__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />
          {date}
        </div>
      </td>
      <td>
        <div className="admin-booking-hotel__table-list--icon admin-booking-hotel__table-list--room">
          <SVGIcon src={Icons.Door} width={20} height={20} className="" />
          {total}
        </div>
      </td>
      <td>
        {(status === '0') && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--waiting">Waiting</div>
        )}
        {(status === '1') && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--paid">Done</div>
        )}
        {(status === '2') && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--canceled">Canceled</div>
        )}
        {(status === '3') && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--ongoing">Ongoing</div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-hotel__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-hotel__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/booking/hotel/detail" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-hotel__dropdown-menu-option-delete">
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