import Layout from '@/components/layout';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import UserLayout from '@/components/user/layout';
import React, { useEffect, useState } from 'react';
import SVGIcon from '@/components/elements/icons';
import { Icons, Images, Services } from '@/types/enums';
import ManageCard from '@/components/pages/manage/manageCard';
import { useSession } from 'next-auth/react';
import { callAPI, callMystiflyAPI } from '@/lib/axiosHelper';
import moment from 'moment';
import DropdownMenu from "@/components/elements/dropdownMenu";
import Link from "next/link";
import LoadingOverlay from '@/components/loadingOverlay';

const MyBooking = () => {
  const { data: session, status } = useSession();

  const [loading, setLoading] = useState<boolean>(true);
  const [mystiflyBookings, setMystiflyBookings] = useState<any[]>([]);
  const [mystiflyBookingIDs, setMystiflyBookingIDs] = useState<string[]>([]);
  const [hotelBookings, setHotelBookings] = useState<any[]>([]);
  const [carBookings, setCarBookings] = useState<any[]>([]);
  const bookingStatus = ['Payment Needed', 'Credit Card Not Verified', 'Confirmed', 'Rejected', 'Cancelled'];

  const [filter, setFilter] = useState(["Flight", "Hotel", "Car Business"]);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [selectedSort, setSelectedSort] = useState(1);
  const [showSortDropdown, setShowSortDropdown] = useState<boolean>(false);

  // Pagination Settings
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setLoading(true);

    if (!(status === 'authenticated') || !session) return;

    (async () => {
      const { ok, data, error } = await callAPI('/flight-booking/show', 'POST', { id_customer: session.user.id }, true);

      if (ok && data) {
        setMystiflyBookingIDs(data.map(item => item?.mfref).filter(value => value));
      }
    })();
  }, [status]);

  useEffect(() => {
    setLoading(true);

    if (!(status === 'authenticated') || !session) return;

    (async () => {
      await Promise.all([
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI('/hotel-booking/show', 'POST', { id_customer: session.user.id, sort: selectedSort }, true);

            if (ok && data) {
              const updatedData = await Promise.all(data.map(async (item) => {
                const { ok, data: hotel_booking_details, error } = await callAPI('/hotel-booking/detail', 'POST', { id_hotel_booking: item.id_hotel_booking }, true);
                return { ...item, hotel_booking_details };
              }));

              setHotelBookings(updatedData);
            }

            resolve(true);
          } catch (error) {
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI('/car-business-booking/show-booking', 'POST', { id_customer: session.user.id, sort: selectedSort }, true);

            if (ok && data) {
              setCarBookings(data);
            }

            resolve(true);
          } catch (error) {
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            if (!mystiflyBookingIDs.length) return resolve(true);

            const bookings = await Promise.all(mystiflyBookingIDs.map(async (MFRef) => {
              const { ok, data, status, error } = await callMystiflyAPI({
                url: 'https://restapidemo.myfarebox.com/api/TripDetails/' + MFRef,
                method: 'GET'
              });

              return ok && data?.Data ? data.Data : null;
            }).filter((value) => value));

            setMystiflyBookings(bookings);

            resolve(true);
          } catch (error) {
            reject(error);
          }
        }),
      ]);

      setLoading(false);
    })();
  }, [status, mystiflyBookingIDs, selectedSort]);

  const handleSelectFilter = (selectedFilter) => {
    setSelectedFilter(selectedFilter);
    setShowFilterDropdown(false);
  };

  const handleSelectSort = (selectedSort) => {
    setSelectedSort(selectedSort);
    setShowSortDropdown(false);
  };

  const getNumToShow = () => {
    if (selectedFilter === 'Flight') {
      return mystiflyBookings.length;
    } else if (selectedFilter === 'Hotel') {
      return hotelBookings.length;
    } else if (selectedFilter === 'Car Business') {
      return carBookings.length;
    } else {
      // If no filters apply, it will take the sum of all data lengths
      return mystiflyBookings.length + hotelBookings.length + carBookings.length;
    }
  };
  

  // Pagination Settings

  const numToShow = getNumToShow();
  const totalPages = Math.ceil(numToShow / itemsPerPage);
  // console.log(totalPages)

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, numToShow);
  // console.log(startIndex)
  // console.log(endIndex)

  console.log("mystiflyBookings : ",mystiflyBookings)
  console.log("hotelBookings : ",hotelBookings)
  console.log("carBookings : ",carBookings)

  const renderManageCards = () => {
    const allManageCard = [];


    if ((selectedFilter === null || selectedFilter === 'Flight') && mystiflyBookings.length > 0) {
      mystiflyBookings.slice(startIndex, endIndex).forEach((data, index) => {
        const itineraries = data?.TripDetailsResult?.TravelItinerary?.Itineraries[0]?.ItineraryInfo?.ReservationItems;
        const manageCard = (
          <ManageCard
            key={index}
            type={Services.Flights}
            image={Images.Placeholder}
            orderId={data?.TripDetailsResult?.TravelItinerary?.MFRef || ''}
            name={{ from: data?.TripDetailsResult?.TravelItinerary?.Origin || '', to: data?.TripDetailsResult?.TravelItinerary?.Destination || '' }}
            status={data?.TripDetailsResult?.TravelItinerary?.BookingStatus || ''}
            tenant={itineraries?.length ? itineraries.map((itinerary) => itinerary?.MarketingAirlineCode || itinerary?.OperatingAirlineCode || null).filter((value, index, array) => value && array.indexOf(value) === index).join(', ') : ''}
            desc={{
              date: (itineraries?.length && itineraries[0]?.DepartureDateTime) ? moment(itineraries[0].DepartureDateTime).format('ddd, DD MMM YYYY') : '',
              time: (itineraries?.length && itineraries[0]?.DepartureDateTime) ? moment(itineraries[0].DepartureDateTime).format('HH:mm') : '',
              people: data?.TripDetailsResult?.TravelItinerary?.PassengerInfos?.length ? `${data?.TripDetailsResult?.TravelItinerary?.PassengerInfos?.length} passenger` : '',
            }}
            linkURL="#"
            id_booking={data?.TripDetailsResult?.TravelItinerary?.MFRef || ''}
          />
        );

        allManageCard.push(manageCard);
      });
    }

    if ((selectedFilter === null || selectedFilter === 'Hotel') && hotelBookings.length > 0) {
      hotelBookings.slice(startIndex, endIndex).forEach((item, index) => {
        const manageCard = (
          <ManageCard
            key={index}
            type={Services.Hotel}
            image={Images.Placeholder}
            orderId={item?.id_hotel_booking}
            name={{ name: item?.hotel_booking_details?.hotel?.property_name }}
            status={bookingStatus[item?.status]}
            location={`Hotel in ${item?.hotel_booking_details?.hotel?.city}, ${item?.hotel_booking_details?.hotel?.country}`}
            id_booking={item?.id_hotel_booking}
            desc={{
              date: moment(item?.checkin).format('ddd, DD MMM YYYY'),
              people: `${1} Guest`,
              duration: `${moment(item?.checkout).diff(moment(item?.checkin), 'days')} day`
            }}
            linkURL="#"
          />
        );

        allManageCard.push(manageCard);
      });
    }

    if ((selectedFilter === null || selectedFilter === 'Car Business') && carBookings.length > 0) {
      carBookings.slice(startIndex, endIndex).forEach((item, index) => {
        const manageCard = (
          <ManageCard
            key={index}
            type={Services.BookTransfer}
            image={Images.Placeholder}
            orderId={item?.id_car_booking}
            name={{ name: `${item?.car_brand} ${item?.edition}` }}
            status={bookingStatus[item?.status]}
            tenant={`undifined`}
            id_booking={item?.id_car_booking}
            desc={{
              date: moment(item?.pickup_date_time).format('ddd, DD MMM YYYY'),
              vehicle: `${1} Car`,
              duration: `${item?.total_day_for_rent} day`
            }}
            linkURL="#"
          />
        );

        allManageCard.push(manageCard);
      });
    }

    // Slice Card to 4 items only
    // const manageDisplayedCard = allManageCard.slice(startIndex, endIndex);
    const manageDisplayedCard = allManageCard.slice(0, itemsPerPage);
    // console.log(manageDisplayedCard)

    return manageDisplayedCard;
  };

  return (
    <Layout>
      <Navbar showCurrency={true} />
      <UserLayout activeMenu='booking' header={{ title: 'Back', url: '/' }}>
        {loading ? (
          <LoadingOverlay />
        ) : (!hotelBookings.length ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">You don't have any active booking.</div>
        ) : (
          <div className="search-hotel__content">
            <div className="search-hotel__content-header">
              <div className="search-hotel__content-header-title">Showing {getNumToShow()} booking data for "{selectedFilter || 'All'}"</div>
              <div className="d-flex flex-row align-items-center">
                <div className="pe-2">
                  <div className="custom-dropdown">
                    <div onClick={() => setShowFilterDropdown(true)} className="custom-dropdown-toggle">
                      <SVGIcon src={Icons.Filter} width={20} height={20} className='me-2' />
                      <div style={{ whiteSpace: "nowrap" }}>{selectedFilter ? selectedFilter : 'Filter'}</div>
                      <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                    </div>
                    <DropdownMenu show={showFilterDropdown} setShow={setShowFilterDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                      <div className="custom-dropdown-menu__options">
                        {filter.map((value, index) => (
                          <Link key={index} href='#' onClick={() => { handleSelectFilter(value) }} className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                            {value}
                          </Link>
                        ))}
                      </div>
                    </DropdownMenu>
                  </div>
                </div>
                <div className="ps-1">
                  <div className="custom-dropdown">
                    <div onClick={() => setShowSortDropdown(true)} className="custom-dropdown-toggle">
                      <div style={{ whiteSpace: "nowrap" }}>Sort By : {selectedSort === 1 ? 'Newest' : 'Oldest'}</div>
                      <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                    </div>
                    <DropdownMenu show={showSortDropdown} setShow={setShowSortDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                      <div className="custom-dropdown-menu__options">
                        <Link href="#" onClick={() => { handleSelectSort(1) }} className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                          Newest
                        </Link>
                        <Link href="#" onClick={() => { handleSelectSort(2) }} className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                          Oldest
                        </Link>
                      </div>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>
            <div className="search-hotel__content-list">
              {renderManageCards()}
            </div>
            <div className="hotel-details__guest-pagination">
              <div className="pagination">
                <button
                  type="button"
                  className="pagination__button pagination__button--arrow"
                  onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : 1)}
                  disabled={currentPage === 1}
                >
                  <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
                </button>

                {Array.from({ length: totalPages }).map((_, index) => {
                  if (index < totalPages) {
                    if (
                      index === 0 ||
                      index === currentPage - 1 ||
                      index === currentPage ||
                      index === currentPage + 1 ||
                      index === totalPages - 1
                    ) {
                      return (
                        <button
                          key={index + 1}
                          type="button"
                          className={`pagination__button ${currentPage === index + 1 ? 'active' : ''}`}
                          onClick={() => setCurrentPage(index + 1)}
                        >
                          {index + 1}
                        </button>
                      );
                    } else if (index === currentPage + 2 || index === currentPage - 2) {
                      return (
                        <button disabled key={`ellipsis-${index}`} type="button" className="pagination__button">...</button>
                      );
                    }
                  }
                  return null;
                })}

                <button
                  type="button"
                  className="pagination__button pagination__button--arrow"
                  onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                  disabled={currentPage === totalPages}
                >
                  <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </UserLayout>
      <Footer />
    </Layout>
  );
}

export default MyBooking
