import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import { useEffect, useState } from "react";
import DropdownMenu from "@/components/elements/dropdownMenu";
import SVGIcon from "@/components/elements/icons";
import { Icons } from "@/types/enums";
import Link from "next/link";
import { callAPI } from "@/lib/axiosHelper";
import moment from "moment";

export default function BookingHotel() {
  const tabs = {
    All: null,
    Ongoing: [0, 1],
    Complete: 2,
    Canceled: [3, 4],
  };

  const [dataCarBooking, setDataCarBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0]);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [search, setsearch] = useState("");
  const [filter, setFilter] = useState(4);
  const [displayFilter, setDisplayFilter] = useState("This Year");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setIsLoading(true);
    const getDataCarBooking = async () => {
      const { data, ok, error } = await callAPI(
        `/admin-car-booking/data`,
        "POST",
        { filter: filter, search: search },
        true
      );
      if (error) {
        console.log(error);
        setIsLoading(false);
      }
      if (data && ok) {
        setDataCarBooking(data);
        setIsLoading(false);
      }
    };

    getDataCarBooking();
    setCurrentPage(1);
  }, [filter, search]);

  const filteredData =
    selectedTab === "All"
      ? dataCarBooking?.data
      : dataCarBooking?.data.filter((item) => {
          if (selectedTab === "Ongoing") {
            return tabs[selectedTab].includes(item.status);
          } else if (selectedTab === "Canceled") {
            return tabs[selectedTab].includes(item.status);
          } else {
            return item.status === tabs[selectedTab];
          }
        });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData?.slice(indexOfFirstItem, indexOfLastItem);

  const handleFilter = (value) => {
    if (value !== filter) {
      setFilter(value);

      if (value === 1) setDisplayFilter("Today");
      if (value === 2) setDisplayFilter("This Week");
      if (value === 3) setDisplayFilter("This Month");
      if (value === 4) setDisplayFilter("This Year");
    }

    setShowFilterDropdown(false);
  };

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
                        className={`btn ${tab === selectedTab ? "active" : ""}`}
                        onClick={() => setSelectedTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-booking-car__header-separator"></div>
                  <div className="admin-header__search">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search"
                      onChange={(e) => setsearch(e.target.value)}
                    />
                    <SVGIcon src={Icons.Search} width={20} height={20} />
                  </div>
                </div>
                <div className="custom-dropdown">
                  <div
                    onClick={() => setShowFilterDropdown(true)}
                    className="custom-dropdown-toggle"
                  >
                    <SVGIcon src={Icons.Filter} width={20} height={20} />
                    <div style={{ whiteSpace: "nowrap" }}>{displayFilter}</div>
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
                        onClick={() => handleFilter(1)}
                        className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        Today
                      </Link>
                      <Link
                        href={"#"}
                        onClick={() => handleFilter(2)}
                        className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        This Week
                      </Link>
                      <Link
                        href={"#"}
                        onClick={() => handleFilter(3)}
                        className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        This Month
                      </Link>
                      <Link
                        href={"#"}
                        onClick={() => handleFilter(4)}
                        className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        This Year
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
              </div>
              <div className="admin-booking-car__content">
                <table className="admin-booking-car__table">
                  <thead>
                    <tr className="admin-booking-car__table-list">
                      <th>No</th>
                      <th>Name</th>
                      <th>Car Type</th>
                      <th>Pick Up</th>
                      <th>Drop Off</th>
                      <th>Date </th>
                      <th className="admin-booking-car__table-list--center">
                        Status
                      </th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading && (
                      <tr>
                        <td colSpan={8} className="text-center">
                          Loading...
                        </td>
                      </tr>
                    )}
                    {!isLoading &&
                      currentItems &&
                      currentItems.map((item, index) => (
                        <PartnerList {...item} no={index + 1} key={index} />
                      ))}

                    {!isLoading &&
                      currentItems &&
                      currentItems.length === 0 && (
                        <tr>
                          <td colSpan={8} className="text-center">
                            Data not found
                          </td>
                        </tr>
                      )}
                  </tbody>
                </table>
              </div>
              <div className="admin-booking-car__pagination">
                <div className="pagination">
                  <button
                    type="button"
                    className="pagination__button pagination__button--arrow"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
                  </button>
                  {Array.from(
                    { length: Math.ceil(filteredData?.length / itemsPerPage) },
                    (_, i) => (
                      <button
                        type="button"
                        className={`pagination__button ${
                          currentPage === i + 1 ? "active" : ""
                        }`}
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    className="pagination__button pagination__button--arrow"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={
                      currentPage ===
                      Math.ceil(filteredData?.length / itemsPerPage)
                    }
                  >
                    <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  );
}

const BookingSummary = () => {
  const [dataSummary, setDataSummary] = useState(null);

  useEffect(() => {
    if (dataSummary) return;
    const getData = async () => {
      const { ok, error, data } = await callAPI(
        `/admin-car-booking/summary`,
        "GET",
        {},
        true
      );
      if (error) {
        console.log(error);
      }
      if (ok && data) {
        setDataSummary(data);
      }
    };

    getData();
  }, [dataSummary]);

  return (
    <div className="admin-booking-car__summary">
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">Revenue</p>
          <SVGIcon
            src={Icons.Money}
            width={20}
            height={20}
            className="admin-booking-car__summary-header-icon"
          />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">
            $ {dataSummary?.total_revenue}
          </p>
          <div
            className={`admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap${
              dataSummary?.percentage_total_revenue >= 0
                ? "--success"
                : "--unsuccessfull"
            }`}
          >
            <p className="admin-booking-car__summary-content-recap--text">
              {dataSummary?.percentage_total_revenue}%
            </p>
            <SVGIcon
              src={
                dataSummary?.percentage_total_revenue >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${
                dataSummary?.percentage_total_revenue >= 0
                  ? "admin-booking-car__summary-header-icon"
                  : "summary-header-icon--unsuccessfull"
              }`}
            />
          </div>
        </div>
      </div>
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">
            Total Booking
          </p>
          <SVGIcon
            src={Icons.Book}
            width={20}
            height={20}
            className="admin-booking-car__summary-header-icon"
          />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">
            {dataSummary?.total_booking}
          </p>
          <div
            className={`admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap${
              dataSummary?.percentage_total_booking >= 0
                ? "--success"
                : "--unsuccessfull"
            }`}
          >
            <p className="admin-booking-car__summary-content-recap--text">
              {dataSummary?.percentage_total_booking}%
            </p>
            <SVGIcon
              src={
                dataSummary?.percentage_total_booking >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${
                dataSummary?.percentage_total_booking >= 0
                  ? "admin-booking-car__summary-header-icon"
                  : "summary-header-icon--unsuccessfull"
              }`}
            />
          </div>
        </div>
      </div>
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">
            Booking Cancelled
          </p>
          <SVGIcon
            src={Icons.BookingCancel}
            width={20}
            height={20}
            className="admin-booking-car__summary-header-icon"
          />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">
            {dataSummary?.booking_canceled}
          </p>
          <div
            className={`admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap${
              dataSummary?.percentage_booking_canceled >= 0
                ? "--success"
                : "--unsuccessfull"
            }`}
          >
            <p className="admin-booking-car__summary-content-recap--text">
              {dataSummary?.percentage_booking_canceled}%
            </p>
            <SVGIcon
              src={
                dataSummary?.percentage_booking_canceled >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${
                dataSummary?.percentage_booking_canceled >= 0
                  ? "admin-booking-car__summary-header-icon"
                  : "summary-header-icon--unsuccessfull"
              }`}
            />
          </div>
        </div>
      </div>
      <div className="admin-booking-car__summary-box">
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-header-text">
            Booking Complete
          </p>
          <SVGIcon
            src={Icons.BookingComplete}
            width={20}
            height={20}
            className="admin-booking-car__summary-header-icon"
          />
        </div>
        <div className="admin-booking-car__summary-row">
          <p className="admin-booking-car__summary-content-value">
            {dataSummary?.booking_complete}
          </p>
          <div
            className={`admin-booking-car__summary-content-recap admin-booking-car__summary-content-recap${
              dataSummary?.percentage_booking_complete >= 0
                ? "--success"
                : "--unsuccessfull"
            }`}
          >
            <p className="admin-booking-car__summary-content-recap--text">
              {dataSummary?.percentage_booking_complete}%
            </p>
            <SVGIcon
              src={
                dataSummary?.percentage_booking_complete >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${
                dataSummary?.percentage_booking_complete >= 0
                  ? "admin-booking-car__summary-header-icon"
                  : "summary-header-icon--unsuccessfull"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface PartnerListProps {
  id_car_booking: number;
  fullname: string;
  pickup: string;
  pickup_date_time: string;
  dropoff: string;
  dropoff_date_time: string;
  created_at: string;
  status: number;
  no: number;
}
const PartnerList = (props: PartnerListProps) => {
  const {
    id_car_booking,
    fullname,
    pickup,
    pickup_date_time,
    dropoff,
    dropoff_date_time,
    created_at,
    status,
    no,
  } = props;
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false);

  function formatDate(date) {
    return moment(date).format("ddd, DD MMM YY");
  }

  function date(date) {
    return moment(date).format("DD / MM / YY");
  }

  return (
    <tr className="admin-booking-car__table-list">
      <td>{no}</td>
      <td className="text-start">{fullname}</td>
      <td>(Waiting response)</td>
      <td className="text-start">
        <div className="admin-booking-car__table-list--pickup">
          <p>{pickup}</p>
          <p className="admin-booking-car__table-list--date">
            {formatDate(pickup_date_time)}
          </p>
        </div>
      </td>
      <td className="text-start">
        <div className="admin-booking-car__table-list--pickup">
          <p>{dropoff}</p>
          <p className="admin-booking-car__table-list--date">
            {formatDate(dropoff_date_time)}
          </p>
        </div>
      </td>
      <td>
        <div className="admin-booking-car__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />
          {date(pickup_date_time)}
        </div>
      </td>
      <td>
        {status === 0 && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--waiting">
            Ongoing
          </div>
        )}
        {status === 1 && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--waiting">
            Ongoing
          </div>
        )}
        {status === 2 && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--paid">
            Complete
          </div>
        )}
        {status === 3 && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--canceled">
            Canceled
          </div>
        )}
        {status === 4 && (
          <div className="admin-booking-car__table-status admin-booking-car__table-status--canceled">
            Canceled
          </div>
        )}
      </td>
      <td>
        <div className="custom-dropdown">
          <div
            onClick={() => setShowActionDropdown(true)}
            className="custom-dropdown-toggle admin-booking-car__table-dropdown"
          >
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu
            show={showActionDropdown}
            setShow={setShowActionDropdown}
            className="admin-booking-car__header-dropdown-menu"
            style={{ marginTop: 8, marginLeft: -110, width: 155 }}
          >
            <div className="custom-dropdown-menu__options">
              <Link
                href={`/admin/booking/car/detail/${id_car_booking}`}
                className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-booking-car__dropdown-menu-option-details">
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
                className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-booking-car__dropdown-menu-option-delete">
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
