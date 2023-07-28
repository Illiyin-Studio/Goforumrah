import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function PartnerHotel() {
  return (
    <Layout>
      <AdminLayout>
        <div className="container admin-partner__container-room">
          <div className="admin-partner">
            <div className="admin-partner__content-room">
              <div className="admin-partner__wrapper admin-partner__wrapper-room">
                <div className="admin-partner__property-room-title">
                  <h5>Standard Room</h5>
                  <div className="admin-partner__property-room-button">
                    <a href={"#popupDelete"}>
                      <button type="button" className="admin-partner__room-btn btn btn-md btn-outline-danger">
                        Delete
                      </button>
                    </a>
                    <a href={'#popupEdit'}>
                      <button type="button" className="admin-partner__room-btn btn btn-md btn-outline-success">
                        Edit
                      </button>
                    </a>
                  </div>
                </div>
                <div className="admin-partner__property-room-content">
                  <p className="admin-partner__property-content-title">Double or Twin Room</p>
                  <div className="admin-partner__property-content-detail">
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Bed} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 single beds</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Users} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 guests</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Money} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>Extra low price! (non-refundable)</p>
                    </div>
                  </div>
                </div>
                <div className="admin-partner__property-room-content">
                  <p className="admin-partner__property-content-title">Double or Twin Room, 4 Single Size Beds, City View</p>
                  <div className="admin-partner__property-content-detail">
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Bed} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 single beds</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Users} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 guests</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Money} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>Extra low price! (non-refundable)</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="admin-partner__wrapper admin-partner__wrapper-room">
                <div className="admin-partner__property-room-title">
                  <h5>Standard Room</h5>
                  <div className="admin-partner__property-room-button">
                    <a href={"#popupDelete"}>
                      <button type="button" className="admin-partner__room-btn btn btn-md btn-outline-danger">
                        Delete
                      </button>
                    </a>
                    <a href={"#popupEdit"}>
                      <button type="button" className="admin-partner__room-btn btn btn-md btn-outline-success">
                        Edit
                      </button>
                    </a>
                  </div>
                </div>
                <div className="admin-partner__property-room-content">
                  <p className="admin-partner__property-content-title">Double or Twin Room</p>
                  <div className="admin-partner__property-content-detail">
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Bed} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 single beds</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Users} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 guests</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Money} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>Extra low price! (non-refundable)</p>
                    </div>
                  </div>
                </div>
                <div className="admin-partner__property-room-content">
                  <p className="admin-partner__property-content-title">Double or Twin Room, 4 Single Size Beds, City View</p>
                  <div className="admin-partner__property-content-detail">
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Bed} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 single beds</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Users} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>2 guests</p>
                    </div>
                    <div className="admin-partner__property-detail-list">
                      <SVGIcon src={Icons.Money} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                      <p>Extra low price! (non-refundable)</p>
                    </div>
                  </div>
                </div>
              </div>
              <a href={"#popupAdd"}>
                <button type="button" className="admin-partner__btn-room-add btn btn-outline-success">
                  <SVGIcon src={Icons.Plus} width={24} height={24} className="admin-partner__summary-header-icon" color="#616161" />
                  <p className="admin-partner__property-content-title--md">Add New</p>
                </button>
              </a>
              <BottomBar />
            </div>
          </div>
          <PopupEdit />
          <PopupDelete />
          <PopupAdd />
        </div>
      </AdminLayout>
    </Layout>
  )
}

const BottomBar = () => {
  return(
    <div className="admin-partner__wrapper admin-partner__wrapper-bottom-bar">
      <button type="button" className="admin-partner__room-btn btn btn-md goform-button--outline-green">
        Cancel
      </button>
      <button type="button" className="admin-partner__room-btn btn btn-md goform-button--fill-green">
        Save
      </button>
    </div>
  )
}

const PopupEdit = () => {
  return(
    <div className="admin-partner__popup-room" id='popupEdit'>
        <div className="admin-partner__popup-form admin-partner__popup-form--edit">
          <div className="admin-partner__popup-edit">
            <div className="admin-partner__popup-edit-content">
              <h5>Edit</h5>
              <div className="admin-partner__popup-edit-label">
                <label className="admin-partner__popup-edit-caption">Category Name</label>
                <input type="text" placeholder='Standart Room' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
              </div>
              <div className="admin-partner__popup-edit-wrapper">
                <div className="admin-partner__popup-edit-title">
                  <p className="admin-partner__property-content-title--md">Room 1</p>
                  <button type="button" className="admin-partner__popup-btn-delete">Delete</button>
                </div>
                <div className="admin-partner__popup-edit-label">
                  <label className="admin-partner__popup-edit-caption">Room Name</label>
                  <input type="text" placeholder='Double or Twin Room' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                </div>
                <div className="admin-partner__popup-edit-separator"></div>
                <div className="admin-partner__popup-edit-label--wrapper">
                  <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                    <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Bed type</label>
                    <select className="form-select goform-select admin-partner__popup-edit-dropdown" aria-label="star rating select">
                      <option className="" value={0}>Single Bed</option>
                      <option value={1}>Single Bed</option>
                      <option value={2}>Double Bed</option>
                    </select>
                  </div>
                  <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                    <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Number of bed</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option className="admin-partner__popup-edit-dropdown" value={0}>2</option>
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </div>
                </div>
                <button type="button" className="admin-partner__popup-add-btn">
                  <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                  <p className="admin-partner__popup-add-btn-text">Add bed</p>
                </button>
                <div className="admin-partner__popup-edit-separator"></div>
                <div className="admin-partner__popup-edit-label">
                  <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Guest Number</label>
                  <select className="form-select goform-select" aria-label="star rating select">
                    <option className="admin-partner__popup-edit-dropdown" value={0}>2</option>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                  </select>
                </div>
                <div className="admin-partner__popup-edit-separator"></div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                  <label className="form-check-label" htmlFor="allroomCheck">Set as Refundable</label>
                </div>
              </div>
              <button type="button" className="admin-partner__popup-add-btn admin-partner__popup-add-btn--center">
                <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                <p className="admin-partner__popup-add-btn-text">Add new room </p>
              </button>
            </div>
            <div className="admin-partner__popup-button-bar">
              <a href={''} className="admin-partner__room-btn--popup">
                <button type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                  Cancel
                </button>
              </a>
              <a href={''} className="admin-partner__room-btn--popup">
                <button type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                  Save
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
  )
}

const PopupDelete = () => {
  return(
    <div className="company-detail__popup" id='popupDelete'>
      <div className="company-detail__popup-form">
        <div className="admin-partner__popup-edit">
          <div className="admin-partner__popup-edit-content admin-partner__popup-edit-content--delete">
            <div className="admin-partner__popup-cancel-logo">
              <SVGIcon src={Icons.CircleCancel} width={48} height={48} className="" color="#616161" />
            </div>
            <div className="admin-partner__popup-cancel-text">
              <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Delete Room</h3>
              <p className="company-detail__content-caption--popup">Deleted rooms cannot be returned, do you really want to delete it ?</p>
            </div>
          </div>
          <div className='company-detail__button-list-group row'>
            <a href={""} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
            </a>
            <a href={""} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' className='button goform-button goform-button--fill-red goform-button--large-text company-detail__button-list-item '>Yes, Cancel</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

const PopupAdd = () => {
  return(
    <div className="admin-partner__popup-room" id='popupAdd'>
        <div className="admin-partner__popup-form admin-partner__popup-form--edit">
          <div className="admin-partner__popup-edit">
            <div className="admin-partner__popup-edit-content">
              <h5>Edit</h5>
              <div className="admin-partner__popup-add-label">
                <label className="admin-partner__popup-edit-caption">Category Name</label>
                <input type="text" placeholder='Standart Room' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
              </div>
              <div className="admin-partner__popup-edit-wrapper">
                <div className="admin-partner__popup-edit-title">
                  <p className="admin-partner__property-content-title--md">Room 1</p>
                  <button type="button" className="admin-partner__popup-btn-delete">Delete</button>
                </div>
                <div className="admin-partner__popup-add-label">
                  <label className="admin-partner__popup-edit-caption">Room Name</label>
                  <input type="text" placeholder='Double or Twin Room' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                </div>
                <div className="admin-partner__popup-edit-separator"></div>
                <div className="admin-partner__popup-edit-label--wrapper">
                  <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                    <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Bed type</label>
                    <select className="form-select goform-select admin-partner__popup-edit-dropdown" aria-label="star rating select">
                      <option className="" value={0}>Single Bed</option>
                      <option value={1}>Single Bed</option>
                      <option value={2}>Double Bed</option>
                    </select>
                  </div>
                  <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                    <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Number of bed</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option className="admin-partner__popup-edit-dropdown" value={0}>2</option>
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </div>
                </div>
                <button type="button" className="admin-partner__popup-add-btn">
                  <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                  <p className="admin-partner__popup-add-btn-text">Add bed</p>
                </button>
                <div className="admin-partner__popup-edit-separator"></div>
                <div className="admin-partner__popup-edit-label">
                  <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Guest Number</label>
                  <select className="form-select goform-select" aria-label="star rating select">
                    <option className="admin-partner__popup-edit-dropdown" value={0}>2</option>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                  </select>
                </div>
                <div className="admin-partner__popup-edit-separator"></div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                  <label className="form-check-label" htmlFor="allroomCheck">Set as Refundable</label>
                </div>
              </div>
              <button type="button" className="admin-partner__popup-add-btn admin-partner__popup-add-btn--center">
                <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                <p className="admin-partner__popup-add-btn-text">Add new room </p>
              </button>
            </div>
            <div className="admin-partner__popup-button-bar">
              <a href={''} className="admin-partner__room-btn--popup">
                <button type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                  Cancel
                </button>
              </a>
              <a href={''} className="admin-partner__room-btn--popup">
                <button type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                  Save
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
  )
}