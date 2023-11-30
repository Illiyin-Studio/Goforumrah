import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import { useState } from "react";
import DropdownMenu from "@/components/elements/dropdownMenu";
import SVGIcon from "@/components/elements/icons";
import { Icons } from "@/types/enums";
import Link from "next/link";
import useFetch from "@/hooks/useFetch";
import moment from "moment";
import LoadingOverlay from "@/components/loadingOverlay";

interface HotelBookingItem {
  id_hotel_booking: number;
  id_hotel: number;
  customer_name: string;
  hotel_name: string;
  room_type: string;
  street_address: string;
  checkin: string;
  status: number;
  total_room: number;
}

const BOOKING_STATUSES = [
  "Waiting for Payment",
  "Ongoing",
  "Confirmed",
  "Rejected",
  "Cancelled",
];

export default function BookingHotel() {
  const tabs = {
    All: [
      {
        id: "01",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "12 / 06 / 22",
        total: "2 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "02",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "13 / 06 / 22",
        total: "4 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "03",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "1 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "04",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "2 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "05",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "15 / 06 / 22",
        total: "1 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "06",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "16 / 06 / 22",
        total: "1 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "07",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "17 / 06 / 22",
        total: "2 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "08",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "19 / 06 / 22",
        total: "3 Room",
        status: "1",
        linkURL: "#",
      },
    ],
    Ongoing: [
      {
        id: "01",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "12 / 06 / 22",
        total: "2 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "02",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "13 / 06 / 22",
        total: "4 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "03",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "1 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "04",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "2 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "05",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "15 / 06 / 22",
        total: "1 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "06",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "16 / 06 / 22",
        total: "1 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "07",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "17 / 06 / 22",
        total: "2 Room",
        status: "3",
        linkURL: "#",
      },
      {
        id: "08",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "19 / 06 / 22",
        total: "3 Room",
        status: "3",
        linkURL: "#",
      },
    ],
    Pending: [
      {
        id: "01",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "12 / 06 / 22",
        total: "2 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "02",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "13 / 06 / 22",
        total: "4 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "03",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "1 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "04",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "2 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "05",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "15 / 06 / 22",
        total: "1 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "06",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "16 / 06 / 22",
        total: "1 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "07",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "17 / 06 / 22",
        total: "2 Room",
        status: "0",
        linkURL: "#",
      },
      {
        id: "08",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "19 / 06 / 22",
        total: "3 Room",
        status: "0",
        linkURL: "#",
      },
    ],
    Complete: [
      {
        id: "01",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "12 / 06 / 22",
        total: "2 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "02",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "13 / 06 / 22",
        total: "4 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "03",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "1 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "04",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "2 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "05",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "15 / 06 / 22",
        total: "1 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "06",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "16 / 06 / 22",
        total: "1 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "07",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "17 / 06 / 22",
        total: "2 Room",
        status: "1",
        linkURL: "#",
      },
      {
        id: "08",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "19 / 06 / 22",
        total: "3 Room",
        status: "1",
        linkURL: "#",
      },
    ],
    Canceled: [
      {
        id: "01",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "12 / 06 / 22",
        total: "2 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "02",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "13 / 06 / 22",
        total: "4 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "03",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "1 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "04",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "14 / 06 / 22",
        total: "2 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "05",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "15 / 06 / 22",
        total: "1 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "06",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "16 / 06 / 22",
        total: "1 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "07",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "17 / 06 / 22",
        total: "2 Room",
        status: "2",
        linkURL: "#",
      },
      {
        id: "08",
        customerName: "John Doe",
        type: "Double or Twin Room",
        hotelName: "Sheraton Hotel",
        location: "Makkah, Saudi Arab",
        date: "19 / 06 / 22",
        total: "3 Room",
        status: "2",
        linkURL: "#",
      },
    ],
  };
  const [selectedTab, setSelectedTab] = useState<number>(-1);
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false);
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false);

  const {
    ok,
    loading,
    data,
    error,
  }: {
    ok: boolean;
    loading: boolean;
    data: HotelBookingItem[];
    error: string;
  } = useFetch("/admin-hotel-booking/show-all", "GET", null, true);

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [search, setSearch] = useState<string>("");
  const [filter, setFilter] = useState<number>(-1);

  const filteredData = (data || []).filter(
    ({
      customer_name,
      hotel_name,
      room_type,
      street_address,
      checkin,
      status,
      total_room,
    }) => {
      const isFilteredTabs = selectedTab > -1 ? status === selectedTab : true;

      const isSearch = search
        ? (customer_name || "").toLowerCase().includes(search.toLowerCase()) ||
          (hotel_name || "").toLowerCase().includes(search.toLowerCase()) ||
          (room_type || "").toLowerCase().includes(search.toLowerCase()) ||
          (street_address || "").toLowerCase().includes(search.toLowerCase())
        : true;

      const isDateFiltered =
        filter > -1
          ? (filter === 0 && moment(checkin).isSame(new Date(), "day")) ||
            (filter === 1 && moment(checkin).isSame(new Date(), "week")) ||
            (filter === 2 && moment(checkin).isSame(new Date(), "month")) ||
            (filter === 3 && moment(checkin).isSame(new Date(), "year"))
          : true;

      return isFilteredTabs && isSearch && isDateFiltered;
    }
  );

  const pageCounts = Math.ceil(filteredData.length / itemsPerPage);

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
                    <button
                      className={`btn ${selectedTab === -1 ? "active" : ""}`}
                      onClick={() => setSelectedTab(-1)}
                    >
                      All
                    </button>
                    {BOOKING_STATUSES.map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${
                          selectedTab === index ? "active" : ""
                        }`}
                        onClick={() => setSelectedTab(index)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  {/* <div className="admin-booking-hotel__header-separator"></div> */}
                </div>
                <div className="admin-header-wrapper d-flex gap-4">
                  <div className="admin-header__search">
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      type="text"
                      className="form-control"
                      placeholder="Search"
                    />
                    <SVGIcon src={Icons.Search} width={20} height={20} />
                  </div>
                  <div className="custom-dropdown">
                    <div
                      onClick={() => setShowReviewDropdown(true)}
                      className="custom-dropdown-toggle"
                    >
                      <SVGIcon src={Icons.Filter} width={20} height={20} />
                      <div style={{ whiteSpace: "nowrap" }}>This Month</div>
                      <SVGIcon
                        src={Icons.ArrowDown}
                        width={16}
                        height={16}
                        className="dropdown-toggle-arrow"
                      />
                    </div>
                    <DropdownMenu
                      show={showReviewDropdown}
                      setShow={setShowReviewDropdown}
                      className="admin-booking-hotel__header-dropdown-menu"
                      style={{ marginTop: 8, width: 180 }}
                    >
                      <div className="custom-dropdown-menu__options">
                        <a
                          type="button"
                          onClick={() => {
                            setFilter(-1);
                            setShowReviewDropdown(false);
                          }}
                          className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          All
                        </a>
                        <a
                          type="button"
                          onClick={() => {
                            setFilter(0);
                            setShowReviewDropdown(false);
                          }}
                          className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          Today
                        </a>
                        <a
                          type="button"
                          onClick={() => {
                            setFilter(1);
                            setShowReviewDropdown(false);
                          }}
                          className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          This Week
                        </a>
                        <a
                          type="button"
                          onClick={() => {
                            setFilter(2);
                            setShowReviewDropdown(false);
                          }}
                          className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          This Month
                        </a>
                        <a
                          type="button"
                          onClick={() => {
                            setFilter(3);
                            setShowReviewDropdown(false);
                          }}
                          className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                        >
                          This Year
                        </a>
                      </div>
                    </DropdownMenu>
                  </div>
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
                        <th className="admin-booking-hotel__table-list--center">
                          Total Room
                        </th>
                        <th className="admin-booking-hotel__table-list--center">
                          Status
                        </th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {error ? (
                        <tr className="admin-booking-hotel__table-list">
                          <td colSpan={9} style={{ textAlign: "center" }}>
                            {error || "Unknown error"}
                          </td>
                        </tr>
                      ) : loading ? (
                        <tr className="admin-booking-hotel__table-list">
                          <LoadingOverlay />
                        </tr>
                      ) : filteredData.length ? (
                        filteredData.map(
                          (item, index) =>
                            index >= (currentPage - 1) * itemsPerPage &&
                            index < currentPage * itemsPerPage && (
                              <PartnerList
                                {...item}
                                index={index}
                                key={`table-row-index-${index}`}
                              />
                            )
                        )
                      ) : (
                        <tr className="admin-booking-hotel__table-list">
                          <td colSpan={9} style={{ textAlign: "center" }}>
                            There's no data found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {!loading && !!filteredData.length && (
                <div className="admin-booking-hotel__pagination">
                  <div className="pagination">
                    <button
                      type="button"
                      onClick={() =>
                        currentPage > 1 && setCurrentPage(currentPage - 1)
                      }
                      className="pagination__button pagination__button--arrow"
                      style={{
                        transform: "rotate(90deg)",
                        cursor: currentPage === 1 ? "default" : "pointer",
                      }}
                    >
                      <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                    </button>
                    {Array.from({ length: pageCounts }, (_, i) => i + 1).map(
                      (number) => {
                        const isCloseToCurrent =
                          number >= currentPage - 2 &&
                          number <= currentPage + 2;
                        const hasMoreOnLeft =
                          number !== 1 && number === currentPage - 3;
                        const hasMoreOnRight =
                          number !== pageCounts && number === currentPage + 3;
                        const isFirst = number === 1;
                        const isLast = number === pageCounts;

                        const isVisible =
                          isCloseToCurrent ||
                          hasMoreOnLeft ||
                          hasMoreOnRight ||
                          isFirst ||
                          isLast;

                        return (
                          isVisible && (
                            <button
                              key={number}
                              onClick={() =>
                                !(hasMoreOnLeft || hasMoreOnRight) &&
                                setCurrentPage(number)
                              }
                              type="button"
                              className={`pagination__button ${
                                number === currentPage ? "active" : ""
                              }`}
                              style={{
                                cursor:
                                  hasMoreOnLeft || hasMoreOnRight
                                    ? "default"
                                    : "pointer",
                              }}
                            >
                              {hasMoreOnLeft || hasMoreOnRight ? "..." : number}
                            </button>
                          )
                        );
                      }
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        currentPage < pageCounts &&
                        setCurrentPage(currentPage + 1)
                      }
                      className="pagination__button pagination__button--arrow"
                      style={{
                        transform: "rotate(-90deg)",
                        cursor:
                          currentPage === pageCounts ? "default" : "pointer",
                      }}
                    >
                      <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  );
}

const BookingSummary = () => {
  const { ok, loading, data, error } = useFetch(
    "/admin-hotel-booking/summary",
    "GET",
    null,
    true
  );

  return (
    <div className="admin-booking-hotel__summary">
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">
            {loading ? "Loading..." : "Revenue"}
          </p>
          <SVGIcon
            src={Icons.Money}
            width={20}
            height={20}
            className="admin-booking-hotel__summary-header-icon"
          />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">
            {loading ? "-" : `$ ${data?.total_revenue || 0}`}
          </p>
          {!loading && (
            <div
              className={`admin-booking-hotel__summary-content-recap ${
                data?.percentage_total_revenue > 0
                  ? "admin-booking-hotel__summary-content-recap--success"
                  : data?.percentage_total_revenue < 0
                  ? "admin-booking-hotel__summary-content-recap--unsuccessfull"
                  : ""
              }`}
            >
              <p className="admin-booking-hotel__summary-content-recap--text">
                {data?.percentage_total_revenue
                  ? (parseFloat(data?.percentage_total_revenue) || 0).toFixed(2)
                  : 0}
                %
              </p>
              {data?.percentage_total_revenue > 0 && (
                <SVGIcon
                  src={Icons.TrendUp}
                  width={20}
                  height={20}
                  className="admin-booking-hotel__summary-header-icon"
                />
              )}
              {data?.percentage_total_revenue < 0 && (
                <SVGIcon
                  src={Icons.TrendDown}
                  width={20}
                  height={20}
                  className="summary-header-icon--unsuccessfull"
                />
              )}
            </div>
          )}
        </div>
      </div>
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">
            {loading ? "Loading..." : "Total Booking"}
          </p>
          <SVGIcon
            src={Icons.Book}
            width={20}
            height={20}
            className="admin-booking-hotel__summary-header-icon"
          />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">
            {loading ? "-" : `${data?.total_booking || 0}`}
          </p>
          {!loading && (
            <div
              className={`admin-booking-hotel__summary-content-recap ${
                data?.percentage_total_booking > 0
                  ? "admin-booking-hotel__summary-content-recap--success"
                  : data?.percentage_total_booking < 0
                  ? "admin-booking-hotel__summary-content-recap--unsuccessfull"
                  : ""
              }`}
            >
              <p className="admin-booking-hotel__summary-content-recap--text">
                {data?.percentage_total_booking
                  ? (parseFloat(data?.percentage_total_booking) || 0).toFixed(2)
                  : 0}
                %
              </p>
              {data?.percentage_total_booking > 0 && (
                <SVGIcon
                  src={Icons.TrendUp}
                  width={20}
                  height={20}
                  className="admin-booking-hotel__summary-header-icon"
                />
              )}
              {data?.percentage_total_booking < 0 && (
                <SVGIcon
                  src={Icons.TrendDown}
                  width={20}
                  height={20}
                  className="summary-header-icon--unsuccessfull"
                />
              )}
            </div>
          )}
        </div>
      </div>
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">
            {loading ? "Loading..." : "Booking Cancelled"}
          </p>
          <SVGIcon
            src={Icons.BookingCancel}
            width={20}
            height={20}
            className="admin-booking-hotel__summary-header-icon"
          />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">
            {loading ? "-" : `${data?.booking_canceled || 0}`}
          </p>
          {!loading && (
            <div
              className={`admin-booking-hotel__summary-content-recap ${
                data?.percentage_booking_canceled > 0
                  ? "admin-booking-hotel__summary-content-recap--success"
                  : data?.percentage_booking_canceled < 0
                  ? "admin-booking-hotel__summary-content-recap--unsuccessfull"
                  : ""
              }`}
            >
              <p className="admin-booking-hotel__summary-content-recap--text">
                {data?.percentage_booking_canceled
                  ? (
                      parseFloat(data?.percentage_booking_canceled) || 0
                    ).toFixed(2)
                  : 0}
                %
              </p>
              {data?.percentage_booking_canceled > 0 && (
                <SVGIcon
                  src={Icons.TrendUp}
                  width={20}
                  height={20}
                  className="admin-booking-hotel__summary-header-icon"
                />
              )}
              {data?.percentage_booking_canceled < 0 && (
                <SVGIcon
                  src={Icons.TrendDown}
                  width={20}
                  height={20}
                  className="summary-header-icon--unsuccessfull"
                />
              )}
            </div>
          )}
        </div>
      </div>
      <div className="admin-booking-hotel__summary-box">
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-header-text">
            {loading ? "Loading..." : "Booking Complete"}
          </p>
          <SVGIcon
            src={Icons.BookingComplete}
            width={20}
            height={20}
            className="admin-booking-hotel__summary-header-icon"
          />
        </div>
        <div className="admin-booking-hotel__summary-row">
          <p className="admin-booking-hotel__summary-content-value">
            {loading ? "-" : `${data?.booking_complete || 0}`}
          </p>
          {!loading && (
            <div
              className={`admin-booking-hotel__summary-content-recap ${
                data?.percentage_booking_complete > 0
                  ? "admin-booking-hotel__summary-content-recap--success"
                  : data?.percentage_booking_complete < 0
                  ? "admin-booking-hotel__summary-content-recap--unsuccessfull"
                  : ""
              }`}
            >
              <p className="admin-booking-hotel__summary-content-recap--text">
                {data?.percentage_booking_complete
                  ? (
                      parseFloat(data?.percentage_booking_complete) || 0
                    ).toFixed(2)
                  : 0}
                %
              </p>
              {data?.percentage_booking_complete > 0 && (
                <SVGIcon
                  src={Icons.TrendUp}
                  width={20}
                  height={20}
                  className="admin-booking-hotel__summary-header-icon"
                />
              )}
              {data?.percentage_booking_complete < 0 && (
                <SVGIcon
                  src={Icons.TrendDown}
                  width={20}
                  height={20}
                  className="summary-header-icon--unsuccessfull"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PartnerList = (props: HotelBookingItem & { index: number }) => {
  const {
    id_hotel_booking,
    customer_name,
    hotel_name,
    room_type,
    street_address,
    checkin,
    total_room,
    status,
    index,
  } = props;
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false);

  return (
    <tr
      key={`table-row-index-${index}`}
      className="admin-booking-hotel__table-list"
    >
      <td>{index + 1}</td>
      <td>{customer_name}</td>
      <td>{hotel_name}</td>
      <td>{room_type}</td>
      <td>
        <div className="admin-booking-hotel__table-list--icon">
          <SVGIcon
            src={Icons.MapPinOutline}
            width={20}
            height={20}
            className=""
          />
          {street_address}
        </div>
      </td>
      <td>
        <div className="admin-booking-hotel__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />
          {moment(checkin).isValid()
            ? moment(checkin).format("DD / MM / YY")
            : "-"}
        </div>
      </td>
      <td>
        <div className="admin-booking-hotel__table-list--icon admin-booking-hotel__table-list--room">
          <SVGIcon src={Icons.Door} width={20} height={20} className="" />
          {total_room}
        </div>
      </td>
      <td>
        {status === 0 && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--waiting">
            {BOOKING_STATUSES[status]}
          </div>
        )}
        {status === 1 && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--ongoing">
            {BOOKING_STATUSES[status]}
          </div>
        )}
        {status === 2 && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--paid">
            {BOOKING_STATUSES[status]}
          </div>
        )}
        {status === 3 && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--canceled">
            {BOOKING_STATUSES[status]}
          </div>
        )}
        {status === 4 && (
          <div className="admin-booking-hotel__table-status admin-booking-hotel__table-status--canceled">
            {BOOKING_STATUSES[status]}
          </div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div
            onClick={() => setShowActionDropdown(true)}
            className="custom-dropdown-toggle admin-booking-hotel__table-dropdown"
          >
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu
            show={showActionDropdown}
            setShow={setShowActionDropdown}
            className="admin-booking-hotel__header-dropdown-menu"
            style={{ marginTop: 8, marginLeft: -110, width: 155 }}
          >
            <div className="custom-dropdown-menu__options">
              <Link
                href={`/admin/booking/hotel/detail?id=${id_hotel_booking}`}
                className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon
                    src={Icons.Eye}
                    width={20}
                    height={20}
                    className=""
                  />
                  <p>See Details</p>
                </div>
              </Link>
              <Link
                href="#"
                className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-booking-hotel__dropdown-menu-option-delete">
                  <SVGIcon
                    src={Icons.Trash}
                    width={20}
                    height={20}
                    className=""
                  />
                  <p>Delete</p>
                </div>
              </Link>
            </div>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
};
