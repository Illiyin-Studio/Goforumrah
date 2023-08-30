import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/router"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import DropdownMenu from "@/components/elements/dropdownMenu"
import { Images } from "@/types/enums"
import { Chart as ChartJS, ScriptableContext, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend} from "chart.js";
import { Chart, Line } from "react-chartjs-2"


export default function AdminCustomerDetail() {    
  return (
    <Layout>      
      <AdminLayout pageTitle="Customer Details" enableBack={true}>
        <div className="admin-customer">
          <div className="container">
            <BannerBlocked />
            <div className="admin-customer__detail">
              <div className="admin-customer__detail-wrapper">
                <AdminCustomerDetailContent />
                <DashboardTable />
              </div>          
            </div>
          </div>
          <EditModal />
          <BlockModal />
        </div>      
      </AdminLayout>      
    </Layout>
  )
}

const AdminCustomerDetailHeader = () => {
  return (
    <div className="admin-customer__detail-header">
      <div className="container">
        <div className="admin-customer__detail-header-row">
          <Link href="/admin/customer" className="admin-customer__detail-header-back">
            <SVGIcon src={Icons.ArrowLeft} className="admin-customer__detail-header-back--icon" width={20} height={20}/>
            <h4 className="">Customer Details</h4>
          </Link>          
        </div>
      </div>
    </div>
  )
}

const BannerBlocked = () => {
  return(
    <div className="admin-customer__banner-blocked">
      <div className="admin-customer__banner-blocked-content">
        <div className="admin-customer__banner-blocked-content--left">
          <div className="admin-customer__banner-block-image">
            <SVGIcon src={Icons.Disabled} width={24} height={24} color="#FFFFFF" />
          </div>
          <div className="admin-customer__banner-block-caption">
            <p className="admin-customer__banner-block-title">Account has been suspended</p>
            <p>You can reactivate it by pressing the “set active” button</p>
          </div>
        </div>
        <div className="admin-customer__banner-block-action">
          <button type="button" className='button goform-button goform-button--outline-green goform-button--large-text admin-cutomer__banner-block-button'>View Note</button>
          <button type="button" className="button admin-customer__banner-block-action--active">
            <SVGIcon src={Icons.CheckRoundedWhite} width={16} height={16} color="#74CC50" />
            <p>Set Active</p>
          </button>
        </div>
      </div>
    </div>
  )
}

const AdminCustomerDetailContent = () => {  

  return(
    <div className="admin-customer__detail-content">
      <div className="admin-customer__detail-content__header">
        <BlurPlaceholderImage className="admin-customer__detail-image" src={Images.Placeholder} alt="Review Image" width={154} height={154} />
        <div className="admin-customer__detail-content__header-right">
          <div className="admin-customer__detail-content__info">
            <p className="admin-customer__detail-content__info-id">#5167623623</p>
            <div className="admin-customer__detail-content__info-profile">
              <h5>John Doe</h5>
              <div className="admin-customer__detail-info-wrapper">
                <div className="admin-customer__detail-content__info-profile-details">
                  <p className="admin-customer__detail-content__info-profile-caption">Johndoe@gmail.com</p>
                  <p className="admin-customer__detail-content__info-profile-caption">+966 000 0000</p>
                  <div className="admin-customer__detail-content__info-profile-wrapper">
                    <BlurPlaceholderImage className="admin-customer__detail-image--square" src={Images.Placeholder} alt="Review Image" width={20} height={20} />
                    <p className="">Saudi Arabia</p>
                  </div>
                </div>
                <div className="admin-customer__detail-separator"></div>
                <div className="admin-customer__detail-content__info-profile-details">
                  <div className="admin-customer__detail-content__info-profile-wrapper--column">
                    <p className="">Status</p>
                    <div className="admin-partner__table-status admin-partner__table-status--paid admin-customer__data-status-detail">Active</div>
                  </div>
                  <div className="admin-customer__detail-content__info-profile-wrapper--column">
                    <p className="">Joined Since</p>
                    <div className="admin-customer__detail-content__info-profile-time">
                      <SVGIcon src={Icons.Calendar} className="admin-customer__detail-header-back--icon" width={16} height={16} color="#1B1B1B"/>
                      <p>24 Aug 2023</p>
                    </div>
                  </div>
                  <div className="admin-customer__detail-content__info-profile-wrapper--column">
                    <p className="">Joined Since</p>
                    <div className="admin-customer__detail-content__info-profile-time">
                      <SVGIcon src={Icons.CircleTime} className="admin-customer__detail-header-back--icon" width={16} height={16} color="#1B1B1B"/>
                      <p>24min ago</p>
                    </div>
                  </div>
                </div> 
              </div>
            </div>
          </div>
          <div className="admin-customer__detail-content__action">
            <button type="button" className="admin-customer__action-button admin-customer__action-button--suspend" data-bs-toggle="modal" data-bs-target="#blockModal">
              <SVGIcon src={Icons.Disabled} className="admin-customer__detail-header-back--icon" width={20} height={20} color="#FFFFFF"/>
              <p>Suspend</p>
            </button>
            <button type="button" className="admin-customer__action-button admin-customer__action-button--danger">
              <SVGIcon src={Icons.Trash} className="admin-customer__detail-header-back--icon" width={20} height={20} color="#FFFFFF"/>
              <p>Delete</p>
            </button>
            <button type="button" className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item admin-customer__action-button-edit' data-bs-toggle="modal" data-bs-target="#editModal">Edit</button>
          </div>
        </div>
      </div>
      <div className="admin-customer__detail-separator"></div>
    </div>
  )
}

const DashboardTable = () => {
  const data = [
    { id: '11045211312', type:'Hotel', name: 'Sheraton Hotel', date: '12 / 06 / 22', status: 'Waiting', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Hotel', date: '12 / 06 / 22', status: 'Waiting', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Hotel', date: '12 / 06 / 22', status: 'Waiting', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Hotel', date: '12 / 06 / 22', status: 'Waiting', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Hotel', date: '12 / 06 / 22', status: 'Waiting', total: '$120.00' },
    { id: '11045211312', type:'Hotel', name: 'Sheraton Hotel', date: '12 / 06 / 22', status: 'Waiting', total: '$120.00' },
    
  ]
  return(
    <div className="admin-customer__data">
      <div className="table-responsive">
        <table className="admin-customer__data-table">
          <thead>
            <tr className="admin-customer__data-list">
              <th>No.</th>
              <th>Booking Name</th>
              <th>Booking Type</th>
              <th>Date</th>
              <th className="admin-customer__data-list--center">Status</th>
              <th>Total</th>
              <th className="admin-customer__data-list--center">Action</th>
            </tr>
          </thead>
          <tbody>
          {data.map((d, index) => (
            <tr key={index} className="admin-customer__data-list">
              <td>0{index+1}</td>
              <td>{d.name}</td>
              <td>{d.type}</td>
              <td>
                <div className="admin-customer__table-list--icon">
                  <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />                
                  {d.date}
                </div>
              </td>
              <td>
                {(d.status === "Waiting") && (
                <div className="admin-customer__data-status admin-customer__data-status--waiting">Complete</div>
                )}
              </td>
              <td>{d.total}</td>
              <td>
                <div className="admin-customer__data-list--center">
                  <button className='button goform-button goform-button--outline-green goform-button--large-text admin-customer__data-button'>Detail</button>
                </div>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const EditModal = () => {
  return(
    <>
      <div  className="modal fade" id="editModal" tabIndex={-1} aria-labelledby="editModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal admin-customer__modal-edit">
          <div className="modal-content admin-customer__add-modal-content">
            <div className="admin-customer__modal-edit-wrapper">
              <h5>Customer Details</h5>
              <div className="admin-customer__modal-edit-form">
                <div className="admin-partner__popup-edit-label">
                  <label className="admin-partner__popup-edit-caption">Full Name</label>
                  <input type="text" placeholder='John Doe' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                </div>
                <div className="admin-partner__popup-edit-label">
                  <label className="admin-partner__popup-edit-caption">Email/address</label>
                  <input type="text" placeholder='Johndoe@gmail.com' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                </div>
                <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                  <label htmlFor="gender" className="admin-partner__popup-edit-caption">Gender</label>
                  <select className="form-select goform-select admin-partner__popup-edit-dropdown admin-partner__popup-edit-input" aria-label="star rating select">
                    <option className="" value={0}>Male</option>
                    <option value={1}>Male</option>
                    <option value={2}>Female</option>
                  </select>
                </div>
                <div className="admin-partner__popup-edit-label">
                  <label htmlFor="phoneNumber" className="admin-partner__popup-edit-caption">Phone Number</label>
                  <div className="input-group goform-dropdown-phone admin-partner__popup-edit-input">
                    <button className="btn btn-outline-secondary dropdown-toggle admin-partner__popup-edit-input" type="button" data-bs-toggle="dropdown" aria-expanded="false">+966</button>
                    <ul className="dropdown-menu">
                      <li><a className="dropdown-item" href="#">+974</a></li>
                      <li><a className="dropdown-item" href="#">+971</a></li>
                    </ul>
                    <input type="text" placeholder='000 0000' className="form-control admin-partner__popup-edit-input" aria-label="Phone Number" />
                  </div>
                </div>
                <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                  <label htmlFor="gender" className="admin-partner__popup-edit-caption">Nationality</label>
                  <select className="form-select goform-select admin-partner__popup-edit-dropdown admin-partner__popup-edit-input" aria-label="star rating select">
                    <option className="" value={0}>Saudi arabia</option>
                    <option value={1}>Saudi arabia</option>
                    <option value={2}>Saudi arabia</option>
                  </select>
                </div>
                <div className='admin-partner__popup-edit-label'>
                  <label htmlFor="smookingPolicy" className="admin-partner__popup-edit-caption">Date Of Birth</label>
                  <input type="text" placeholder='09 / 12 / 2022' className="admin-partner__popup-edit-input form-control goform-select goform-select--date-birth" id="dateOfBirth" aria-describedby="dateOfBirthHelp"/>
                </div>
                <div className='admin-customer__popup-edit-input admin-customer__popup-edit-addres'>
                  <label htmlFor="address" className="admin-partner__popup-edit-caption">Address</label>
                  <input type="text" placeholder='Your street name and house / apartement number' className="form-control goform-input" id="address" aria-describedby="addressHelp" />
                </div>
              </div>
              <div className="admin-customer__modal-edit-action">
                <div className="admin-customer__popup-button-bar">
                  <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                    Cancel
                  </button>
                  <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const BlockModal = () => {
  return(
    <>
      <div  className="modal fade" id="blockModal" tabIndex={-1} aria-labelledby="blockModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal admin-customer__modal-block">
          <div className="modal-content admin-customer__add-modal-content">
            <div className="admin-customer__modal-block-wrapper">
              <div className="admin-customer__modal-block-content">
                <div className="admin-customer__modal-block-image">
                  <SVGIcon src={Icons.Disabled} width={48} height={48} color="#EECA32" />
                </div>
                <div className="admin-customer__modal-block-caption">
                  <h3>Block this Customer ?</h3>
                  <p className="admin-customer__modal-block-paragraph">Please give a reason before to continue suspend this booking</p>
                </div>
                <div className='admin-customer__modal-block-input w-100'>
                  <input type="text" placeholder='Give a reason' className="form-control goform-input goform-input--modal-block" id="directionLocation" aria-describedby="directionLocationHelp"/>
                </div>
              </div>
              <div className="admin-customer__modal-edit-action">
                <div className="admin-customer__popup-button-bar">
                  <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                    Cancel
                  </button>
                  <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                    Yes, Suspend
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}