import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/layout";
import DropdownMenu from "@/components/elements/dropdownMenu";
import SVGIcon from "@/components/elements/icons";
import Link from "next/link";
import { callAPI } from "@/lib/axiosHelper";
import useFetch from "@/hooks/useFetch";
import { BlurPlaceholderImage } from "@/components/elements/images";
import { Icons, Images } from "@/types/enums";

export default function Customer() {
  const [customer, setCustomer] = useState<any>([]);
  const [search, setSearch] = useState<string>("");
  const [customerOverview, setCustomerOverview] = useState<any>(null);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<string>("thisYear"); // Current Year
  const [filterType, setFilterType] = useState<number>(4); // Current Year
  // Pagination Settings
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, customer?.length);
  const [filteredCustomer, setFilteredCustomer] = useState<any>([]);
  const visibleCustomer = filteredCustomer?.slice(startIndex, endIndex);

  useEffect(() => {
    const filteredCustomer = async () => {
      const filteredResults = searchFunction(customer, search);
      setFilteredCustomer(filteredResults);
    };

    filteredCustomer();
  }, [search, customer]);

  useEffect(() => {
    // Customer Summary
    const fetchDataCustomerOverview = async () => {
      try {
        const { status, data, ok, error } = await callAPI(
          "/admin-customer/statistic",
          "GET",
          {},
          true
        );

        if (ok) {
          setCustomerOverview(data);
          setIsLoading(false);

          fetchDataCustomerTable(data);
        }
      } catch (err) {
        console.error(err.message);
      }
    };

    // Customer Table Data
    const fetchDataCustomerTable = async (customerOverview) => {
      const { listed_customer } = customerOverview;

      const payload = {
        filter: filterType,
        show_per_page: customer.length < 8 ? listed_customer : customer.length,
        start: (currentPage - 1) * itemsPerPage,
        end: currentPage * itemsPerPage,
      };

      try {
        const { status, data, ok, error } = await callAPI(
          "/admin-customer/list",
          "POST",
          payload,
          true
        );

        if (ok) {
          const customerData = data?.data;
          const totalData = data?.total;
          const totalPageCount = Math.ceil(totalData / itemsPerPage);

          setTotalPages(totalPageCount);
          setCustomer(customerData);
          setIsLoading(false);
        }
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchDataCustomerOverview();
  }, [filterStatus, filterType]);

  const searchFunction = (customer, search) => {
    // console.log('Search query:', search);

    if (!search) {
      return customer;
    }

    const normalizedSearch = search.toLowerCase().trim();

    return customer.filter((customer) => {
      console.log(customer);
      const customerName = customer?.customer_personal?.fullname?.toLowerCase();
      const customerEmail = customer?.customer_personal?.email?.toLowerCase();
      const customerPhone = customer?.customer_personal?.phone?.toLowerCase();
      const customerLastActive = customer?.last_active;
      const customerTotalBooking = String(customer?.total_booking);

      // check if any of the fields contains the normalized search query
      return (
        customerName?.includes(normalizedSearch) ||
        customerEmail?.includes(normalizedSearch) ||
        customerPhone?.includes(normalizedSearch) ||
        customerLastActive?.includes(normalizedSearch) ||
        customerTotalBooking?.includes(normalizedSearch)
      );
    });
  };
  const handleSearchChange = (event) => {
    console.log(event.target.value);
    setSearch(event.target.value);
  };
  // Handle Filter Change
  const handleFilterChange = (selectedType, selectedStatus) => {
    setFilterType(selectedType);
    setFilterStatus(selectedStatus);
    setShowFilterDropdown(false);
    setCurrentPage(1);
  };
  return (
    <Layout>
      <AdminLayout pageTitle="Customer">
        <div className="container">
          <div className="admin-customer">
            <CustomerSummary />
            <div className="admin-customer__wrapper">
              <div className="admin-customer__header">
                <div className="admin-partner__header-search admin-customer__header-search">
                  <input
                    type="text"
                    className="form-control admin-customer__search-input"
                    placeholder="Search"
                    value={search}
                    onChange={() => handleSearchChange(event)}
                  />
                  <SVGIcon src={Icons.Search} width={20} height={20} />
                </div>
                <div className="custom-dropdown">
                  <div
                    onClick={() => setShowFilterDropdown(true)}
                    className="custom-dropdown-toggle"
                  >
                    <SVGIcon
                      src={Icons.Filter}
                      width={20}
                      height={20}
                      color="#1B1B1B"
                    />
                    {filterStatus === "today" && "Today"}
                    {filterStatus === "thisWeek" && "This Week"}
                    {filterStatus === "thisMonth" && "This Month"}
                    {filterStatus === "thisYear" && "This Year"}
                    <SVGIcon
                      src={Icons.ArrowDown}
                      width={16}
                      height={16}
                      className="dropdown-toggle-arrow"
                      color="#1B1B1B"
                    />
                  </div>
                  <DropdownMenu
                    show={showFilterDropdown}
                    setShow={setShowFilterDropdown}
                    className="admin-customer__header-dropdown-menu"
                    style={{ marginTop: 8, width: 180 }}
                  >
                    <div className="custom-dropdown-menu__options">
                      <Link
                        href="#"
                        onClick={() => handleFilterChange(1, "today")}
                        className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        Today
                      </Link>
                      <Link
                        href="#"
                        onClick={() => handleFilterChange(2, "thisWeek")}
                        className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        This Week
                      </Link>
                      <Link
                        href="#"
                        onClick={() => handleFilterChange(3, "thisMonth")}
                        className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        This Month
                      </Link>
                      <Link
                        href="#"
                        onClick={() => handleFilterChange(4, "thisYear")}
                        className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      >
                        This Year
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
              </div>
              <div className="admin-customer__content">
                <div className="">
                  <table className="admin-customer__table">
                    <thead>
                      <tr className="admin-customer__table-list">
                        <th>No.</th>
                        <th>Customer Name</th>
                        <th>Email</th>
                        <th>Location</th>
                        <th>Number phone</th>
                        <th className="admin-customer__table-header-center">
                          Status
                        </th>
                        <th>Last Active</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleCustomer?.length ? (
                        visibleCustomer?.map((customer, index) => (
                          <CustomerList
                            {...customer}
                            index={startIndex + index + 1}
                            key={index}
                          />
                        ))
                      ) : (
                        <tr className="admin-customer__table-list">
                          <td colSpan={9} className="text-center">
                            Sorry, No Customer found. Try a different search term
                            or check your filter better results.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  );
}

const CustomerSummary = () => {
  // Update the API URL for hotel booking summary
  const {
    ok: customerOk,
    loading: customerLoading,
    data: customerData,
    error: customerError,
  } = useFetch("/admin-customer/statistic", "GET", null, true);
  // Add a new useFetch for hotel booking summary
  const {
    ok: bookingOk,
    loading: bookingLoading,
    data: bookingData,
    error: bookingError,
  } = useFetch(
    "/admin-hotel-booking/summary", // New API URL for hotel booking summary
    "GET",
    null,
    true
  );

  return (
    <div className="admin-customer__summary">
      <div className="admin-customer__summary-box">
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-header-text">
            {customerLoading ? "Loading..." : "Total Customer"}
          </p>
          <SVGIcon
            src={Icons.Hotel}
            width={20}
            height={20}
            className="admin-customer__summary-header-icon"
          />
        </div>
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-content-value">
            {customerLoading
              ? "-"
              : `${customerData?.listed_customer || 0} Customer`}
          </p>
          <div className="admin-customer__summary-content-recap admin-customer__summary-content-recap--success">
            <p className="admin-customer__summary-content-recap--text">
              {customerData?.listed_customer_percentage
                ? (
                    parseFloat(customerData?.listed_customer_percentage) || 0
                  ).toFixed(2)
                : 0}
              %
            </p>
            <SVGIcon
              src={Icons.TrendUp}
              width={20}
              height={20}
              className="admin-customer__summary-header-icon"
            />
          </div>
        </div>
      </div>
      <div className="admin-customer__summary-box">
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-header-text">
            {bookingLoading ? "Loading..." : "Revenue"}
          </p>
          <SVGIcon
            src={Icons.Money}
            width={20}
            height={20}
            className="admin-customer__summary-header-icon"
          />
        </div>
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-content-value">
            {bookingLoading ? "-" : `$ ${bookingData?.total_revenue || 0}`}
          </p>
          <div className="admin-customer__summary-content-recap admin-customer__summary-content-recap--success">
            <p className="admin-customer__summary-content-recap--text">
              {bookingData?.percentage_total_revenue
                ? (
                    parseFloat(bookingData?.percentage_total_revenue) || 0
                  ).toFixed(2)
                : 0}
              %
            </p>
            <SVGIcon
              src={Icons.TrendUp}
              width={20}
              height={20}
              className="admin-customer__summary-header-icon"
            />
          </div>
        </div>
      </div>
      <div className="admin-customer__summary-box">
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-header-text">
            {customerLoading ? "Loading..." : "Total Booking"}
          </p>
          <SVGIcon
            src={Icons.ChartBar}
            width={20}
            height={20}
            className="admin-customer__summary-header-icon"
          />
        </div>
        <div className="admin-customer__summary-row">
          <p className="admin-customer__summary-content-value">
            {bookingLoading ? "-" : `${bookingData?.total_booking || 0}`}{" "}
            Transaction
          </p>
          <div className="admin-customer__summary-content-recap admin-customer__summary-content-recap--success">
            <p className="admin-customer__summary-content-recap--text">
              {bookingData?.percentage_total_booking
                ? (
                    parseFloat(bookingData?.percentage_total_booking) || 0
                  ).toFixed(2)
                : 0}
              %
            </p>
            <SVGIcon
              src={Icons.TrendUp}
              width={20}
              height={20}
              className="admin-customer__summary-header-icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// interface CustomerListProps {
//   id: string,
//   name: string,
//   phone: string,
//   email: string,
//   location: string,
//   lastActive: string,
//   status: string,
// }
interface CustomerListProps {
  id_customer: number;
  status: number;
  customer_personal: {
    fullname?: string;
    email?: string;
    phone?: string;
    country?: string;
    profile_photo?: string;
  };
  last_active: string;
  soft_delete: number;
}
const CustomerList = (props: CustomerListProps & { index: number }) => {
  const {
    index,
    id_customer,
    customer_personal,
    last_active,
    soft_delete,
    status,
  } = props;
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false);

  // // Format Last Active
  // const formatLastActive = (lastActive: string) => {
  //   const lastActiveDate = new Date(lastActive);
  //   const now = new Date();

  //   if (isNaN(lastActiveDate.getTime()) || isNaN(now.getTime())) {
  //     return 'Invalid date';
  //   }

  //   const differenceInYears: number = Math.floor((now.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60 * 24 * 365));

  //   if (differenceInYears > 0) {
  //     return `${differenceInYears} ${differenceInYears === 1 ? 'Year' : 'Years'} ago`;
  //   }

  //   const differenceInDays: number = Math.floor((now.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60 * 24));

  //   if (differenceInDays > 0) {
  //     return `${differenceInDays} ${differenceInDays === 1 ? 'Day' : 'Days'} ago`;
  //   }

  //   const differenceInHours: number = Math.floor((now.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60));

  //   if (differenceInHours > 0) {
  //     return `${differenceInHours} ${differenceInHours === 1 ? 'Hour' : 'Hours'} ago`;
  //   }

  //   const differenceInMinutes: number = Math.floor((now.getTime() - lastActiveDate.getTime()) / (1000 * 60));
  //   return `${differenceInMinutes} ${differenceInMinutes === 1 ? 'Minute' : 'Minutes'} ago`;
  // };

  return (
    <tr className="admin-customer__table-list">
      <td>{index < 10 ? `0${index}` : index}</td>
      <td>
        <div className="admin-customer__table-name">
          {customer_personal?.fullname || "NULLNAME"}
        </div>
      </td>
      <td>{customer_personal?.email || "NULLEMAIL"}</td>
      <td>
        <div className="admin-customer__table-list--icon">
          <BlurPlaceholderImage
            className="admin-business__card-header-info-image"
            src={customer_personal?.profile_photo}
            alt={Images.Placeholder}
            width={24}
            height={24}
          />
          {customer_personal?.country || "NULLLOCATION"}
        </div>
      </td>
      <td>{customer_personal?.phone || "NULLPHONE"}</td>
      <td>
        {status === 0 && (
          <div className="admin-partner__table-status admin-partner__table-status--waiting mx-0">
            Need Review
          </div>
        )}
        {status === 1 && (
          <div className="admin-partner__table-status admin-partner__table-status--paid mx-0">
            Active
          </div>
        )}
        {status === 9 && (
          <div className="admin-partner__table-status admin-partner__table-status--ongoing">
            Suspended
          </div>
        )}
      </td>
      <td>
        <div className="admin-customer__table-list--icon">
          <SVGIcon src={Icons.CircleTime} width={20} height={20} className="" />
          {last_active}
        </div>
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
                href="/admin/customer/details"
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
              <div className="admin-customer__dropdown-separator"></div>
              <Link
                href="#"
                className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon
                    src={Icons.Disabled}
                    width={20}
                    height={20}
                    className=""
                    color="#1B1B1B"
                  />
                  <p>Suspend</p>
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
