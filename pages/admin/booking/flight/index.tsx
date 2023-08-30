import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Images } from "@/types/enums"


export default function BookingHotel() {
  const tabs = {
    'All': [      
      { id: '01', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '2 Room', status: '0', linkURL: '#' },
      { id: '05', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '16 / 06 / 22', total: '1 Room', status: '0', linkURL: '#' },
      { id: '07', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '19 / 06 / 22', total: '3 Room', status: '1', linkURL: '#' },
    ],
    'Ongoing': [
      { id: '01', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '12 / 06 / 22', total: '2 Room', status: '3', linkURL: '#' },
      { id: '02', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '13 / 06 / 22', total: '4 Room', status: '3', linkURL: '#' },
      { id: '03', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '04', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '2 Room', status: '3', linkURL: '#' },
      { id: '05', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '15 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '06', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '16 / 06 / 22', total: '1 Room', status: '3', linkURL: '#' },
      { id: '07', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '17 / 06 / 22', total: '2 Room', status: '3', linkURL: '#' },
      { id: '08', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '19 / 06 / 22', total: '3 Room', status: '3', linkURL: '#' },
    ],
    'Complete': [
      { id: '01', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '12 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '02', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '13 / 06 / 22', total: '4 Room', status: '1', linkURL: '#' },
      { id: '03', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '05', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '15 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '06', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '16 / 06 / 22', total: '1 Room', status: '1', linkURL: '#' },
      { id: '07', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '17 / 06 / 22', total: '2 Room', status: '1', linkURL: '#' },
      { id: '08', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '19 / 06 / 22', total: '3 Room', status: '1', linkURL: '#' },
    ],
    'Canceled': [
      { id: '01', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '12 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '02', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '13 / 06 / 22', total: '4 Room', status: '2', linkURL: '#' },
      { id: '03', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '04', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '14 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '15 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '06', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '16 / 06 / 22', total: '1 Room', status: '2', linkURL: '#' },
      { id: '07', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '17 / 06 / 22', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', customerName: 'John Doe', airline: 'Emirates', departure: 'Jakarta (JKTC)', departureDate: 'Fri, 05 Oct 22', returnFrom: 'Jeddah (JED)', returnDate: 'Fri, 12 Oct 22', date: '19 / 06 / 22', total: '3 Room', status: '2', linkURL: '#' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-booking-flight">
            <BookingSummary />
            <div className="admin-booking-flight__wrapper">
              <div className="admin-booking-flight__header">
                <div className="admin-booking-flight__header-split">
                  <div className="admin-booking-flight__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${tab === selectedTab ? 'active' : ''}`}
                        onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-booking-flight__header-separator"></div>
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
                  <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        Today
                      </Link>
                      <Link href="#" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Week
                      </Link>
                      <Link href="#" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Month
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
              </div>
              <div className="admin-booking-flight__content">
                <table className="admin-booking-flight__table">
                  <thead>
                    <tr className="admin-booking-flight__table-list">
                      <th>No.</th>
                      <th>Name</th>
                      <th>Airline</th>
                      <th>Departure</th>
                      <th>Return</th>
                      <th>Date </th>
                      <th className="admin-booking-flight__table-list--center">Status</th>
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
              <div className="admin-booking-flight__pagination">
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
  return (
    <div className="admin-booking-flight__summary">
      <div className="admin-booking-flight__summary-box">
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-header-text">Revenue</p>
          <SVGIcon src={Icons.Money} width={20} height={20} className="admin-booking-flight__summary-header-icon" />
        </div>
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-content-value">100 Partner</p>
          <div className="admin-booking-flight__summary-content-recap admin-booking-flight__summary-content-recap--success">
            <p className="admin-booking-flight__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-booking-flight__summary-header-icon" />
          </div>
        </div>
      </div>
      <div className="admin-booking-flight__summary-box">
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-header-text">Total Booking</p>
          <SVGIcon src={Icons.Book} width={20} height={20} className="admin-booking-flight__summary-header-icon" />
        </div>
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-content-value">$ 100</p>
          <div className="admin-booking-flight__summary-content-recap admin-booking-flight__summary-content-recap--unsuccessfull">
            <p className="admin-booking-flight__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
          </div>
        </div>
      </div>
      <div className="admin-booking-flight__summary-box">
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-header-text">Booking Cancelled</p>
          <SVGIcon src={Icons.BookingCancel} width={20} height={20} className="admin-booking-flight__summary-header-icon" />
        </div>
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-content-value">200 Transaction</p>
          <div className="admin-booking-flight__summary-content-recap admin-booking-flight__summary-content-recap--unsuccessfull">
            <p className="admin-booking-flight__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
          </div>
        </div>
      </div>
      <div className="admin-booking-flight__summary-box">
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-header-text">Booking Complete</p>
          <SVGIcon src={Icons.BookingComplete} width={20} height={20} className="admin-booking-flight__summary-header-icon" />
        </div>
        <div className="admin-booking-flight__summary-row">
          <p className="admin-booking-flight__summary-content-value">200 Transaction</p>
          <div className="admin-booking-flight__summary-content-recap admin-booking-flight__summary-content-recap--unsuccessfull">
            <p className="admin-booking-flight__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
          </div>
        </div>
      </div>
    </div>
  )
}

interface PartnerListProps {
  id: string,
  customerName: string,
  airline: string,
  departure: string,
  departureDate: string,
  returnFrom: string,
  returnDate: string,
  date: string,
  total: string,
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, customerName, airline, departure, departureDate, returnFrom, returnDate, date, status, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return (
    <tr className="admin-booking-flight__table-list">
      <td>{id}</td>
      <td>
        <div className="admin-booking-flight__table-list--airline">
          {customerName}
        </div>
      </td>
      <td>
        <div className="admin-booking-flight__table-list--airline">
          <BlurPlaceholderImage className="admin-booking-flight__table-list--icon" src={Images.Placeholder} alt="Review Image" width={20} height={20} />
          {airline}
        </div>
      </td>
      <td>
        <div className="admin-booking-flight__table-list--return">
          <p>{departure}</p>
          <p>{departureDate}</p>
        </div>
      </td>
      <td>
        <div className="admin-booking-flight__table-list--return">
          <p>{returnFrom}</p>
          <p>{returnDate}</p>
        </div>
      </td>
      <td>
        <div className="admin-booking-flight__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />
          {date}
        </div>
      </td>
      <td>
        {(status === '0') && (
          <div className="admin-booking-flight__table-status admin-booking-flight__table-status--waiting">Waiting</div>
        )}
        {(status === '1') && (
          <div className="admin-booking-flight__table-status admin-booking-flight__table-status--paid">Done</div>
        )}
        {(status === '2') && (
          <div className="admin-booking-flight__table-status admin-booking-flight__table-status--canceled">Canceled</div>
        )}
        {(status === '3') && (
          <div className="admin-booking-flight__table-status admin-booking-flight__table-status--ongoing">Ongoing</div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-flight__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/booking/flight/detail" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-flight__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-flight__dropdown-menu-option-delete">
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