import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function BookingHotel() {
  const tabs = {
    'All': [
      { id: '01', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '02', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '03', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '0', linkURL: '#' },
      { id: '05', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '06', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '0', linkURL: '#' },
    ],
    'Ongoing': [      
      { id: '01', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '02', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '03', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '04', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '05', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '3', linkURL: '#' },
      { id: '06', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '3', linkURL: '#' },
    ],
    'Complete': [
      { id: '01', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '02', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '03', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '05', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
      { id: '06', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '1', linkURL: '#' },
    ],
    'Canceled': [
      { id: '01', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '02', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '03', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '04', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '05', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
      { id: '06', customerName: 'John Doe', carType: 'Mercedez-Benz E-...', pickUp: 'King Abdulaziz Internati...', pickUpDate: 'Fri, 05 Oct 22', dropOff: 'Makkah Station - Mekkah', dropOffDate: 'Mon, 8 Oct 22', date: '12 / 06 / 22', status: '2', linkURL: '#' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-booking-car">
            <BookingSummary />
            <div className="admin-booking-car__wrapper">
              <div className="admin-booking-car__header">
                <div className="admin-booking-car__header-split">
                  <div className="admin-booking-car__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${tab === selectedTab ? 'active' : ''}`}
                        onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-booking-car__header-separator"></div>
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
                  <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-booking-car__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        Today
                      </Link>
                      <Link href="#" className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Week
                      </Link>
                      <Link href="#" className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Month
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
              </div>
              <div className="admin-booking-car__content">
                <table className="admin-booking-car__table">
                  <thead>
                    <tr className="admin-booking-car__table-list">
                      <th>No.</th>
                      <th>Name</th>
                      <th>Car Type</th>
                      <th>Pick Up</th>
                      <th>Drop Off</th>
                      <th>Date </th>
                      <th className="admin-booking-car__table-list--center">Status</th>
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
              <div className="admin-booking-car__pagination">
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
    <div className="admin-booking-car__summary">
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">Revenue</p>
          <SVGIcon src={Icons.Money} width={20} height={20} className="admin-booking-car__summary-header-icon" />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">100 Partner</p>
          <div className="admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap--success">
            <p className="admin-booking-car__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-booking-car__summary-header-icon" />
          </div>
        </div>
      </div>
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">Total Booking</p>
          <SVGIcon src={Icons.Book} width={20} height={20} className="admin-booking-car__summary-header-icon" />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">$ 100</p>
          <div className="admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap--unsuccessfull">
            <p className="admin-booking-car__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
          </div>
        </div>
      </div>
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">Booking Cancelled</p>
          <SVGIcon src={Icons.BookingCancel} width={20} height={20} className="admin-booking-car__summary-header-icon" />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">200 Transaction</p>
          <div className="admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap--unsuccessfull">
            <p className="admin-booking-car__summary-content-recap--text">20%</p>
            <SVGIcon src={Icons.TrendDown} width={20} height={20} className="summary-header-icon--unsuccessfull" />
          </div>
        </div>
      </div>
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">Booking Complete</p>
          <SVGIcon src={Icons.BookingComplete} width={20} height={20} className="admin-booking-car__summary-header-icon" />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">200 Transaction</p>
          <div className="admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap--unsuccessfull">
            <p className="admin-booking-car__summary-content-recap--text">20%</p>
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
  pickUp: string,
  pickUpDate: string,
  carType: string,
  dropOff: string,
  dropOffDate: string,
  date: string,
  total: string,
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, customerName, pickUp, pickUpDate, carType, dropOff, dropOffDate, date, total, status, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return (
    <tr className="admin-booking-car__table-list">
      <td>{id}</td>
      <td>{customerName}</td>
      <td>{carType}</td>
      <td>
        <div className="admin-booking-car__table-list--pickup">
          <p>{pickUp}</p>
          <p className="admin-booking-car__table-list--date">{pickUpDate}</p>

        </div>
      </td>
      <td>
        <div className="admin-booking-car__table-list--pickup">
          <p>{dropOff}</p>
          <p className="admin-booking-car__table-list--date">{dropOffDate}</p>
        </div>
      </td>
      <td>
        <div className="admin-booking-car__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />
          {date}
        </div>
      </td>
      <td>
        {(status === '0') && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--waiting">Waiting</div>
        )}
        {(status === '1') && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--paid">Done</div>
        )}
        {(status === '2') && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--canceled">Canceled</div>
        )}
        {(status === '3') && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--ongoing">Ongoing</div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-car__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-car__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/booking/car/detail" className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-car__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-car__dropdown-menu-option-delete">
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