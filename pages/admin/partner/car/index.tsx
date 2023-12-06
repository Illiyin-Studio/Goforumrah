import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import { useEffect, useRef, useState } from "react";
import DropdownMenu from "@/components/elements/dropdownMenu";
import SVGIcon from "@/components/elements/icons";
import { Icons } from "@/types/enums";
import Link from "next/link";
import axios from "axios";
import { callAPI } from "@/lib/axiosHelper";
import LoadingOverlay from "@/components/loadingOverlay";

export default function PartnerCar() {
  const tabs = {
    All: null,
    "Need Review": 0,
    Verified: 1,
    Active: 2,
    "Not Active": 3,
  };

  const [dataCarPartner, setDataCarPartner] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0]);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(4);
  const [displayFilter, setDisplayFilter] = useState("This Year");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setIsLoading(true);
    const getDataCarPartner = async () => {
      const { data, ok, error } = await callAPI(
        `/admin-car-business/car-partner`,
        "POST",
        { search: search, filter: filter, status: null },
        true
      );
      if (error) {
        setIsLoading(false);
        console.log(error);
      }
      if (data && ok) {
        setDataCarPartner(data);
        setIsLoading(false);
      }
    };

    getDataCarPartner();

    setCurrentPage(1);
  }, [filter, search]);

  
  const filteredData =
    selectedTab === "All"
      ? dataCarPartner?.data
      : dataCarPartner?.data.filter((item) => {
        if (selectedTab === "Need Review") {
          return item.status === 0;
        } else if (selectedTab === "Verified") {
          return item.status === 1;
        } else if (selectedTab === "Active") {
          return item.soft_delete === 0;
        } else if (selectedTab === "Not Active") {
          return item.soft_delete === 1;
        }
      });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData?.slice(indexOfFirstItem, indexOfLastItem);

  // Progress Bar
  const [showExportDropdown, setShowExportDropdown] = useState<boolean>(false)
  const [isPopupOpen, setPopupOpen] = useState<boolean>(false);
  const [proggresBar, setProggresBar] = useState<number>(0);
  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);

  const handleFile = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);

    const formdata = new FormData();
    formdata.append('file', selectedFile);

    axios.post('/admin/partner/hotel', formdata, {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      onUploadProgress: event => {
        // console.log(event.loaded)
        // console.log(event.total)
        const progress = (event.loaded / event.total) * 100;
        setProggresBar(Math.floor(progress))
      }
    }).then(res => console.log("SUCCESS!", res))
      .catch(err => console.log("ERROR!", err))
  }

  const handleExportShow = () => {
    setShowExportDropdown((prevCondition) => {
      return !prevCondition;
    });
  }
  // Progress Bar

  const handleFilter = (value) => {
    if (value !== filter) {
      setFilter(Number(value));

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
          <div className="admin-partner">
            <PartnerSummary />
            <div className="admin-partner__wrapper">
              <div className="custom-dropdown">
                <div
                  onClick={handleExportShow}
                  className="custom-dropdown-toggle admin-partner__table-dropdown--hotel"
                >
                  <SVGIcon
                    src={Icons.More}
                    width={20}
                    height={20}
                    className=""
                  />
                </div>
                <DropdownMenu
                  show={showExportDropdown}
                  setShow={setShowExportDropdown}
                  className="admin-booking-hotel__header-dropdown-menu custom-dropdown-menu__partner-hotel"
                  style={{ marginTop: 5, marginLeft: -110, width: 155 }}
                >
                  <div className="custom-dropdown-menu__options">
                    <label
                      className="admin-booking-hotel__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                      data-bs-toggle="modal"
                      data-bs-target="#export-modal"
                    >
                      <div className="admin-booking-hotel__dropdown-menu-option-details">
                        <SVGIcon
                          src={Icons.File}
                          width={20}
                          height={20}
                          className=""
                        />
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
                        className={`btn ${tab === selectedTab ? "active" : ""}`}
                        onClick={() => setSelectedTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-partner__header-separator"></div>
                  <div className="admin-partner__header-search">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search"
                      onChange={(e) => setSearch(e.target.value)}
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
              <div className="admin-partner__content">
                <div className="table-responsive">
                  <table className="admin-partner__table w-100">
                    <thead>
                      <tr className="admin-partner__table-list">
                        <th>No</th>
                        <th>Business Name</th>
                        <th>Owner Name</th>
                        <th>Location</th>
                        <th>Fleet</th>
                        <th className="admin-partner__table-list--center">
                          Status
                        </th>
                        <th>Last Active</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {isLoading && (
                        <tr>
                          <td>
                            <LoadingOverlay />
                          </td>
                        </tr>
                      )}
                      {!isLoading &&
                        currentItems &&
                        currentItems.length === 0 && (
                          <tr>
                            <td colSpan={8} className="text-center">
                              Data not found
                            </td>
                          </tr>
                        )}
                      {!isLoading &&
                        currentItems &&
                        currentItems.map((car, index) => (
                          <PartnerList {...car} no={index + 1} key={index} />
                        ))}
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
                      {
                        length: Math.ceil(filteredData?.length / itemsPerPage),
                      },
                      (_, i) => (
                        <button
                          type="button"
                          className={`pagination__button ${currentPage === i + 1 ? "active" : ""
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
        </div>
        <ExportModal />
      </AdminLayout>
    </Layout>
  );
}

const ExportModal = () => {
  const modalRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  
  const [proggresBar, setProggresBar] = useState<number>(0);
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setError('')
      setLoading(false)
      setProggresBar(0)
      setFile(selectedFile);
    }
  };

  // Modal event listener
  useEffect(()=> {
    const modal = modalRef.current

    const onModalShow = () => {
      setError('')
      setLoading(false)
      setProggresBar(0)
      setFile(null)
      formRef.current && formRef.current.reset()
    }

    const onModalHidden = () => {
      setError('')
      setLoading(false)
      setProggresBar(0)
      setFile(null)
      formRef.current && formRef.current.reset()
    }

    modal.addEventListener('show.bs.modal', onModalShow)
    modal.addEventListener('hidden.bs.modal', onModalHidden)

    return () => {
      modal.removeEventListener('show.bs.modal', onModalShow)
      modal.removeEventListener('hidden.bs.modal', onModalHidden);
    }
  }, [modalRef])

  const onCancel = () => {
    setError('')
    setLoading(false)
    setProggresBar(0)
    setFile(null)
    formRef.current && formRef.current.reset()
  }

  const onSubmit = async () => {
    if (file) {
      setError('')
      setLoading(true)
      setProggresBar(0)

      const formdata = new FormData();
      formdata.append('file', file);

      const { status, data, ok, error } = await callAPI('/admin-car-business/import', 'POST', formdata, true, '', 'multipart/form-data', { onUploadProgress: (e) => setProggresBar(Math.floor((e.loaded / e.total) * 100)) })

      setError(error)
      setLoading(false)
      setFile(null)
      formRef.current && formRef.current.reset()
    }
  }

  return (
    <div
      ref={modalRef}
      className="modal fade admin-partner__modal--export"
      id="export-modal"
      tabIndex={-1}
      aria-labelledby="exportModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog cancelation__modal admin-partner__modal-block">
        <div className="modal-content admin-partner__add-modal-content">
          <div className="admin-partner__modal-block-wrapper">
            <div className="admin-partner__modal-block-content">
              <div className="admin-partner__modal-block-image">
              {error ? (
                  <p>{error || 'Failed, Try Again'}</p>
                ) : (
                  <div>
                    {!!file ? (
                      <p>{file.name}</p>
                    ) : (
                      <SVGIcon src={Icons.File} width={48} height={48} color="#1cb78d" />
                    )}
                  </div>
                )}
              </div>
              <div className="admin-partner__modal-block-caption text-center">
                <h3>
                {(loading) ? "Uploading your file..." : (proggresBar > 99 ? (!error ? "Upload Successfully" : "Upload Error") : "Upload your file here")}
                </h3>
              </div>
              <div className="admin-partner__modal-progress">
                <div
                  className="progress"
                  style={{
                    height: "16px",
                    borderRadius: "16px",
                    width: "100%",
                  }}
                >
                  <div
                    className="progress-bar progress-bar-stripped progress-bar-animated"
                    role="proggresbar"
                    aria-label="proggresbar"
                    aria-valuenow={proggresBar}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    style={{
                      width: `${proggresBar}%`,
                      backgroundColor: "#1cb78d",
                    }}
                  ></div>
                </div>
                <h6>{`${proggresBar}%`}</h6>
              </div>
              <label
                htmlFor="ImportData"
                className="admin-partner__upload-area"
                style={{ display: loading ? 'none' : 'flex' }}
              >
                <div className="admin-booking-hotel__dropdown-menu-option-details">
                  <SVGIcon
                    src={Icons.Upload}
                    width={20}
                    height={20}
                    className=""
                  />
                  <p className="text-black">Browse File</p>
                </div>
                <input
                  type="file"
                  id="ImportData"
                  onChange={handleFile}
                  hidden
                />
              </label>
            </div>
            <div className="admin-partner__modal-edit-action">
              <div className="admin-partner__popup-button-bar">
                <button
                  data-bs-dismiss="modal"
                  type="button"
                  className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green"
                >
                  Cancel
                </button>
                <button
                  disabled={loading}
                  onClick={onSubmit}
                  // data-bs-dismiss="modal"
                  type="button"
                  className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green"
                >
                  {loading ? 'Please wait...' : 'Upload'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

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
          <div
            className={`admin-partner__summary-content-recap admin-partner__summary-content-recap${dataSummary?.listed_partner_percentage >= 0
                ? "--success"
                : "--unsuccessfull"
              }`}
          >
            <p className="admin-partner__summary-content-recap--text">
              {dataSummary ? `${dataSummary.listed_partner_percentage}%` : "0%"}
            </p>
            <SVGIcon
              src={
                dataSummary?.listed_partner_percentage >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${dataSummary?.listed_partner_percentage >= 0
                  ? "admin-booking-car__summary-header-icon"
                  : "summary-header-icon--unsuccessfull"
                }`}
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
          <div
            className={`admin-partner__summary-content-recap admin-partner__summary-content-recap${dataSummary?.new_partner_percentage >= 0
                ? "--success"
                : "--unsuccessfull"
              }`}
          >
            <p className="admin-partner__summary-content-recap--text">
              {dataSummary ? `${dataSummary.new_partner_percentage}%` : "0%"}
            </p>
            <SVGIcon
              src={
                dataSummary?.new_partner_percentage >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${dataSummary?.new_partner_percentage >= 0
                  ? "admin-booking-car__summary-header-icon"
                  : "summary-header-icon--unsuccessfull"
                }`}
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
          <div
            className={`admin-partner__summary-content-recap admin-partner__summary-content-recap${dataSummary?.active_partner_percentage >= 0
                ? "--success"
                : "--unsuccessfull"
              }`}
          >
            <p className="admin-partner__summary-content-recap--text">
              {dataSummary ? `${dataSummary.active_partner_percentage}%` : "0%"}
            </p>
            <SVGIcon
              src={
                dataSummary?.active_partner_percentage >= 0
                  ? Icons.TrendUp
                  : Icons.TrendDown
              }
              width={20}
              height={20}
              className={`${dataSummary?.active_partner_percentage >= 0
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
  id_car_business: number;
  company_detail: any;
  firstname: string;
  car_location: any;
  car_fleet: any;
  last_active: string;
  status: number;
  soft_delete: number;
  linkURL: string;
  no: number;
}
const PartnerList = (props: PartnerListProps) => {
  const {
    id_car_business,
    company_detail,
    firstname,
    car_location,
    car_fleet,
    status,
    soft_delete,
    last_active,
    linkURL,
    no,
  } = props;
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false);

  const businessName = company_detail?.company_name;
  const location = car_location?.region;
  const fleet = car_fleet?.length;
  return (
    <tr className="admin-partner__table-list">
      <td>{no}</td>
      <td>{businessName}</td>
      <td>{firstname}</td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon
            src={Icons.MapPinOutline}
            width={20}
            height={20}
            className=""
          />
          {location}
        </div>
      </td>
      <td>{fleet}</td>
      <td>
        {status === 0 && (
          <div className="my-1 admin-partner__table-status admin-partner__table-status--waiting">
            Need Review
          </div>
        )}
        {status === 1 && (
          <div className="my-1 admin-partner__table-status admin-partner__table-status--ongoing">
            Verified
          </div>
        )}
        {soft_delete === 0 && (
          <div className="my-1 admin-partner__table-status admin-partner__table-status--paid">
            Active
          </div>
        )}
        {soft_delete === 1 && (
          <div className="my-1 admin-partner__table-status admin-partner__table-status--canceled">
            Not Active
          </div>
        )}
      </td>
      <td>
        <div className="admin-partner__table-list--icon">
          <SVGIcon src={Icons.CircleTime} width={20} height={20} className="" />
          {last_active}
        </div>
      </td>
      <td>
        <div className="custom-dropdown">
          <div
            onClick={() => setShowActionDropdown(true)}
            className="custom-dropdown-toggle admin-partner__table-dropdown"
          >
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu
            show={showActionDropdown}
            setShow={setShowActionDropdown}
            className="admin-partner__header-dropdown-menu"
            style={{ marginTop: 8, marginLeft: -110, width: 155 }}
          >
            <div className="custom-dropdown-menu__options">
              <Link
                href={`/admin/partner/car/${id_car_business}`}
                className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-partner__dropdown-menu-option-details">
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
                className="admin-partner__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
              >
                <div className="admin-partner__dropdown-menu-option-delete">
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
