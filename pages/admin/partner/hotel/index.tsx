import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useEffect, useState } from "react"
import { useRouter } from 'next/router'
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { StaticImageData } from "next/image"
import useFetch from "@/hooks/useFetch"
import { Images } from "@/types/enums"
import { format } from 'date-fns';
import moment from "moment"
import { callAPI } from "@/lib/axiosHelper"
import React, { useRef } from "react";
import axios from 'axios';
import { number } from "yup"


export default function PartnerHotel() {
  // Proggres Bar
  const [proggresBar, setProggresBar] = useState(0)

  const handleFile = (event) => {

    const formdata = new FormData();
    axios.post('/admin/partner/hotel', formdata, {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      onUploadProgress: event => {
        console.log(event.loaded)
        setProggresBar(Math.floor(100 * event.loaded) / 100)
      }
    }).then(res => console.log("SUCCESS!", res))
      .catch(err => console.log("ERROR!", err))
  }

  const router = useRouter();
  // Retrive Data from API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hotelStatus = ['Need Review', 'Active', 'Not Active', 'Declined'];

  //For Tabs
  const [tabs, setTabs] = useState({
    'All': [],
    'Need Review': [],
    'Active': [],
    'Not Active': [],
    'Declined': []
  });
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)
  const [dataHotel, setDataHotel] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10; // Number of items per page


  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]); // Trigger the fetch when the currentPage changes

  const fetchData = async (page) => {
    const payloadAll = {
      status: null,
      show_per_page: itemsPerPage
    };
    const payloadNeedReview = {
      status: 0,
      show_per_page: itemsPerPage
    };
    const payloadNotActive = {
      status: 1,
      show_per_page: itemsPerPage
    };
    const payloadActive = {
      status: 2,
      show_per_page: itemsPerPage
    };
    const payloadDeclined = {
      status: 3,
      show_per_page: itemsPerPage
    };

    try {
      // Fetch data for all tabs using Promise.all
      const [dataAll, dataNeedReview, dataActive, dataNotActive, dataDeclined] = await Promise.all([
        callAPI(`/admin-hotel-business/hotel-partner?page=${page}`, 'POST', payloadAll, true),
        callAPI(`/admin-hotel-business/hotel-partner?page=${page}`, 'POST', payloadNeedReview, true),
        callAPI(`/admin-hotel-business/hotel-partner?page=${page}`, 'POST', payloadActive, true),
        callAPI(`/admin-hotel-business/hotel-partner?page=${page}`, 'POST', payloadNotActive, true),
        callAPI(`/admin-hotel-business/hotel-partner?page=${page}`, 'POST', payloadDeclined, true),
      ]);

      setDataHotel(dataAll.data);
      // Process data for each tab
      const updatedTabs = {
        'All': formatHotelData(dataAll.data.data),
        'Need Review': formatHotelData(dataNeedReview.data.data),
        'Active': formatHotelData(dataActive.data.data),
        'Not Active': formatHotelData(dataNotActive.data.data),
        'Declined': formatHotelData(dataDeclined.data.data),
      };

      // Calculate the total number of pages based on the total count and items per page
      const totalCount = dataAll.data.total; // You can choose any of the data objects; they should have the same total count.
      const totalPages = Math.ceil(totalCount / itemsPerPage);
      // Set the total pages in the state
      setTotalPages(totalPages);

      setTabs(updatedTabs);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
      console.log(error);
    }
  };

  const formatHotelData = (hotelData) => {
    return hotelData.map((hotel, index) => ({
      number: index + 1,
      id: hotel.id_hotel,
      businessName: hotel.property_name,
      ownerName: 'John Doe',
      location: `${hotel.city}, ${hotel.country}`,
      type: 'Hotel',
      status: Math.floor(Math.random() * 4),
      lastActive: '2min',
      linkURL: '/admin/partner/hotel'
    }));
  };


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
      <AdminLayout pageTitle="Hotel Partner">
        <div className="container">
          <div className="admin-partner">
            <PartnerSummary />
            <div className="admin-partner__wrapper">
              <div className="custom-dropdown">
                <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-partner__table-dropdown--hotel">
                  <SVGIcon src={Icons.More} width={20} height={20} className="" />
                </div>
                <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-hotel__header-dropdown-menu custom-dropdown-menu__partner-hotel" style={{ marginTop: 5, marginLeft: -110, width: 155 }}>
                  <div className="custom-dropdown-menu__options">
                    <div className="progress" style={{ height: "4px", borderRadius: "0" }}>
                      <div className="progress-bar progress-bar-stripped progress-bar-animated"
                        role="proggresbar" aria-label="proggresbar" aria-valuenow={proggresBar}
                        aria-valuemin={0} aria-valuemax={100} style={{ width: `${proggresBar}%`, backgroundColor: "#1cb78d" }}
                      >
                      </div>
                    </div>
                    <label htmlFor="ImportData" className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                      <div className="admin-booking-hotel__dropdown-menu-option-details">
                        <SVGIcon src={Icons.File} width={20} height={20} className="" />
                        <p>Import</p>
                      </div>
                      <input type="file" id="ImportData" onChange={handleFile} hidden />
                    </label>
                  </div>
                </DropdownMenu>
              </div>
              <div className="admin-partner__header">
                <div className="admin-partner__header-split">
                  <div className="admin-partner__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${tab === selectedTab ? 'active' : ''}`}
                        onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-partner__header-separator"></div>
                  <div className="admin-partner__header-search">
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
                  <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, width: 180 }}>
                    <div className="custom-dropdown-menu__options">
                      <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        Today
                      </Link>
                      <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Week
                      </Link>
                      <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                        This Month
                      </Link>
                    </div>
                  </DropdownMenu>
                </div>
                {/* <button type="button" className="btn btn-sm btn-success">
                  Add Hotel
                  <SVGIcon src={Icons.Plus} width={20} height={20} className="" />                
                </button> */}
              </div>
              <div className="admin-partner__content">
                <table className="admin-partner__table">
                  <thead>
                    <tr className="admin-partner__table-list">
                      <th>No.</th>
                      <th>Business Name</th>
                      <th>Owner Name</th>
                      <th>Location</th>
                      <th>Type</th>
                      <th className="admin-partner__table-list--center">Status</th>
                      <th>Last Active</th>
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
          </div>
          <nav aria-label="Page navigation example">
            <div className="search-transfer__pagination">
              <div className="pagination">
                <button
                  type="button"
                  className="pagination__button pagination__button--arrow"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`pagination__button ${i + 1 === currentPage ? 'active' : ''}`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  className="pagination__button pagination__button--arrow"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                </button>
              </div>
            </div>
          </nav>
        </div>
      </AdminLayout >
    </Layout >
  )
}
const PartnerSummary = () => {
  const [partnerData, setPartnerData] = useState(null);

  useEffect(() => {
    // Check if personalData or hotelData is already available
    if (partnerData) return;
    const fetchStatistic = async () => {
      const { status, data, ok, error } = await callAPI('/admin-hotel-business/hotel-partner-statistic', 'GET', null, true);
      setPartnerData(data);
    };

    fetchStatistic();
  }, []);
  console.log('partnerData : ', partnerData);

  return (
    <div className="admin-partner__summary">
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Listed Partner</p>
          <SVGIcon src={Icons.Hotel} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">{partnerData?.listed_partner}</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">{partnerData?.listed_partner_percentage}%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-partner__summary-header-icon" />
          </div>
        </div>
      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">New Partner</p>
          <SVGIcon src={Icons.UserPlus} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">{partnerData?.new_partner}</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">{partnerData?.new_partner_percentage}%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-partner__summary-header-icon" />
          </div>
        </div>
      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Active Partner</p>
          <SVGIcon src={Icons.UserFocus} width={20} height={20} className="admin-partner__summary-header-icon" />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">{partnerData?.active_partner}</p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">{partnerData?.active_partner_percentage}%</p>
            <SVGIcon src={Icons.TrendUp} width={20} height={20} className="admin-partner__summary-header-icon" />
          </div>
        </div>
      </div>
    </div>
  )
}

interface PartnerListProps {
  number: number,
  id: string,
  businessName: string,
  ownerName: string,
  location: string,
  lastActive: string,
  type: string,
  status: number,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { number, id, businessName, ownerName, location, type, status, lastActive, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)


  return (
    <tr className="admin-partner__table-list">
      <td>{number}</td>
      <td>{businessName}</td>
      <td>{ownerName}</td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.MapPinOutline} width={20} height={20} className="" />
          {location}
        </div>
      </td>
      <td>{type}</td>
      <td>
        {(status === 0) && (
          <div className="admin-partner__table-status admin-partner__table-status--waiting">Need Review</div>
        )}
        {(status === 1) && (
          <div className="admin-partner__table-status admin-partner__table-status--paid">Active</div>
        )}
        {(status === 2) && (
          <div className="admin-partner__table-status admin-partner__table-status--ongoing">Not Active</div>
        )}
        {(status === 3) && (
          <div className="admin-partner__table-status admin-partner__table-status--canceled">Declined</div>
        )}
      </td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.CircleTime} width={20} height={20} className="" />
          {lastActive} ago
        </div>
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-partner__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-hotel__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={`/admin/partner/hotel/${id}`} className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <div className="admin-customer__dropdown-separator"></div>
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