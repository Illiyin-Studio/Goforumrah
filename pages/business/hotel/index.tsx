import React, { useEffect } from "react"
import { useRouter } from 'next/router'
import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import { getSession } from "next-auth/react"
import { callAPI } from "@/lib/axiosHelper"
import { log } from "console"

export default function Dashboard() {


  const router = useRouter();
  // Retrive Data from API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const bookingStatus = ['Payment Needed', 'Credit Card Not Verified', 'Confirmed', 'Rejected', 'Cancelled'];

  //For Tabs
  const [tabs, setTabs] = useState({
    'Departure': [
      { CustomerId: '#12029283', night: '1 Nights', CustomerName: 'Guy Hawkins', room: '5 Bedroom', date: '31 October', arrivalDate: '7 Des 2021 - 8 Des 2021', arrivalDesc: 'Arrival : 1:00 PM - 1:00 PM', price: '$100.00', status: '0' },
    ],
    'Arrival': [
      { CustomerId: '#12029283', night: '1 Nights', CustomerName: 'Guy Hawkins', room: '5 Bedroom', buttonCheck: "Check-in", price: '$100.00', roomNumber: 'Room : 302', roomType: 'Deluxe Room Super' },
    ],
    'StayOver': [
      { CustomerId: '#12029283', night: '1 Nights', CustomerName: 'Guy Hawkins', room: '5 Bedroom', buttonCheck: "Check-out", date: '31 October', roomNumber: 'Room : 302', roomType: 'Deluxe Room Super', price: '$100.00', status: '0' },
    ],
  });
  const [latestBooking, setLatestBooking] = useState({
    'data': [
      { CustomerName: 'Guy Hawkins', night: '1 Nights', room: '5 Bedroom', checkin: '8 Dec 2021', checkout: '9 Dec 2021', status: 'Confirmed' },
    ]
  });
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  //For Function Formating Data
  // Helper function to format date to 'dd Month'
  const formatDateMonth = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' });
    return `${day} ${month}`;
  };

  // Helper function to format date range to 'dd Mon yyyy'
  const formatDateString = (startDate) => {
    const date = new Date(startDate);
    const formattedDate = `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
    return formattedDate;
  };

  const formatDateRange = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const formattedStart = `${start.getDate()} ${start.toLocaleString('default', { month: 'short' })} ${start.getFullYear()}`;
    const formattedEnd = `${end.getDate()} ${end.toLocaleString('default', { month: 'short' })} ${end.getFullYear()}`;
    return `${formattedStart} - ${formattedEnd}`;
  };

  // Helper function to format time to 'h:mm AM/PM'
  const formatArrivalTime = (timeString) => {
    const time = new Date(`1970-01-01T${timeString}`);
    const formattedTime = time.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
    return formattedTime;
  };

  const [departureDataLength, setDepartureDataLength] = useState()
  const [arrivalDataLength, setArrivalDataLength] = useState()
  const [stayoverDataLength, setStayoverDataLength] = useState()

  useEffect(() => {
    const fetchDataDeparture = async () => {
      const payload = {
        id_hotel: 1,
        reservation_type: 3,
        date_from: "2023-01-01",
        date_to: "2023-12-31",
        search: null
      }

      try {
        const { status: statusDeparture, data: dataDeparture, ok: okDeparture, error: errorDeparture } = await callAPI('/hotel-business-reservation/show', 'POST', { 'id_hotel': 1, 'reservation_type': 1 }, true)
        const { status: statusArrival, data: dataArrival, ok: okArrival, error: errorArrival } = await callAPI('/hotel-business-reservation/show', 'POST', { id_hotel: 1, reservation_type: 2 }, true)
        const { status: statusStayover, data: dataStayover, ok: okStayover, error: errorStayover } = await callAPI('/hotel-business-reservation/show', 'POST', { id_hotel: 1, reservation_type: 3 }, true)

        if (dataDeparture && dataArrival && dataStayover) {
          setDepartureDataLength(dataDeparture.length)   // set departure data length
          setArrivalDataLength(dataArrival.length)   // set departure data length
          setStayoverDataLength(dataStayover.length)   // set departure data length
          // Update the tabs object with the fetched data

          const updatedTabs = {
            'Departure': dataDeparture.map(item => ({
              CustomerId: `#${item?.id_hotel_booking}`,
              night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
              CustomerName: item?.guest_fullname,
              room: item?.room_type,
              date: formatDateMonth(item?.reservation_book_date),
              arrivalDate: formatDateRange(item?.checkin, item?.checkout),
              arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
              price: `$ ${item?.price_amount}`,
              status: bookingStatus[item?.status] || 'Unknown'
            })),
            'Arrival': dataArrival.map(item => ({
              CustomerId: `#${item?.id_hotel_booking}`,
              night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
              CustomerName: item?.guest_fullname,
              room: item?.room_type,
              roomType: item?.room_type,
              date: formatDateMonth(item?.reservation_book_date),
              arrivalDate: formatDateRange(item?.checkin, item?.checkout),
              arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
              price: `$ ${item?.price_amount}`,
              status: bookingStatus[item?.status] || 'Unknown'
            })),
            'StayOver': dataStayover.map(item => ({
              CustomerId: `#${item?.id_hotel_booking}`,
              night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
              CustomerName: item?.guest_fullname,
              room: item?.room_type,
              date: formatDateMonth(item?.reservation_book_date),
              arrivalDate: formatDateRange(item?.checkin, item?.checkout),
              arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
              price: `$ ${item?.price_amount}`,
              status: bookingStatus[item?.status] || 'Unknown'
            })),
          };
          const updatedLatestBooking = {
            'data': dataStayover.map(item => ({
              CustomerName: item?.guest_fullname,
              night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
              room: item?.room_type,
              checkin: formatDateString(item?.checkin),
              checkout: formatDateString(item?.checkout),
              status: bookingStatus[item?.status] || 'Unknown'

              // CustomerName: 'Guy Hawkins', night: '1 Nights', room: '5 Bedroom', checkin: '8 Dec 2021', checkout: '9 Dec 2021', status: 'Confirmed'
            })),
          };

          setTabs(updatedTabs); // Set the updated tabs object
          setLatestBooking(updatedLatestBooking); // Set the updated latest booking object
        };
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
        console.log(error)
      }
    };
    // const fetchDataArrival = async () => {
    //   const payload = {
    //     id_hotel: 1,
    //     reservation_type: 2,
    //     date_from: "2023-01-01",
    //     date_to: "2023-12-31",
    //     search: null
    //   }

    //   try {
    //     const { status, data, ok, error } = await callAPI('/hotel-business-reservation/show', 'POST', payload, true)
    //     console.log(status, data, ok, error)
    //     if (data) {
    //       setArrivalDataLength(data.length)     // set arrival data length
    //       // setStayoverDataLength(data.length)    // set stayover data length
    //       // Update the tabs object with the fetched data

    //       const updatedTabs = {
    //         'Departure': data.map(item => ({
    //           CustomerId: `#${item?.id_hotel_booking}`,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           CustomerName: item?.guest_fullname,
    //           room: item?.room_type,
    //           date: formatDateMonth(item?.reservation_book_date),
    //           arrivalDate: formatDateRange(item?.checkin, item?.checkout),
    //           arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
    //           price: `$ ${item?.price_amount}`,
    //           status: bookingStatus[item?.status] || 'Unknown'
    //         })),
    //         'Arrival': data.map(item => ({
    //           CustomerId: `#${item?.id_hotel_booking}`,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           CustomerName: item?.guest_fullname,
    //           room: item?.room_type,
    //           roomType: item?.room_type,
    //           date: formatDateMonth(item?.reservation_book_date),
    //           arrivalDate: formatDateRange(item?.checkin, item?.checkout),
    //           arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
    //           price: `$ ${item?.price_amount}`,
    //           status: bookingStatus[item?.status] || 'Unknown'
    //         })),
    //         'StayOver': data.map(item => ({
    //           CustomerId: `#${item?.id_hotel_booking}`,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           CustomerName: item?.guest_fullname,
    //           room: item?.room_type,
    //           date: formatDateMonth(item?.reservation_book_date),
    //           arrivalDate: formatDateRange(item?.checkin, item?.checkout),
    //           arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
    //           price: `$ ${item?.price_amount}`,
    //           status: bookingStatus[item?.status] || 'Unknown'
    //         })),
    //       };
    //       const updatedLatestBooking = {
    //         'data': data.map(item => ({
    //           CustomerName: item?.guest_fullname,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           room: item?.room_type,
    //           checkin: formatDateString(item?.checkin),
    //           checkout: formatDateString(item?.checkout),
    //           status: bookingStatus[item?.status] || 'Unknown'

    //           // CustomerName: 'Guy Hawkins', night: '1 Nights', room: '5 Bedroom', checkin: '8 Dec 2021', checkout: '9 Dec 2021', status: 'Confirmed'
    //         })),
    //       };

    //       setTabs(updatedTabs); // Set the updated tabs object
    //       setLatestBooking(updatedLatestBooking); // Set the updated latest booking object
    //     };
    //     setLoading(false);
    //   } catch (error) {
    //     setError(error);
    //     setLoading(false);
    //     console.log(error)
    //   }
    // };
    // const fetchDataStayover = async () => {
    //   const payload = {
    //     id_hotel: 1,
    //     reservation_type: 3,
    //     date_from: "2023-01-01",
    //     date_to: "2023-12-31",
    //     search: null
    //   }

    //   try {
    //     const { status, data, ok, error } = await callAPI('/hotel-business-reservation/show', 'POST', payload, true)
    //     console.log(status, data, ok, error)
    //     if (data) {
    //       setStayoverDataLength(data.length)    // set stayover data length
    //       // Update the tabs object with the fetched data

    //       const updatedTabs = {
    //         'Departure': data.map(item => ({
    //           CustomerId: `#${item?.id_hotel_booking}`,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           CustomerName: item?.guest_fullname,
    //           room: item?.room_type,
    //           date: formatDateMonth(item?.reservation_book_date),
    //           arrivalDate: formatDateRange(item?.checkin, item?.checkout),
    //           arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
    //           price: `$ ${item?.price_amount}`,
    //           status: bookingStatus[item?.status] || 'Unknown'
    //         })),
    //         'Arrival': data.map(item => ({
    //           CustomerId: `#${item?.id_hotel_booking}`,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           CustomerName: item?.guest_fullname,
    //           room: item?.room_type,
    //           roomType: item?.room_type,
    //           date: formatDateMonth(item?.reservation_book_date),
    //           arrivalDate: formatDateRange(item?.checkin, item?.checkout),
    //           arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
    //           price: `$ ${item?.price_amount}`,
    //           status: bookingStatus[item?.status] || 'Unknown'
    //         })),
    //         'StayOver': data.map(item => ({
    //           CustomerId: `#${item?.id_hotel_booking}`,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           CustomerName: item?.guest_fullname,
    //           room: item?.room_type,
    //           date: formatDateMonth(item?.reservation_book_date),
    //           arrivalDate: formatDateRange(item?.checkin, item?.checkout),
    //           arrivalDesc: `Arrival : ${formatArrivalTime(item?.arrival_checkin)} - ${formatArrivalTime(item?.arrival_checkout)}`,
    //           price: `$ ${item?.price_amount}`,
    //           status: bookingStatus[item?.status] || 'Unknown'
    //         })),
    //       };
    //       const updatedLatestBooking = {
    //         'data': data.map(item => ({
    //           CustomerName: item?.guest_fullname,
    //           night: `${Math.ceil(Number(new Date(item?.checkout)) - Number(new Date(item?.checkin))) / (1000 * 60 * 60 * 24)} Nights`,
    //           room: item?.room_type,
    //           checkin: formatDateString(item?.checkin),
    //           checkout: formatDateString(item?.checkout),
    //           status: bookingStatus[item?.status] || 'Unknown'

    //           // CustomerName: 'Guy Hawkins', night: '1 Nights', room: '5 Bedroom', checkin: '8 Dec 2021', checkout: '9 Dec 2021', status: 'Confirmed'
    //         })),
    //       };

    //       setTabs(updatedTabs); // Set the updated tabs object
    //       setLatestBooking(updatedLatestBooking); // Set the updated latest booking object
    //     };
    //     setLoading(false);
    //   } catch (error) {
    //     setError(error);
    //     setLoading(false);
    //     console.log(error)
    //   }
    // };
    fetchDataDeparture()
    // fetchDataArrival()
    // fetchDataStayover()
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return {
      notFound: true,
    }
  }
  return (
    <Layout>
      <InnerLayout>
        <div className="container container-dashboard">
          <div className="admin-business__top-header">
            <div className="admin-business__top-header-wrapper">
              <h4 className="admin-business__top-header-title">Reservation Overview</h4>
              <div className="admin-business__top-header-toggle">
                <div className="custom-dropdown">
                  <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                    <div style={{ whiteSpace: "nowrap" }}>Today</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-business__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-business__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Week
                      </Link>
                      <Link href="#" className="admin-business__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Month
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
                <Link href='/business/hotel/reservation' className="btn btn-md btn-outline-success">
                  See all reservation
                </Link>
              </div>
            </div>
          </div>
          <div className="admin-business">
            <div className="admin-business__content-header">
              <div className="admin-business__content-header-split">
                <div className="admin-business__content-header-tab-menu">
                  {Object.keys(tabs).map((tab, index) => (
                    <button
                      key={index}
                      className={`btn admin-business ${tab === selectedTab ? 'active' : ''}`}
                      onClick={() => setSelectedTab(tab)}>
                      {tab}
                      <span className={`data-new-total ${tab === 'Departure' ? 'visible' : 'hidden'}`}>
                        {tab === 'Departure' ? departureDataLength : undefined}
                      </span>
                      <span className={`data-new-total ${tab === 'Arrival' ? 'visible' : 'hidden'}`}>
                        {tab === 'Arrival' ? arrivalDataLength : undefined}
                      </span>
                      <span className={`data-new-total ${tab === 'StayOver' ? 'visible' : 'hidden'}`}>
                        {tab === 'StayOver' ? stayoverDataLength : undefined}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {tabs[selectedTab].map((departure, index) => (
              <div key={index} className="">
                <div className="admin-business__card-wrapper">
                  <div className="admin-business__card-heading-wrapper">
                    <a className="admin-business__card collapsed" data-bs-toggle="collapse" href="#Departure" role="button" aria-expanded="false" aria-controls="Departure">
                      <div className="admin-business__card-header-wrapper">
                        <div className="admin-business__card-header-info">
                          <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />
                          <p>Guy Hawkins</p>
                        </div>
                        <div className="admin-business__card-header-info-desc">
                          <p className="admin-business__card-header-info-desc">#12029283</p>
                          <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="admin-business__special collapse" id="Departure">
                    <div className="admin-business__special-location">
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Type</p>
                        <div className="admin-business__special-location-info">
                          <p>1 Nights</p>
                          <p>5 Bedroom</p>
                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Order Date</p>
                        <div className="admin-business__special-location-value">
                          <p>31 October</p>
                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Address</p>
                        <div className="admin-business__special-location-value">
                          <p>7 Des 2021 - 8 Des 2021</p>
                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Total</p>
                        <div className="admin-business__special-location-value">
                          <p>$ 100.00</p>
                        </div>
                      </div>
                      <button type="button" className="admin-business__special-location-btn btn btn-md btn-outline-success">
                        See Details
                      </button>
                    </div>
                  </div>
                </div>
                <div className="admin-business__departure">
                  <div className="admin-business__departure-img">
                    <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                  </div>
                  <div className="admin-business__departure-customer--wrapper">
                    <h5 className="admin-business__departure-customer--name">{departure.CustomerName}</h5>
                    <div className="admin-business__departure-desc--wrapper">
                      <p className="admin-business__departure-desc--id">
                        {departure.CustomerId}
                      </p>
                      <div className="admin-business__departure-desc--night">
                        <SVGIcon src={Icons.Moon} width={20} height={20} />
                        <p className="admin-business__departure-desc--night">{departure.night}</p>
                      </div>
                      <div className="admin-business__departure-desc--room">
                        <SVGIcon src={Icons.Door} width={20} height={20} />
                        <p className="admin-business__departure-desc--room">{departure.room}</p>
                      </div>
                    </div>
                  </div>
                  <div className="admin-business__departure-date">
                    <p className="admin-business__departure-date">{departure.date}</p>
                  </div>
                  <div className="admin-business__departure-arrival">
                    <div className="admin-business__departure-arrival--wrapper">
                      <SVGIcon src={Icons.Calendar} width={20} height={20} />
                      <p className="admin-business__departure-arrival--date">{departure.arrivalDate}</p>
                    </div>
                    <div className="admin-business__departure-arrival--desc">
                      <p className="admin-business__departure-arrival--desc">{departure.arrivalDesc}</p>
                    </div>
                  </div>
                  <div className="admin-business__departure-price">
                    <p className="admin-business__departure-price">{departure.price}</p>
                  </div>
                  <div className="admin-business__departure-link">
                    <Link href="#" className="admin-business__departure-link">Detail Order</Link>
                  </div>
                </div>

              </div>
            ))}

            {tabs[selectedTab].map((arrival, index) => (
              <div key={index} className="">
                <div className="admin-business__card-wrapper">
                  <div className="admin-business__card-heading-wrapper">
                    <a className="admin-business__card collapsed" data-bs-toggle="collapse" href="#Departure" role="button" aria-expanded="false" aria-controls="Departure">
                      <div className="admin-business__card-header-wrapper">
                        <div className="admin-business__card-header-info">
                          <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />
                          <p>Guy Hawkins</p>
                        </div>
                        <div className="admin-business__card-header-info-desc">
                          <p className="admin-business__card-header-info-desc">#12029283</p>
                          <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="admin-business__special collapse" id="Departure">
                    <div className="admin-business__special-location">
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Type</p>
                        <div className="admin-business__special-location-info">
                          <p>1 Nights</p>
                          <p>5 Bedroom</p>
                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Order Date</p>
                        <div className="admin-business__special-location-value">
                          <p>31 October</p>

                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Address</p>
                        <div className="admin-business__special-location-value">
                          <p>7 Des 2021 - 8 Des 2021</p>
                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Total</p>
                        <div className="admin-business__special-location-value">
                          <p>$ 100.00</p>
                        </div>
                      </div>
                      <button type="button" className="admin-business__special-location-btn btn btn-md btn-outline-success">
                        See Details
                      </button>
                    </div>
                  </div>
                </div>
                <div className="admin-business__arrival">
                  <div className="admin-business__arrival-header--wrapper">
                    <div className="admin-business__arrival-img">
                      <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                    </div>
                    <div className="admin-business__arrival-customer--wrapper">
                      <h5 className="admin-business__arrival-customer--name">{arrival.CustomerName}</h5>
                      <div className="admin-business__arrival-desc--wrapper">
                        <p className="admin-business__arrival-desc--id">
                          {arrival.CustomerId}
                        </p>
                        <div className="admin-business__arrival-desc--night">
                          <SVGIcon src={Icons.Moon} width={20} height={20} />
                          <p className="admin-business__arrival-desc--night">{arrival.night}</p>
                        </div>
                        <div className="admin-business__arrival-desc--room">
                          <SVGIcon src={Icons.Door} width={20} height={20} />
                          <p className="admin-business__arrival-desc--room">{arrival.room}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="admin-business__arrival-room">
                    <p className="admin-business__arrival-room--number">{arrival.roomNumber}</p>
                    <p className="admin-business__arrival-room--name">{arrival.roomType}</p>
                  </div>
                  <div className="admin-business__arrival-price">
                    <p className="admin-business__arrival-price">{arrival.price}</p>
                  </div>
                  {/* <div className="admin-business__arrival-time">
                    <div className="admin-business__arrival-time--wrapper">
                      <SVGIcon src={Icons.Calendar} width={20} height={20} />
                      <p className="admin-business__arrival-time--date">{arrival.arrivalDate}</p>
                    </div>
                    <div className="admin-business__arrival-time--desc">
                      <p className="admin-business__arrival-time--desc">{arrival.arrivalDesc}</p>
                    </div>
                  </div> */}
                  <button type="button" className="admin-business__arrival-button admin-business__arrival-button--checkin ">
                    <p className="admin-business__arrival-button-caption">{arrival.buttonCheck}</p>
                    <SVGIcon src={Icons.Check} width={28} height={28} color="#FFFFFF" />
                  </button>
                </div>
              </div>
            ))}

            {tabs[selectedTab].map((departure, index) => (
              <div key={index} className="">
                <div className="admin-business__card-wrapper">
                  <div className="admin-business__card-heading-wrapper">
                    <a className="admin-business__card collapsed" data-bs-toggle="collapse" href="#LatestBusiness1" role="button" aria-expanded="false" aria-controls="LatestBusiness1">
                      <div className="admin-business__card-header-wrapper">
                        <div className="admin-business__card-header-info">
                          <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />
                          <p>Guy Hawkins</p>
                        </div>
                        <div className="admin-business__card-header-info-desc">
                          <p className="admin-business__card-header-info-desc">#12029283</p>
                          <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="admin-business__special collapse" id="LatestBusiness1">
                    <div className="admin-business__special-location">
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Check-in</p>
                        <div className="admin-business__special-location-value">
                          <p>8 Des 2021</p>

                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Check-out</p>
                        <div className="admin-business__special-location-value">
                          <p>8 Des 2021</p>
                        </div>
                      </div>
                      <div className="admin-business__special-location-title">
                        <p className="admin-business__special-location-desc">Status</p>
                        <div className="admin-business__special-location-value">
                          <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                        </div>
                      </div>
                      <button type="button" className="admin-business__special-location-btn btn btn-md btn-outline-success">
                        See Details
                      </button>
                    </div>
                  </div>
                </div>
                <div className="admin-business__departure">
                  <div className="admin-business__departure-img">
                    <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                  </div>
                  <div className="admin-business__departure-customer--wrapper">
                    <h5 className="admin-business__departure-customer--name">{departure.CustomerName}</h5>
                    <div className="admin-business__departure-desc--wrapper">
                      <p className="admin-business__departure-desc--id">
                        {departure.CustomerId}
                      </p>
                      <div className="admin-business__departure-desc--night">
                        <SVGIcon src={Icons.Moon} width={20} height={20} />
                        <p className="admin-business__departure-desc--night">{departure.night}</p>
                      </div>
                      <div className="admin-business__departure-desc--room">
                        <SVGIcon src={Icons.Door} width={20} height={20} />
                        <p className="admin-business__departure-desc--room">{departure.room}</p>
                      </div>
                    </div>
                  </div>
                  {/* <div className="admin-business__departure-date">
                    <p className="admin-business__departure-date">{departure.date}</p>
                  </div> */}
                  {/* <div className="admin-business__departure-arrival">
                    <div className="admin-business__departure-arrival--wrapper">
                      <SVGIcon src={Icons.Calendar} width={20} height={20} />
                      <p className="admin-business__departure-arrival--date">{departure.arrivalDate}</p>
                    </div>
                    <div className="admin-business__departure-arrival--desc">
                      <p className="admin-business__departure-arrival--desc">{departure.arrivalDesc}</p>
                    </div>
                  </div> */}
                  <div className="admin-business__arrival-room">
                    <p className="admin-business__arrival-room--number">{departure.roomNumber}</p>
                    <p className="admin-business__arrival-room--name">{departure.roomType}</p>
                  </div>
                  <div className="admin-business__departure-price">
                    <p className="admin-business__departure-price">{departure.price}</p>
                  </div>
                  <button type="button" className="admin-business__arrival-button admin-business__arrival-button--checkout">
                    <p className="admin-business__arrival-button-caption">{departure.buttonCheck}</p>
                    <SVGIcon src={Icons.Check} width={28} height={28} color="#FFFFFF" />
                  </button>
                  {/* <div className="admin-business__departure-link">
                    <Link href="#" className="admin-business__departure-link">Detail Order</Link>
                  </div> */}
                </div>
              </div>
            ))}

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

        <div className="container container-latest">
          <div className="admin-latest-business__top-header">
            <div className="admin-latest-business__top-header-wrapper">
              <h4 className="admin-latest-business__top-header-title">Latest Booking</h4>
            </div>
            <Link href='/business/hotel/reservation' className="btn btn-md btn-outline-success">
              See all reservation
            </Link>
          </div>
          <div className="admin-latest-business">
            <div className="admin-business__card-wrapper">
              <div className="admin-business__card-heading-wrapper">
                <a className="admin-business__card collapsed" data-bs-toggle="collapse" href="#LatestBusiness1" role="button" aria-expanded="false" aria-controls="LatestBusiness1">
                  <div className="admin-business__card-header-wrapper">
                    <div className="admin-business__card-header-info">
                      <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />
                      <p>Guy Hawkins</p>
                    </div>
                    <div className="admin-business__card-header-info-desc">
                      <p className="admin-business__card-header-info-desc">#12029283</p>
                      <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
                    </div>
                  </div>
                </a>
              </div>
              <div className="admin-business__special collapse" id="LatestBusiness1">
                <div className="admin-business__special-location">
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Check-in</p>
                    <div className="admin-business__special-location-value">
                      <p>8 Des 2021</p>

                    </div>
                  </div>
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Check-out</p>
                    <div className="admin-business__special-location-value">
                      <p>8 Des 2021</p>
                    </div>
                  </div>
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Status</p>
                    <div className="admin-business__special-location-value">
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                    </div>
                  </div>
                  <button type="button" className="admin-business__special-location-btn btn btn-md btn-outline-success">
                    See Details
                  </button>
                </div>
              </div>
            </div>
            <div className="admin-business__card-wrapper">
              <div className="admin-business__card-heading-wrapper">
                <a className="admin-business__card collapsed" data-bs-toggle="collapse" href="#LatestBusiness2" role="button" aria-expanded="false" aria-controls="LatestBusiness2">
                  <div className="admin-business__card-header-wrapper">
                    <div className="admin-business__card-header-info">
                      <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />
                      <p>Guy Hawkins</p>
                    </div>
                    <div className="admin-business__card-header-info-desc">
                      <p className="admin-business__card-header-info-desc">#12029283</p>
                      <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
                    </div>
                  </div>
                </a>
              </div>
              <div className="admin-business__special collapse" id="LatestBusiness2">
                <div className="admin-business__special-location">
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Check-in</p>
                    <div className="admin-business__special-location-value">
                      <p>8 Des 2021</p>

                    </div>
                  </div>
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Check-out</p>
                    <div className="admin-business__special-location-value">
                      <p>8 Des 2021</p>
                    </div>
                  </div>
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Status</p>
                    <div className="admin-business__special-location-value">
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                    </div>
                  </div>
                  <button type="button" className="admin-business__special-location-btn btn btn-md btn-outline-success">
                    See Details

                  </button>
                </div>
              </div>
            </div>
            <div className="admin-business__card-wrapper">
              <div className="admin-business__card-heading-wrapper">
                <a className="admin-business__card collapsed" data-bs-toggle="collapse" href="#LatestBusiness3" role="button" aria-expanded="false" aria-controls="LatestBusiness3">
                  <div className="admin-business__card-header-wrapper">
                    <div className="admin-business__card-header-info">
                      <BlurPlaceholderImage className="admin-business__card-header-info-image" src={Images.Placeholder} alt="Review Image" width={24} height={24} />
                      <p>Guy Hawkins</p>
                    </div>
                    <div className="admin-business__card-header-info-desc">
                      <p className="admin-business__card-header-info-desc">#12029283</p>
                      <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
                    </div>
                  </div>
                </a>
              </div>
              <div className="admin-business__special collapse" id="LatestBusiness3">
                <div className="admin-business__special-location">
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Check-in</p>
                    <div className="admin-business__special-location-value">
                      <p>8 Des 2021</p>

                    </div>
                  </div>
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Check-out</p>
                    <div className="admin-business__special-location-value">
                      <p>8 Des 2021</p>
                    </div>
                  </div>
                  <div className="admin-business__special-location-title">
                    <p className="admin-business__special-location-desc">Status</p>
                    <div className="admin-business__special-location-value">
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">Confirmed</div>
                    </div>
                  </div>
                  <button type="button" className="admin-business__special-location-btn btn btn-md btn-outline-success">
                    See Details
                  </button>
                </div>
              </div>
            </div>

            {latestBooking['data'].map((data, index) => (
              console.log(data),
              <div className="admin-latest-business__content" key={index}>
                <div className="admin-latest-business__content-img">
                  <BlurPlaceholderImage className="manage-review__modal-desc-image" src={Images.Placeholder} alt="Review Image" width={48} height={48} />
                </div>
                <div className="admin-latest-business__content-customer-wrapper">
                  <h5 className="admin-latest-business__content-customer-name">{data.CustomerName}</h5>
                  <div className="admin-latest-business__content-desc-wrapper">
                    <div className="admin-latest-business__content-desc-night">
                      <SVGIcon src={Icons.Moon} width={20} height={20} />
                      <p className="admin-latest-business__content-desc-night">{data.night}</p>
                    </div>
                    <div className="admin-latest-business__content-desc-room">
                      <SVGIcon src={Icons.Door} width={20} height={20} />
                      <p className="admin-latest-business__content-desc-room">{data.room}</p>
                    </div>
                  </div>
                </div>
                <div className="admin-latest-business__content-arrival">
                  <div className="admin-latest-business__content-arrival-desc">
                    <p className="admin-latest-business__content-arrival-desc">Check-in</p>
                  </div>
                  <div className="admin-latest-business__content-arrival-wrapper">
                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                    <p className="admin-latest-business__content-arrival-date">{data.checkin}</p>
                  </div>
                </div>
                <div className="admin-latest-business__content-arrival">
                  <div className="admin-latest-business__content-arrival-desc">
                    <p className="admin-latest-business__content-arrival-desc">Check-Out</p>
                  </div>
                  <div className="admin-latest-business__content-arrival-wrapper">
                    <SVGIcon src={Icons.Calendar} width={20} height={20} />
                    <p className="admin-latest-business__content-arrival-date">{data.checkout}</p>
                  </div>
                </div>
                <div className="admin-latest-business__content-status-wrapper">
                  <p className="admin-latest-business__content-status-wrapper">Status</p>
                  <div>
                    {data.status === 'Confirmed' ? (
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--confirmed">
                        {data.status}
                      </div>
                    ) : data.status === 'Cancelled' ? (
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--canceled">
                        {data.status}
                      </div>
                    ) : data.status === 'Rejected' ? (
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--rejected">
                        {data.status}
                      </div>
                    ) : data.status === 'Payment Needed' ? (
                      <div className="admin-latest-business__content-status admin-latest-business__content-status--info">
                        {data.status}
                      </div>
                    ) : <div className="admin-latest-business__content-status admin-latest-business__content-status--waiting">
                      {data.status}
                    </div>}
                  </div>
                </div>
                <div className="admin-latest-business__content-link">
                  <Link href="#" className="admin-latest-business__content-link">See Reservation</Link>
                </div>
              </div>
            ))}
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
      </InnerLayout>
    </Layout>
  )
}

export const getServerSideProps = async (ctx) => {
  const session = await getSession(ctx)

  const { ok, data } = await callAPI('/hotel/list-property', 'POST', { id_hotel_business: session?.user?.id }, true)

  if (ok && data?.length) {
    return { props: {} }
  } else {
    return {
      redirect: {
        permanent: false,
        destination: '/business/hotel/empty',
      },
    }
  }
}