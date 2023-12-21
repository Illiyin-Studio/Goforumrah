import Layout from "@/components/layout";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import UserLayout from "@/components/user/layout";
import React, { useEffect, useState } from "react";
import SVGIcon from "@/components/elements/icons";
import { Icons, Images, Services } from "@/types/enums";
import ManageCard from "@/components/pages/manage/manageCard";
import { useSession } from "next-auth/react";
import { callAPI, callMystiflyAPI } from "@/lib/axiosHelper";
import moment from "moment";
import DropdownMenu from "@/components/elements/dropdownMenu";
import Link from "next/link";

const MyBooking = () => {
  const { data: session, status } = useSession();

  const [loading, setLoading] = useState<boolean>(true);
  const [mystiflyBookings, setMystiflyBookings] = useState<any[]>([]);
  const [mystiflyBookingIDs, setMystiflyBookingIDs] = useState<string[]>([]);
  const [hotelBookings, setHotelBookings] = useState<any[]>([]);
  const [carBookings, setCarBookings] = useState<any[]>([]);
  const bookingStatus = ["Payment Needed", "Credit Card Not Verified", "Confirmed", "Rejected", "Cancelled", "Check In", "Check Out"];

  const [selectedFilter, setSelectedFilter] = useState("Filter");
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [selectedSort, setSelectedSort] = useState(1);
  const [showSortDropdown, setShowSortDropdown] = useState<boolean>(false);

  useEffect(() => {
    if (!mystiflyBookingIDs.length) return;

    (async () => {
      const bookings = await Promise.all(
        mystiflyBookingIDs
          .map(async (MFRef) => {
            const { ok, data, status, error } = await callMystiflyAPI({
              url: "https://restapidemo.myfarebox.com/api/TripDetails/" + MFRef,
              method: "GET",
            });

            return ok && data?.Data ? data.Data : null;
          })
          .filter((value) => value)
      );

      setMystiflyBookings(bookings);
    })();
  }, [mystiflyBookingIDs]);

  useEffect(() => {
    setLoading(true);

    if (!(status === "authenticated") || !session) return;

    (async () => {
      await Promise.all([
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI(
              "/flight-booking/show",
              "POST",
              { id_customer: session.user.id, sort: selectedSort },
              true
            );

            if (ok && data) {
              if (data?.length) setMystiflyBookingIDs(data.map((item) => item?.mfref).filter((value) => value));
            }

            // TODO: Add an error exception when the data isn't retrieved or error occurred
            // console.error(error)

            resolve(true);
          } catch (error) {
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI(
              "/hotel-booking/show",
              "POST",
              { id_customer: session.user.id, sort: selectedSort },
              true
            );

            if (ok && data) {
              const updatedData = await Promise.all(
                data.map(async (item) => {
                  const {
                    ok,
                    data: hotel_booking_details,
                    error,
                  } = await callAPI(
                    "/hotel-booking/detail",
                    "POST",
                    { id_hotel_booking: item.id_hotel_booking },
                    true
                  );
                  return { ...item, hotel_booking_details };
                })
              );

              setHotelBookings(updatedData);
            }

            // TODO: Add an error exception when the data isn't retrieved or error occurred
            // console.error(error)

            resolve(true);
          } catch (error) {
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const { ok, data, error } = await callAPI(
              "/car-business-booking/show-booking",
              "POST",
              { id_customer: session.user.id, sort: selectedSort },
              true
            );

            if (ok && data) {
              setCarBookings(data);
            }

            // TODO: Add an error exception when the data isn't retrieved or error occurred
            // console.error(error)

            resolve(true);
          } catch (error) {
            reject(error);
          }
        }),
      ]);

      setLoading(false);
    })();
  }, [status, selectedSort]);

  const handleSelectedFilter = (selectedFilter) => {
    setSelectedFilter(selectedFilter);
    setShowFilterDropdown(false);
  };

  const handleSelectedSort = (selectedSort) => {
    setSelectedSort(selectedSort);
    setShowSortDropdown(false);
  };

  return (
    <Layout>
      <Navbar showCurrency={true} />
      <UserLayout activeMenu="booking" header={{ title: "Back", url: "/" }}>
        {loading ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">
            Loading...
          </div>
        ) : !mystiflyBookings.length &&
        !hotelBookings.length &&
        !carBookings.length ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">
            You don't have any active booking.
          </div>
        ) : (
          <div className="search-hotel__content">
            <div className="search-hotel__content-header">
              <div className="search-hotel__content-header-title">
                {selectedFilter === "Filter" &&
                  `Showing ${
                    (mystiflyBookings?.length || 0) +
                    (hotelBookings?.length || 0) +
                    (carBookings?.length || 0)
                  } data from bookings`
                }

                {selectedFilter === "Flight" &&
                  `Showing ${mystiflyBookings.length} data from flight bookings`}
                {selectedFilter === "Hotel" &&
                  `Showing ${hotelBookings.length} data from hotel bookings`}
                {selectedFilter === "Car" &&
                  `Showing ${carBookings.length} data from car bookings`}
              </div>
              <div className="d-flex flex-row align-items-center">
                <div className="pe-2">
                  <div className="custom-dropdown">
                    <div
                      onClick={() => setShowFilterDropdown(true)}
                      className="custom-dropdown-toggle"
                    >
                      <SVGIcon src={Icons.Filter} width={20} height={20} />
                      <div style={{ whiteSpace: "nowrap" }}>
                        {selectedFilter}
                      </div>
                      <SVGIcon
                        src={Icons.ArrowDown}
                        width={16}
                        height={16}
                        className="dropdown-toggle-arrow"
                      />
                    </div>
                    <DropdownMenu
                      show={showFilterDropdown}
                      setShow={setShowFilterDropdown}
                      className="admin-booking-car__header-dropdown-menu"
                      style={{ marginTop: 8, width: 180 }}
                    >
                      <div className="custom-dropdown-menu__options">
                        <Link
                          href={"#"}
                          onClick={() => handleSelectedFilter("Flight")}
                          className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          Flight
                        </Link>
                        <Link
                          href={"#"}
                          onClick={() => handleSelectedFilter("Hotel")}
                          className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          Hotel
                        </Link>
                        <Link
                          href={"#"}
                          onClick={() => handleSelectedFilter("Car")}
                          className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          Car
                        </Link>
                      </div>
                    </DropdownMenu>
                  </div>
                </div>
                <div className="ps-1">
                  <div className="custom-dropdown">
                    <div
                      onClick={() => setShowSortDropdown(true)}
                      className="custom-dropdown-toggle"
                    >
                      <div>
                        Sort by: {selectedSort === 1 ? "Newest" : "Oldest"}
                      </div>
                      <SVGIcon
                        src={Icons.ArrowDown}
                        width={16}
                        height={16}
                        className="dropdown-toggle-arrow"
                      />
                    </div>
                    <DropdownMenu
                      show={showSortDropdown}
                      setShow={setShowSortDropdown}
                      className="admin-booking-car__header-dropdown-menu"
                      style={{ marginTop: 8, width: 180 }}
                    >
                      <div className="custom-dropdown-menu__options">
                        <Link
                          href={"#"}
                          onClick={() => handleSelectedSort(1)}
                          className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          Newest
                        </Link>
                        <Link
                          href={"#"}
                          onClick={() => handleSelectedSort(2)}
                          className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          Oldest
                        </Link>
                      </div>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>
            <div className="search-hotel__content-list">
              {selectedFilter === "Filter" ? (
                <>
                  {!!mystiflyBookings.length &&
                    mystiflyBookings.map((data, index) => {
                      const itineraries =
                        data?.TripDetailsResult?.TravelItinerary?.Itineraries[0]
                          ?.ItineraryInfo?.ReservationItems;

                      return (
                        <ManageCard
                          key={index}
                          type={Services.Flights}
                          image={Images.Placeholder}
                          orderId={
                            data?.TripDetailsResult?.TravelItinerary?.MFRef ||
                            ""
                          }
                          name={{
                            from:
                              data?.TripDetailsResult?.TravelItinerary
                                ?.Origin || "",
                            to:
                              data?.TripDetailsResult?.TravelItinerary
                                ?.Destination || "",
                          }}
                          status={
                            data?.TripDetailsResult?.TravelItinerary
                              ?.BookingStatus || ""
                          }
                          tenant={
                            itineraries?.length
                              ? itineraries
                                .map(
                                  (itinerary) =>
                                    itinerary?.MarketingAirlineCode ||
                                    itinerary?.OperatingAirlineCode ||
                                    null
                                )
                                .filter(
                                  (value, index, array) =>
                                    value && array.indexOf(value) === index
                                )
                                .join(", ")
                              : ""
                          }
                          desc={{
                            date:
                              itineraries?.length &&
                                itineraries[0]?.DepartureDateTime
                                ? moment(
                                  itineraries[0].DepartureDateTime
                                ).format("ddd, DD MMM YYYY")
                                : "",
                            time:
                              itineraries?.length &&
                                itineraries[0]?.DepartureDateTime
                                ? moment(
                                  itineraries[0].DepartureDateTime
                                ).format("HH:mm")
                                : "",
                            people: data?.TripDetailsResult?.TravelItinerary
                              ?.PassengerInfos?.length
                              ? `${data?.TripDetailsResult?.TravelItinerary?.PassengerInfos?.length} passenger`
                              : "",
                          }}
                          linkURL="#"
                          id_booking={
                            data?.TripDetailsResult?.TravelItinerary?.MFRef ||
                            ""
                          }
                        />
                      );
                    })}

                  {!!hotelBookings?.length && hotelBookings?.map((item, index) => (
                    <ManageCard
                      key={index}
                      type={Services.Hotel}
                      image={item?.hotel?.profile_icon ? item?.hotel?.profile_icon : item?.hotel?.hotel_photo[0]?.photo ? item?.hotel?.hotel_photo[0]?.photo : Images.Placeholder}
                      orderId={item?.id_hotel_booking}
                      name={{
                        name: item?.hotel_booking_details?.hotel?.property_name,
                      }}
                      status={ item.reservation_status == 1 ? bookingStatus[5] : item?.reservation_status == 2 ? bookingStatus[6] : bookingStatus[item?.status] }
                      location={`Hotel in ${item?.hotel_booking_details?.hotel?.city}, ${item?.hotel_booking_details?.hotel?.country}`}
                      id_booking={item?.id_hotel_booking}
                      desc={{
                        date: moment(item?.checkin).format("ddd, DD MMM YYYY"),
                        people: `${1} Guest`,
                        duration: `${moment(item?.checkout).diff(
                          moment(item?.checkin),
                          "days"
                        )} day`,
                      }}
                      linkURL="#"
                    />
                  ))}

                  {!!carBookings?.length && carBookings?.map((item, index) => (
                    <ManageCard
                      key={index}
                      type={Services.BookTransfer}
                      image={Images.Placeholder}
                      orderId={item?.id_car_booking}
                      name={{ name: `${item?.car_brand} ${item?.edition}` }}
                      status={bookingStatus[item?.status]}
                      tenant={`I don't know :(  :(  :(`}
                      id_booking={item?.id_car_booking}
                      desc={{
                        date: moment(item?.pickup_date_time).format(
                          "ddd, DD MMM YYYY"
                        ),
                        vehicle: `${1} Car`,
                        duration: `${item?.total_day_for_rent} day`,
                      }}
                      linkURL="#"
                    />
                  ))}
                </>
              ) : (
                <>
                  {selectedFilter === "Flight" &&
                    !!mystiflyBookings.length &&
                    mystiflyBookings.map((data, index) => {
                      const itineraries =
                        data?.TripDetailsResult?.TravelItinerary?.Itineraries[0]
                          ?.ItineraryInfo?.ReservationItems;

                      return (
                        <ManageCard
                          key={index}
                          type={Services.Flights}
                          image={Images.Placeholder}
                          orderId={
                            data?.TripDetailsResult?.TravelItinerary?.MFRef ||
                            ""
                          }
                          name={{
                            from:
                              data?.TripDetailsResult?.TravelItinerary
                                ?.Origin || "",
                            to:
                              data?.TripDetailsResult?.TravelItinerary
                                ?.Destination || "",
                          }}
                          status={
                            data?.TripDetailsResult?.TravelItinerary
                              ?.BookingStatus || ""
                          }
                          tenant={
                            itineraries.length
                              ? itineraries
                                .map(
                                  (itinerary) =>
                                    itinerary?.MarketingAirlineCode ||
                                    itinerary?.OperatingAirlineCode ||
                                    null
                                )
                                .filter(
                                  (value, index, array) =>
                                    value && array.indexOf(value) === index
                                )
                                .join(", ")
                              : ""
                          }
                          desc={{
                            date:
                              itineraries.length &&
                                itineraries[0]?.DepartureDateTime
                                ? moment(
                                  itineraries[0].DepartureDateTime
                                ).format("ddd, DD MMM YYYY")
                                : "",
                            time:
                              itineraries.length &&
                                itineraries[0]?.DepartureDateTime
                                ? moment(
                                  itineraries[0].DepartureDateTime
                                ).format("HH:mm")
                                : "",
                            people: data?.TripDetailsResult?.TravelItinerary
                              ?.PassengerInfos?.length
                              ? `${data?.TripDetailsResult?.TravelItinerary?.PassengerInfos?.length} passenger`
                              : "",
                          }}
                          linkURL="#"
                          id_booking={
                            data?.TripDetailsResult?.TravelItinerary?.MFRef ||
                            ""
                          }
                        />
                      );
                    })}

                  {selectedFilter === "Hotel" &&
                    hotelBookings.map((item, index) => (
                      <ManageCard
                        key={index}
                        type={Services.Hotel}
                        image={Images.Placeholder}
                        orderId={item?.id_hotel_booking}
                        name={{
                          name: item?.hotel_booking_details?.hotel
                            ?.property_name,
                        }}
                        status={ item.reservation_status == 1 ? bookingStatus[5] : item?.reservation_status == 2 ? bookingStatus[6] : bookingStatus[item?.status] }
                        location={`Hotel in ${item?.hotel_booking_details?.hotel?.city}, ${item?.hotel_booking_details?.hotel?.country}`}
                        id_booking={item?.id_hotel_booking}
                        desc={{
                          date: moment(item?.checkin).format(
                            "ddd, DD MMM YYYY"
                          ),
                          people: `${1} Guest`,
                          duration: `${moment(item?.checkout).diff(
                            moment(item?.checkin),
                            "days"
                          )} day`,
                        }}
                        linkURL="#"
                      />
                    ))}

                  {selectedFilter === "Car" &&
                    carBookings.map((item, index) => (
                      <ManageCard
                        key={index}
                        type={Services.BookTransfer}
                        image={Images.Placeholder}
                        orderId={item?.id_car_booking}
                        name={{ name: `${item?.car_brand} ${item?.edition}` }}
                        status={bookingStatus[item?.status]}
                        tenant={`I don't know :(  :(  :(`}
                        id_booking={item?.id_car_booking}
                        desc={{
                          date: moment(item?.pickup_date_time).format(
                            "ddd, DD MMM YYYY"
                          ),
                          vehicle: `${1} Car`,
                          duration: `${item?.total_day_for_rent} day`,
                        }}
                        linkURL="#"
                      />
                    ))}
                </>
              )}
            </div>
          </div>
        )}
      </UserLayout>
      <Footer />
    </Layout>
  );
};

const ManageList = () => {
  const manages = [
    {
      type: Services.Flights,
      image: Images.Placeholder,
      orderId: "123456789",
      name: { from: "Jakarta", to: "Jeddah" },
      status: "check-in",
      tenant: "Emirates airlines",
      desc: { date: "Sun, 27 Oct 2022", time: "16.30", people: "1 Adult" },
      linkURL: "#",
      id_booking: 1,
    },
    {
      type: Services.Hotel,
      image: Images.Placeholder,
      orderId: "123456789",
      name: { name: "Sheraton Makkah Jabal Al Kaaba" },
      status: "confirm",
      location: "Hotel in Ayjad, Makkah",
      desc: {
        date: "Sun, 27 Oct 2022",
        people: "2 Guest",
        duration: "2 Guest",
      },
      linkURL: "#",
      id_booking: 1,
    },
    {
      type: Services.BookTransfer,
      image: Images.Placeholder,
      orderId: "123456789",
      name: { name: "Mercedez-Benz E-Class Estate" },
      status: "check-in",
      tenant: "Green Motion Rental",
      desc: { date: "Sun, 27 Oct 2022", vehicle: "1 Car", duration: "1 day" },
      linkURL: "#",
      id_booking: 1,
    },
  ];

  return (
    <div className="search-hotel__content-list">
      {manages.map((manages, index) => (
        <ManageCard {...manages} key={index} />
      ))}
    </div>
  );
};

export default MyBooking;
