import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useEffect, useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import axios from "axios"
import { callAPI } from "@/lib/axiosHelper"


export default function PartnerCar() {
  const tabs = {
    'All': [
      { id: '01', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
    ],
    'Need Review': [
      { id: '01', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '0', lastActive: '2min', linkURL: '#' },
    ],
    'Active': [
      { id: '01', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '1', lastActive: '2min', linkURL: '#' },
    ],
    'Not Active': [
      { id: '01', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '2', lastActive: '2min', linkURL: '#' },
    ],
    'Declined': [
      { id: '01', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '02', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '03', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '04', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '05', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '06', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '07', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
      { id: '08', businessName: 'Big Makkah Hotel', ownerName: 'John Doe', location: 'Riyadh, Saudi Arabia', fleet: '20', status: '3', lastActive: '2min', linkURL: '#' },
    ]
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  // Progress Bar
  const [showExportDropdown, setShowExportDropdown] = useState<boolean>(false)

  const handleExportShow = () => {
    setShowExportDropdown((prevCondition) => {
      return !prevCondition;
    });
  }
  // Progress Bar


  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-partner">
            <PartnerSummary />
            <div className="admin-partner__wrapper">
              <div className="custom-dropdown">
                <div onClick={handleExportShow} className="custom-dropdown-toggle admin-partner__table-dropdown--hotel">
                  <SVGIcon src={Icons.More} width={20} height={20} className="" />
                </div>
                <DropdownMenu show={showExportDropdown} setShow={setShowExportDropdown} className="admin-booking-hotel__header-dropdown-menu custom-dropdown-menu__partner-hotel" style={{ marginTop: 5, marginLeft: -110, width: 155 }}>
                  <div className="custom-dropdown-menu__options">
                    <label className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly" data-bs-toggle="modal" data-bs-target="#export-modal">
                      <div className="admin-booking-hotel__dropdown-menu-option-details">
                        <SVGIcon src={Icons.File} width={20} height={20} className="" />
                        <p>Import</p>
                      </div>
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
              </div>
              <div className="admin-partner__content">
                <div className="table-responsive">
                  <table className="admin-partner__table w-100">
                    <thead>
                      <tr className="admin-partner__table-list">
                        <th>No.</th>
                        <th>Business Name</th>
                        <th>Owner Name</th>
                        <th>Location</th>
                        <th>Fleet</th>
                        <th className="admin-partner__table-list--center">Status</th>
                        <th>Last Active</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tabs[selectedTab].map((car, index) => (
                        <PartnerList {...car} key={index} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ExportModal />
      </AdminLayout>
    </Layout>
  )
}

const ExportModal = () => {

  const [proggresBar, setProggresBar] = useState<number>(0);
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);

      const formdata = new FormData();
      formdata.append('file', selectedFile);

      axios
        .post('/admin/partner/hotel', formdata, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          onUploadProgress: (event) => {
            const progress = (event.loaded / event.total) * 100;
            setProggresBar(Math.floor(progress));
          },
        })
        .then((res) => {
          console.log('SUCCESS!', res);
          setFileUrl(URL.createObjectURL(selectedFile)); // Set URL file preview
        })
        .catch((err) => {
          console.log('ERROR!', err);
        });
    }
  };

  return (
    <div className="modal fade admin-partner__modal--export" id="export-modal" tabIndex={-1} aria-labelledby="exportModalLabel" aria-hidden="true">
      <div className="modal-dialog cancelation__modal admin-partner__modal-block">
        <div className="modal-content admin-partner__add-modal-content">
          <div className="admin-partner__modal-block-wrapper">
            <div className="admin-partner__modal-block-content">
              <div className="admin-partner__modal-block-image">
                {fileUrl ? (
                  fileUrl.startsWith('blob:') ? (
                    <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                      {fileUrl}
                    </a>
                  ) : (
                    <h5>Failed, Try Again</h5>
                  )
                ) : (
                  <div>
                    <SVGIcon src={Icons.File} width={48} height={48} color="#1cb78d" />
                  </div>
                )}
              </div>
              <div className="admin-partner__modal-block-caption text-center">
                <h3>
                  {proggresBar > 99 ? "Upload Successfully" : "Upload your file here"}
                </h3>
              </div>
              <div className="admin-partner__modal-progress">
                <div className="progress" style={{ height: "16px", borderRadius: "16px", width: "100%" }}>
                  <div className="progress-bar progress-bar-stripped progress-bar-animated"
                    role="proggresbar" aria-label="proggresbar" aria-valuenow={proggresBar}
                    aria-valuemin={0} aria-valuemax={100} style={{ width: `${proggresBar}%`, backgroundColor: "#1cb78d" }}
                  >
                  </div>
                </div>
                <h6>{`${proggresBar}%`}</h6>
              </div>
              <label htmlFor="ImportData" className="admin-partner__upload-area">
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Upload} width={20} height={20} className="" />
                  <p className="text-black">
                    Browse File
                  </p>
                </div>
                <input type="file" id="ImportData" onChange={handleFile} hidden />
              </label>
            </div>
            <div className="admin-partner__modal-edit-action">
              <div className="admin-partner__popup-button-bar">
                <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                  Cancel
                </button>
                <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}


const PartnerSummary = () => {
  const [dataSummary, setDataSummary] = useState(null);

  useEffect(() => {
    const getDataSummary = async () => {
      const { data, error, ok } = await callAPI(
        "/admin-car-business/car-partner-statistic",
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

    if (!dataSummary) {
      getDataSummary();
    }
  }, [dataSummary]);


  return (
    <div className="admin-partner__summary">
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Listed Partner</p>
          <SVGIcon
            src={Icons.Car}
            width={20}
            height={20}
            className="admin-partner__summary-header-icon"
          />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">
            {dataSummary ? dataSummary.listed_partner : "0"}
          </p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">
              {dataSummary ? `${dataSummary.listed_partner_percentage}%` : "0%"}
            </p>
            <SVGIcon
              src={Icons.TrendUp}
              width={20}
              height={20}
              className="admin-partner__summary-header-icon"
            />
          </div>
        </div>
      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">New Partner</p>
          <SVGIcon
            src={Icons.UserPlus}
            width={20}
            height={20}
            className="admin-partner__summary-header-icon"
          />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">
            {dataSummary ? dataSummary.new_partner : "0"}
          </p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">
              {dataSummary ? `${dataSummary.new_partner_percentage}%` : "0%"}
            </p>
            <SVGIcon
              src={Icons.TrendUp}
              width={20}
              height={20}
              className="admin-partner__summary-header-icon"
            />
          </div>
        </div>
      </div>
      <div className="admin-partner__summary-box">
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-header-text">Active Partner</p>
          <SVGIcon
            src={Icons.UserFocus}
            width={20}
            height={20}
            className="admin-partner__summary-header-icon"
          />
        </div>
        <div className="admin-partner__summary-row">
          <p className="admin-partner__summary-content-value">
            {dataSummary ? dataSummary.active_partner : "0"}
          </p>
          <div className="admin-partner__summary-content-recap admin-partner__summary-content-recap--success">
            <p className="admin-partner__summary-content-recap--text">
              {dataSummary ? `${dataSummary.active_partner_percentage}%` : "0%"}
            </p>
            <SVGIcon
              src={Icons.TrendUp}
              width={20}
              height={20}
              className="admin-partner__summary-header-icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface PartnerListProps {
  id: string,
  businessName: string,
  ownerName: string,
  location: string,
  lastActive: string,
  fleet: string,
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, businessName, ownerName, location, fleet, status, lastActive, linkURL } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return (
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
      <td>{fleet}</td>
      <td>
        {(status === '0') && (
          <div className="admin-partner__table-status admin-partner__table-status--waiting">Need Review</div>
        )}
        {(status === '1') && (
          <div className="admin-partner__table-status admin-partner__table-status--paid">Active</div>
        )}
        {(status === '2') && (
          <div className="admin-partner__table-status admin-partner__table-status--ongoing">Not Active</div>
        )}
        {(status === '3') && (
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
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-partner__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href={`/admin/partner/car/details?status=${status}`} className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-partner__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-partner__dropdown-menu-option-delete">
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