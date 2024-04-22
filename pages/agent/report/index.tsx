import Layout from "@/components/layout"
import AgentNavbar from "@/components/layout/agentNavbar"
import { useState, useEffect, useRef } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { useRouter } from "next/router"
import { callAPI, callMystiflyAPI, callSkyscannerAPI } from "@/lib/axiosHelper"
import { useSession } from "next-auth/react"
import LoadingOverlay from "@/components/loadingOverlay"
import moment from "moment"
import { Images } from "@/types/enums"
import airlines from '@/lib/db/airlines.json'
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import Footer from "@/components/layout/footer"

export default function PartnerHotel() {
  //get id_agent from session
  const { data: session, status } = useSession()
  const id_agent = (status === 'authenticated' || session ? Number(session.user.id) : null)

  const menus = {
    'hotel': '',
    'flight': '',
    'car': '',
    'tour': '',
  }

  const [tabs, setTabs] = useState({
    "All": [],
    "On Going": [],
    "Completed": [],
    "Canceled": []
  });
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  const [selectedMenu, setSelectedMenu] = useState<string>(Object.keys(menus)[0])
  const [search, setSearch] = useState<string>('')
  const [searchCar, setSearchCar] = useState<string>('')
  const [searchTour, setSearchTour] = useState<string>('')
  const [searchFlight, setSearchFlight] = useState<string>('')
  const [filter, setFilter] = useState(4);
  const [displayFilter, setDisplayFilter] = useState("This Year");
  const [loading, setLoading] = useState<boolean>(true)

  const [dataFlight, setDataFlight] = useState<any[]>([])
  const [mystiflyBookingIDs, setMystiflyBookingIDs] = useState<{ name: string, MFRef: string, idCustomer: number }[]>([])
  const [dataShow, setDataShow] = useState<any[]>([])


  //Get Data Flight Booking
  useEffect(() => {
    setLoading(true)

    if (!(status === 'authenticated') || !session) return

    (async () => {
      const { ok, data, error } = await callAPI('/agent-report/data', 'POST',
        {
          id_agent: id_agent,
          booking_type: 2,
          booking_status: 1
        }, true)

      if (ok && data) {
        setMystiflyBookingIDs(data.map(item => ({ name: item?.customer?.agency_name, MFRef: item?.mfref, idCustomer: item?.id_customer })).filter(value => value))
      }
    })()
  }, [status])

  useEffect(() => {
    setLoading(true)

    if (!(status === 'authenticated') || !session) return
    if (!mystiflyBookingIDs.length) return

    (async () => {
      await Promise.all([
        new Promise(async (resolve, reject) => {
          try {

            const { ok: airportsOK, data: airportsData } = await callSkyscannerAPI({
              url: 'https://partners.api.skyscanner.net/apiservices/v3/geo/hierarchy/flights/en-US',
              method: 'GET'
            })

            const airports = airportsData?.places

            const bookings = await Promise.all(mystiflyBookingIDs.map(async ({ name, MFRef, idCustomer }) => {
              const { ok, data, status, error } = await callMystiflyAPI({
                url: 'https://restapidemo.myfarebox.com/api/TripDetails/' + MFRef,
                method: 'GET'
              })

              if (ok && data?.Data) {
                const itineraries = data?.Data?.TripDetailsResult?.TravelItinerary?.Itineraries.length ? data?.Data?.TripDetailsResult?.TravelItinerary?.Itineraries[0]?.ItineraryInfo?.ReservationItems : []
                const itinerariesNoReturn = itineraries.filter(itinerary => !itinerary?.IsReturn)
                const itinerariesNoReturnDuration = itinerariesNoReturn.reduce((a, b) => a + parseInt(b?.JourneyDuration.toString()), 0)
                const itinerariesReturn = itineraries.filter(itinerary => itinerary?.IsReturn)
                const itinerariesReturnDuration = itinerariesReturn.reduce((a, b) => a + parseInt(b?.JourneyDuration.toString()), 0)

                const origin = itinerariesNoReturn?.length ? itinerariesNoReturn[0] : null
                const originKey = Object.keys(airports || {}).find(key => airports[key]?.iata === origin?.DepartureAirportLocationCode)
                const originName = airports?.[originKey]?.name
                const originDepartureDate = origin?.DepartureDateTime ? moment(origin?.DepartureDateTime).format('ddd, DD MMM YY') : null

                const destination = itinerariesNoReturn?.length ? itinerariesNoReturn[itinerariesNoReturn.length - 1] : null
                const destinationKey = Object.keys(airports || {}).find(key => airports[key]?.iata === destination?.ArrivalAirportLocationCode)
                const destinationName = airports?.[destinationKey]?.name

                const returnOrigin = itinerariesReturn?.length ? itinerariesReturn[0] : null
                const returnOriginKey = Object.keys(airports || {}).find(key => airports[key]?.iata === returnOrigin?.DepartureAirportLocationCode)
                const returnOriginName = airports?.[returnOriginKey]?.name
                const returnOriginDepartureDate = returnOrigin?.DepartureDateTime ? moment(returnOrigin?.DepartureDateTime).format('ddd, DD MMM YY') : null

                const returnDestination = itinerariesReturn?.length ? itinerariesReturn[itinerariesReturn.length - 1] : null
                const returnDestinationKey = Object.keys(airports || {}).find(key => airports[key]?.iata === returnDestination?.ArrivalAirportLocationCode)
                const returnDestinationName = airports?.[returnDestinationKey]?.name

                const bookingDate = data?.Data?.TripDetailsResult?.BookingCreatedOn ? moment(data?.Data?.TripDetailsResult?.BookingCreatedOn).format('DD/MM/YY') : null

                return { name, idCustomer, MFRef, origin, originKey: origin?.DepartureAirportLocationCode, originName, originDepartureDate, destination, destinationName, returnOrigin, returnOriginKey: returnOrigin?.DepartureAirportLocationCode, returnOriginName, returnOriginDepartureDate, returnDestination, returnDestinationName, bookingDate, ...data.Data }
              } else {
                return null
              }
            }).filter((value) => value))

            setDataFlight(bookings)
            setDataShow(bookings.slice(0, 10))

            resolve(true)
          } catch (error) {
            reject(error)
          }
        }),
      ])

      setLoading(false)
    })()
  }, [status, mystiflyBookingIDs])

  //flight search function
  const filteredData = dataFlight.filter((item) => {
    const isSearch = searchFlight ? (item?.name?.toLowerCase().includes(searchFlight.toLowerCase()) || item?.originName?.toLowerCase().includes(searchFlight.toLowerCase()) || item?.originKey?.toLowerCase().includes(searchFlight.toLowerCase()) || item?.returnOriginName?.toLowerCase().includes(searchFlight.toLowerCase()) || item?.returnOriginKey?.toLowerCase().includes(searchFlight.toLowerCase())) : true

    return isSearch
  })

  useEffect(() => {
    const data = filteredData.slice(0, 10)

    setDataShow(data)
  }, [searchFlight])

  // End of Get Data Flight Booking

  // fetch data hotel
  const fetchDataHotel = async () => {
    const payloadAll = {
      id_agent: id_agent,
      booking_type: 1,
      booking_status: 1,
      search: search,
      filter: filter
    }

    const payloadOnGoing = {
      id_agent: id_agent,
      booking_type: 1,
      booking_status: 2,
      search: search,
      filter: filter
    }

    const payloadCompleted = {
      id_agent: id_agent,
      booking_type: 1,
      booking_status: 3,
      search: search,
      filter: filter
    }

    const payloadCanceled = {
      id_agent: id_agent,
      booking_type: 1,
      booking_status: 4,
      search: search,
      filter: filter
    }

    try {
      // fetch data using promise all
      const [dataAll, dataOnGoing, dataCompleted, dataCanceled] =
        await Promise.all([
          callAPI(
            '/agent-report/data',
            'POST',
            payloadAll,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadOnGoing,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadCompleted,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadCanceled,
            true
          )
        ])

      // console.log(`data all:`, dataAll);

      const updatedTabs = {
        "All": dataAll.data,
        "On Going": dataOnGoing.data,
        "Completed": dataCompleted.data,
        "Canceled": dataCanceled.data
      }

      setTabs(updatedTabs)
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  }

  //Fetch data car
  const fetchDataCar = async () => {
    const payloadAll = {
      id_agent: id_agent,
      booking_type: 3,
      booking_status: 1,
      search: searchCar,
      filter: filter
    }

    const payloadOnGoing = {
      id_agent: id_agent,
      booking_type: 3,
      booking_status: 2,
      search: searchCar,
      filter: filter
    }

    const payloadCompleted = {
      id_agent: id_agent,
      booking_type: 3,
      booking_status: 3,
      search: searchCar,
      filter: filter
    }

    const payloadCanceled = {
      id_agent: id_agent,
      booking_type: 3,
      booking_status: 4,
      search: searchCar,
      filter: filter
    }

    try {
      // fetch data using promise all
      const [dataAll, dataOnGoing, dataCompleted, dataCanceled] =
        await Promise.all([
          callAPI(
            '/agent-report/data',
            'POST',
            payloadAll,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadOnGoing,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadCompleted,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadCanceled,
            true
          )
        ])

      console.log(`data all:`, dataAll);

      const updatedTabs = {
        "All": dataAll.data,
        "On Going": dataOnGoing.data,
        "Completed": dataCompleted.data,
        "Canceled": dataCanceled.data
      }

      setTabs(updatedTabs)
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  }

  //Fetch data tour
  const fetchDataTour = async () => {
    const payloadAll = {
      id_agent: id_agent,
      booking_type: 4,
      booking_status: 1,
      search: searchTour,
      filter: filter
    }

    const payloadOnGoing = {
      id_agent: id_agent,
      booking_type: 4,
      booking_status: 2,
      search: searchTour,
      filter: filter
    }

    const payloadCompleted = {
      id_agent: id_agent,
      booking_type: 4,
      booking_status: 3,
      search: searchTour,
      filter: filter
    }

    const payloadCanceled = {
      id_agent: id_agent,
      booking_type: 4,
      booking_status: 4,
      search: searchTour,
      filter: filter
    }

    try {
      // fetch data using promise all
      const [dataAll, dataOnGoing, dataCompleted, dataCanceled] =
        await Promise.all([
          callAPI(
            '/agent-report/data',
            'POST',
            payloadAll,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadOnGoing,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadCompleted,
            true
          ),
          callAPI(
            '/agent-report/data',
            'POST',
            payloadCanceled,
            true
          )
        ])

      console.log(`data all:`, dataAll);

      const updatedTabs = {
        "All": dataAll.data,
        "On Going": dataOnGoing.data,
        "Completed": dataCompleted.data,
        "Canceled": dataCanceled.data
      }

      setTabs(updatedTabs)
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (!id_agent) return

    if (selectedMenu === 'hotel') {
      fetchDataHotel()
    }
    if (selectedMenu === 'car') {
      fetchDataCar()
    }
    if (selectedMenu === 'tour') {
      fetchDataTour()
    }
  }, [id_agent, selectedMenu, search, searchCar, searchTour, filter])

  //set menu to all when selected menu change
  useEffect(() => {
    setSelectedTab(Object.keys(tabs)[0])
  }, [selectedMenu])

  // Handle for filter
  const handleFilter = (value) => {
    if (value !== filter) {
      setFilter(Number(value));

      if (value === 1) setDisplayFilter("Today");
      if (value === 2) setDisplayFilter("This Week");
      if (value === 3) setDisplayFilter("This Month");
      if (value === 4) setDisplayFilter("This Year");
    }

    setShowReviewDropdown(false);
  };

  //Print handle function
  const ReportRef = useRef(null);
  const handleSavePrint = async () => {
    const componentRef = ReportRef.current;

    if (!componentRef) {
      console.error('Cannot find the component reference');
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await html2canvas(componentRef);

      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Report File - goforumrah.com.pdf');

    } catch (error) {
      console.error('Error generating PDF:', error.message);
    }
  };

  return (
    <Layout>
      <AgentNavbar />
      <div className="agent-report__header">
        <div className="container">
          <div className="agent-report__header-wrapper">
            <h3 className="agent-report__header-title">Report</h3>
            <div className="agent-report__header-split">
              <div className="agent-report__menu">
                <button
                  className={`btn ${'hotel' === selectedMenu ? 'active' : ''}`}
                  onClick={() => setSelectedMenu('hotel')}>
                  Hotel
                  <SVGIcon src={Icons.Hotel} width={20} height={20} className="" />
                </button>
                <button
                  className={`btn ${'flight' === selectedMenu ? 'active' : ''}`}
                  onClick={() => setSelectedMenu('flight')}>
                  Flight
                  <SVGIcon src={Icons.Flight} width={20} height={20} className="" />
                </button>
                <button
                  className={`btn ${'car' === selectedMenu ? 'active' : ''}`}
                  onClick={() => setSelectedMenu('car')}>
                  Book Transfer
                  <SVGIcon src={Icons.Car} width={20} height={20} className="" />
                </button>
                <button
                  className={`btn ${'tour' === selectedMenu ? 'active' : ''}`}
                  onClick={() => setSelectedMenu('tour')}>
                  Tour Package
                  <SVGIcon src={Icons.SunHorizon} width={20} height={20} className="" />
                </button>

              </div>
              <button className="btn btn-sm btn-success" onClick={handleSavePrint}>
                Export
                <SVGIcon src={Icons.Upload} width={18} height={18} className="" />
              </button>
            </div>
            {['hotel', 'car', 'tour'].includes(selectedMenu) && (
              <div className="agent-report__menu tabs">
                {Object.keys(tabs).map((tab, index) => (
                  <button
                    key={index}
                    className={`btn ${tab === selectedTab ? 'active' : ''}`}
                    onClick={() => setSelectedTab(tab)}>
                    {tab}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="agent-dashboard">
        <div className="container">
          <div className="agent-dashboard__wrapper">

            <div className="admin-partner__wrapper" style={{ marginBottom: '2rem' }}>
              <div className="admin-partner__header">
                <div className="admin-partner__header-split">
                  <div className="admin-header__search">
                    {/* <input name="text" className="form-control" placeholder="Search"
                      onChange={(e) => setSearch(e.target.value)}
                    /> */}
                    {selectedMenu === 'hotel' && (
                      <input name="text" className="form-control" placeholder="Search"
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    )}
                    {selectedMenu === 'car' && (
                      <input name="text" className="form-control" placeholder="Search"
                        onChange={(e) => setSearchCar(e.target.value)}
                      />
                    )}
                    {selectedMenu === 'tour' && (
                      <input name="text" className="form-control" placeholder="Search"
                        onChange={(e) => setSearchTour(e.target.value)}
                      />
                    )}

                    {selectedMenu === 'flight' && (
                      <input value={searchFlight} name="text" className="form-control" placeholder="Search"
                        onChange={(e) => setSearchFlight(e.target.value)}
                      />
                    )}
                    <SVGIcon src={Icons.Search} width={20} height={20} />
                  </div>
                  {['hotel', 'car', 'tour'].includes(selectedMenu) && (
                    <>
                      <div className="admin-partner__header-separator"></div>
                      <div className="custom-dropdown">
                        <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                          <SVGIcon src={Icons.Filter} width={20} height={20} />
                          <div style={{ whiteSpace: "nowrap" }}>{displayFilter}</div>
                          <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                        </div>
                        <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                          <div className="custom-dropdown-menu__options">
                            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                              onClick={() => handleFilter(1)}
                            >
                              Today
                            </Link>
                            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                              onClick={() => handleFilter(2)}
                            >
                              This Week
                            </Link>
                            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                              onClick={() => handleFilter(3)}
                            >
                              This Month
                            </Link>
                            <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                              onClick={() => handleFilter(4)}
                            >
                              This Year
                            </Link>
                          </div>
                        </DropdownMenu>
                      </div>
                    </>
                  )}

                </div>
              </div>

              {loading ? (
                <LoadingOverlay />
              ) : (
                <>
                  <div className="admin-partner__content" ref={ReportRef}>
                    {selectedMenu === 'hotel' && (
                      <table className="agent-report__table">
                        <thead>
                          <tr className="agent-report__table-list">
                            <th>ID Booking</th>
                            <th>Guest Name</th>
                            <th>Hotel</th>
                            <th>Price</th>
                            <th>Check-in</th>
                            <th>Check-out</th>
                            <th className="agent-report__table-list--center">Status</th>
                            <th className="agent-report__table-list--center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading &&
                            tabs[selectedTab].length === 0 && (
                              <tr>
                                <td colSpan={9} className="text-center">
                                  Data not found
                                </td>
                              </tr>
                            )}
                          {tabs[selectedTab].map((hotel, index) => (
                            <PartnerListHotel {...hotel} key={index} />
                          ))}
                        </tbody>
                      </table>
                    )}

                    {selectedMenu === 'car' && (
                      <table className="agent-report__table">
                        <thead>
                          <tr className="agent-report__table-list">
                            <th>ID Booking</th>
                            <th>Name</th>
                            <th>Car</th>
                            <th>Price</th>
                            <th>Pickup</th>
                            <th>Dropoff</th>
                            <th className="agent-report__table-list--center">Status</th>
                            <th className="agent-report__table-list--center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading &&
                            tabs[selectedTab].length === 0 && (
                              <tr>
                                <td colSpan={9} className="text-center">
                                  Data not found
                                </td>
                              </tr>
                            )}
                          {tabs[selectedTab].map((car, index) => (
                            <PartnerListCar {...car} key={index} />
                          ))}
                        </tbody>
                      </table>
                    )}

                    {selectedMenu === 'tour' && (
                      <table className="agent-report__table">
                        <thead>
                          <tr className="agent-report__table-list">
                            <th>ID Booking</th>
                            <th>Name</th>
                            <th>Package Name</th>
                            <th>City</th>
                            <th>Price</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th className="agent-report__table-list--center">Status</th>
                            <th className="agent-report__table-list--center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading &&
                            tabs[selectedTab].length === 0 && (
                              <tr>
                                <td colSpan={9} className="text-center">
                                  Data not found
                                </td>
                              </tr>
                            )}
                          {tabs[selectedTab].map((tour, index) => (
                            <PartnerListTour {...tour} key={index} />
                          ))}
                        </tbody>
                      </table>
                    )}

                    {selectedMenu === 'flight' && (
                      <>
                        <div className="admin-booking-flight__content">
                          {loading ? (
                            <LoadingOverlay />
                          ) : (!dataShow.length ? (
                            <div className="text-center">Sorry, there aren't any flights data.</div>
                          ) : (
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
                                  <th className="agent-report__table-list--center">Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {dataShow.map((item, index) => {
                                  const foundAirline = (airlines as any[]).find(
                                    (airline: any) =>
                                      airline.code ===
                                      item?.TripDetailsResult?.TravelItinerary?.Itineraries?.[0]?.ItineraryInfo
                                        ?.ReservationItems?.[0]?.MarketingAirlineCode
                                  );

                                  return (
                                    <PartnerListFlight
                                      key={index}
                                      id={(index + 1).toString()}
                                      customerName={item?.name}
                                      airline={foundAirline}
                                      departure={`${item?.originName} ${item?.originKey ? `(${item?.originKey})` : ''}`}
                                      departureDate={item?.originDepartureDate}
                                      returnFrom={item?.returnOrigin ? `${item?.returnOriginName} ${item?.returnOriginKey ? `(${item?.returnOriginKey})` : ''}` : '-'}
                                      returnDate={item?.returnOrigin ? item?.returnOriginDepartureDate : '-'}
                                      date={item?.bookingDate || '-'}
                                      total={`${item?.TripDetailsResult?.TravelItinerary?.TripDetailsPTC_FareBreakdowns[0]?.TripDetailsPassengerFare?.TotalFare?.Amount} ${item?.TripDetailsResult?.TravelItinerary?.TripDetailsPTC_FareBreakdowns[0]?.TripDetailsPassengerFare?.TotalFare?.CurrencyCode}`}
                                      status={item?.TripDetailsResult?.TravelItinerary?.BookingStatus}
                                      linkURL={`/agent/report/flight/${item?.MFRef}/?idCustomer=${item?.idCustomer}`}
                                    />
                                  )
                                })}
                              </tbody>
                            </table>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </div>
      <Footer />
    </Layout>
  )
}

interface PartnerListHotelProps {
  id_hotel_booking: string,
  fullname: string,
  property_name: string,
  price_amount: number,
  checkin: string,
  checkout: string,
  status: number,
  padiOn: string,
  linkURL: string,
}
const PartnerListHotel = (props: PartnerListHotelProps) => {
  const { id_hotel_booking, fullname, property_name, price_amount, checkin, checkout, status, padiOn, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)
  const router = useRouter()
  const handleRowClick = (id_hotel_booking) => {
    router.push(`/agent/report/hotel/${id_hotel_booking}`);
  }

  return (
    <tr className="agent-report__table-list">
      <td>#{id_hotel_booking}</td>
      <td>{fullname || `-`}</td>
      <td>{property_name}</td>
      <td>
        <div>
          $ {price_amount}
        </div>
      </td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon
            src={Icons.Calendar}
            width={20}
            height={20}
            className=""
          />
          {moment(checkin).format('DD/MM/YYYY')}
        </div>
      </td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon
            src={Icons.Calendar}
            width={20}
            height={20}
            className=""
          />
          {moment(checkout).format('DD/MM/YYYY')}
        </div>
      </td>
      <td>
        {(status === 0) && (
          <div className="agent-report__table-status agent-report__table-status--upcoming">Need Payment</div>
        )}
        {(status === 1) && (
          <div className="agent-report__table-status agent-report__table-status--active">Waiting Payment</div>
        )}
        {(status === 2) && (
          <div className="agent-report__table-status agent-report__table-status--completed">Confirmed</div>
        )}
        {(status === 3) && (
          <div className="agent-report__table-status agent-report__table-status--unpaid">Rejected</div>
        )}
        {(status === 4) && (
          <div className="agent-report__table-status agent-report__table-status--cancelled">Cancelled</div>
        )}
        {(status === 5) && (
          <div className="agent-report__table-status agent-report__table-status--cancelled">Suspended</div>
        )}
        {(status === 6) && (
          <div className="agent-report__table-status agent-report__table-status--completed">Completed</div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-flight__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={`/agent/report/hotel/${id_hotel_booking}`} className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                onClick={() => handleRowClick(id_hotel_booking)}
              >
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

interface PartnerListProps {
  id_car_booking: string,
  fullname: string,
  total_price: number,
  pickup: string,
  dropoff: string,
  status: number,
  linkURL: string,
  pickup_date_time: string,
  dropoff_date_time: string,
  car_brand: string,
  model: string,
  edition: string,
}
const PartnerListCar = (props: PartnerListProps) => {
  const { id_car_booking, fullname, total_price, pickup, dropoff, status, linkURL, pickup_date_time, dropoff_date_time, car_brand, model, edition } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)
  const router = useRouter()
  const handleRowClick = (id_car_booking) => {
    router.push(`/agent/report/car/${id_car_booking}`);
  }

  return (
    <tr className="agent-report__table-list">
      <td>#{id_car_booking}</td>
      <td>{fullname || `-`}</td>
      <td>{car_brand} {model} {edition}</td>
      <td>
        <div>
          ${total_price}
        </div>
      </td>
      <td className="text-start">
        <div className="admin-booking-car__table-list--pickup">
          <p>{pickup}</p>
          <p className="admin-booking-car__table-list--date">
            {moment(pickup_date_time).format('ddd, DD MMM YY')}
          </p>
        </div>
      </td>
      <td className="text-start">
        <div className="admin-booking-car__table-list--pickup">
          <p>{dropoff}</p>
          <p className="admin-booking-car__table-list--date">
            {moment(dropoff_date_time).format('ddd, DD MMM YY')}
          </p>
        </div>
      </td>
      <td>
        {(status === 0) && (
          <div className="agent-report__table-status agent-report__table-status--upcoming">NeedPayment</div>
        )}
        {(status === 1) && (
          <div className="agent-report__table-status agent-report__table-status--active">WaitingPayment</div>
        )}
        {(status === 2) && (
          <div className="agent-report__table-status agent-report__table-status--completed">Confirmed</div>
        )}
        {(status === 3) && (
          <div className="agent-report__table-status agent-report__table-status--unpaid">Rejected</div>
        )}
        {(status === 4) && (
          <div className="agent-report__table-status agent-report__table-status--cancelled">Cancelled</div>
        )}
        {(status === 5) && (
          <div className="agent-report__table-status agent-report__table-status--unpaid">Suspended</div>
        )}
        {(status === 6) && (
          <div className="agent-report__table-status agent-report__table-status--completed">Completed</div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-flight__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={'#'} className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                onClick={() => handleRowClick(id_car_booking)}
              >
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

interface PartnerListProps {
  id_tour_booking: string,
  fullname: string,
  package_name: string,
  total_price: number,
  start_date: string,
  end_date: string,
  status: number,
  linkURL: string,
  city: string
}
const PartnerListTour = (props: PartnerListProps) => {
  const { id_tour_booking, fullname, total_price, start_date, end_date, status, linkURL, package_name, city } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)
  const router = useRouter()
  const handleRowClick = (id_tour_booking) => {
    router.push(`/agent/report/tour/${id_tour_booking}`);
  }

  return (
    <tr className="agent-report__table-list">
      <td>#{id_tour_booking}</td>
      <td>{fullname || `-`}</td>
      <td>{package_name}</td>
      <td>{city}</td>
      <td>
        <div>
          ${total_price}
        </div>
      </td>
      <td className="text-start">
        <div className="admin-partner__table-list--icon">
          <SVGIcon
            src={Icons.Calendar}
            width={20}
            height={20}
            className=""
          />
          {moment(start_date).format('DD/MM/YYYY')}
        </div>
      </td>
      <td className="text-start">
        <div className="admin-partner__table-list--icon">
          <SVGIcon
            src={Icons.Calendar}
            width={20}
            height={20}
            className=""
          />
          {moment(end_date).format('DD/MM/YYYY')}
        </div>
      </td>
      <td>
        {(status === 0) && (
          <div className="agent-report__table-status agent-report__table-status--upcoming">NeedPayment</div>
        )}
        {(status === 1) && (
          <div className="agent-report__table-status agent-report__table-status--active">WaitingPayment</div>
        )}
        {(status === 2) && (
          <div className="agent-report__table-status agent-report__table-status--completed">Confirmed</div>
        )}
        {(status === 3) && (
          <div className="agent-report__table-status agent-report__table-status--unpaid">Rejected</div>
        )}
        {(status === 4) && (
          <div className="agent-report__table-status agent-report__table-status--cancelled">Cancelled</div>
        )}
        {(status === 5) && (
          <div className="agent-report__table-status agent-report__table-status--completed">Completed</div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-flight__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={'#'} className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                onClick={() => handleRowClick(id_tour_booking)}
              >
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

interface PartnerListFlightProps {
  id: string,
  customerName: string,
  airline: {
    image: string,
    name: string
  },
  departure: string,
  departureDate: string,
  returnFrom: string,
  returnDate: string,
  date: string,
  total: string,
  status: string,
  linkURL: string,
}
const PartnerListFlight = (props: PartnerListFlightProps) => {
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
          <img className="admin-booking-flight__table-list--icon" src={airline?.image || Images.Placeholder} alt="Review Image" width={20} height={20} />
          {airline?.name}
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
        <div className="admin-booking-flight__table-status admin-booking-flight__table-status--ongoing">{status}</div>
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-flight__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={linkURL} className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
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