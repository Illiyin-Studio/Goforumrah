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


export default function PartnerHotel() {
  const router = useRouter();
  // Retrive Data from API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hotelStatus = ['Need Review', 'Active', 'Not Active', 'Declined'];

  //For Tabs
  const [tabs, setTabs] = useState({
    'All': [
      { id: '01', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
    ],
    'Need Review': [
      { id: '01', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '0', lastActive: '2min', linkURL: '#' },
    ],
    'Active': [
      { id: '01', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '1', lastActive: '2min', linkURL: '#' },
    ],
    'Not Active': [
      { id: '01', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '2', lastActive: '2min', linkURL: '#' },
    ],
    'Declined': [
      { id: '01', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Sheraton Makkah Jabal Al Kaaba Hotel', ownerName:'John Doe', location: 'Riyadh, Saudi Arabia', type: 'Hotel', status: '3', lastActive: '2min', linkURL: '#' },
    ]
  });
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  const [dataHotel, setDataHotel] = useState(null);

  useEffect(() => {
    // Check if personalData or hotelData is already available
    if (dataHotel) return;
    const fetchDataDeparture = async () => {
      const payload = {
        status: null,
        show_per_page: 100
      }

      try {
        const { status, data, ok, error } = await callAPI('/admin-hotel-business/hotel-partner', 'POST', payload, true)
        console.log(status, data, ok, error)
        setDataHotel(data);
        
        const hotelData = data.partner.data;
        const updatedTabs = {
          'All': hotelData.map(hotel => ({
            id: hotel.id_hotel,
            businessName: hotel.property_name,
            ownerName: 'John Doe', // Example owner name
            location: `${hotel.city}, ${hotel.country}`,
            type: 'Hotel',
            status: Math.floor(Math.random() * 4), // Assuming customer_rating indicates active status
            lastActive: '2min', // Example last active time
            linkURL: '/admin/partner/hotel' // Example link URL
          })),
          'Need Review': hotelData.map(hotel => ({
            id: hotel.id_hotel,
            businessName: hotel.property_name,
            ownerName: 'John Doe', // Example owner name
            location: `${hotel.city}, ${hotel.country}`,
            type: 'Hotel',
            status: 0, // Assuming customer_rating indicates active status
            lastActive: '2min', // Example last active time
            linkURL: '/admin/partner/hotel' // Example link URL
          })),
          'Active': hotelData.map(hotel => ({
            id: hotel.id_hotel,
            businessName: hotel.property_name,
            ownerName: 'John Doe', // Example owner name
            location: `${hotel.city}, ${hotel.country}`,
            type: 'Hotel',
            status: 1, // Assuming customer_rating indicates active status
            lastActive: '2min', // Example last active time
            linkURL: '/admin/partner/hotel' // Example link URL
          })),
          'Not Active': hotelData.map(hotel => ({
            id: hotel.id_hotel,
            businessName: hotel.property_name,
            ownerName: 'John Doe', // Example owner name
            location: `${hotel.city}, ${hotel.country}`,
            type: 'Hotel',
            status: 2, // Assuming customer_rating indicates active status
            lastActive: '2min', // Example last active time
            linkURL: '/admin/partner/hotel' // Example link URL
          })),
          'Declined': hotelData.map(hotel => ({
            id: hotel.id_hotel,
            businessName: hotel.property_name,
            ownerName: 'John Doe', // Example owner name
            location: `${hotel.city}, ${hotel.country}`,
            type: 'Hotel',
            status: 3, // Assuming customer_rating indicates active status
            lastActive: '2min', // Example last active time
            linkURL: '/admin/partner/hotel' // Example link URL
          })),
        };
    
        setTabs(updatedTabs);
        console.log("Updated Tabs : ", updatedTabs);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
        console.log(error)
      }
    };
    fetchDataDeparture();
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
      <AdminLayout pageTitle="Hotel Partner">
        <div className="container">
          <div className="admin-partner">
            <PartnerSummary partnerData={dataHotel} />
            <div className="admin-partner__wrapper">
              <div className="admin-partner__header">
                <div className="admin-partner__header-split">
                  <div className="admin-partner__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${ tab === selectedTab ? 'active' : ''}`}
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
        </div>
      </AdminLayout>
    </Layout>
  )
}

interface PartnerSummaryProps {
  partnerData: any
}
const PartnerSummary = (props: PartnerSummaryProps) => {
  const { partnerData } = props;
  return(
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
  const { id, businessName, ownerName, location, type, status, lastActive, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return(
    <tr className="admin-partner__table-list">
      <td>{id}</td>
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
              <Link href='/admin/partner/hotel/details?status=review' className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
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