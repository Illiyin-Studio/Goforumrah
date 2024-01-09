import Layout from '@/components/layout'
import React, { useRef, useEffect } from 'react';
import Navbar from '@/components/business/car/navbar'
import CustomFullCalendar from '@/components/fullcalendar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import carImage from 'assets/images/car_details_image_2.png'

export default function MyFleet() {
  const tabs = {
    'All': [
      { id: '01', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '2 Room', status: '1', linkURL: '#' },
      { id: '02', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '4 Room', status: '1', linkURL: '#' },
      { id: '03', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '1 Room', status: '1', linkURL: '#' },
      { id: '04', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '2 Room', status: '2', linkURL: '#' },
      { id: '05', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '1 Room', status: '0', linkURL: '#' },
      { id: '06', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '1 Room', status: '1', linkURL: '#' },
      { id: '07', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '2 Room', status: '2', linkURL: '#' },
      { id: '08', customerName: 'John Doe', carName: 'Mercedez-Benz E-Class Estate', carBrand: 'BMW', quantity: 20, addedDate: '2 Min Ago', total: '3 Room', status: '1', linkURL: '#' },
    ]
  }

  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])

  return (
    <Layout>
      <Navbar showHelp={true} lightMode={true} showNotification={true} loggedIn={true} />
      <HeaderMyFleet />
      <div className="my-fleet">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='my-fleet__content-container'>
                <div className="my-fleet__wrapper">
                  <div className="my-fleet__content">
                    <table className="my-fleet__table">
                      <thead>
                        <tr className="my-fleet__table-list">
                          <th>No.</th>
                          <th>Car Name</th>
                          <th>Car Brand</th>
                          <th>Quantity</th>
                          <th className="my-fleet__table-list">Allocate</th>
                          <th>AddedDate</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tabs[selectedTab].map((hotel, index) => (
                          <PartnerList {...hotel} key={index} />
                        ))}
                        {/* {console.log(tabs)} */}
                      </tbody>
                    </table>
                  </div>
                  <div className="my-fleet__pagination">
                    <div className="pagination justify-content-center">
                      <button type="button" className="pagination__button pagination__button--arrow">
                        <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
                      </button>
                      <button type="button" className="pagination__button active">1</button>
                      <button type="button" className="pagination__button">2</button>
                      <button type="button" className="pagination__button">3</button>
                      <button type="button" className="pagination__button">...</button>
                      <button type="button" className="pagination__button">12</button>
                      <button type="button" className="pagination__button pagination__button--arrow">
                        <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
};

const HeaderMyFleet = () => {
  return (
    <header>
      <div className="my-fleet__header">
        <div className="container my-fleet__content-header">
          <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            <h4 className='my-fleet__content-title-heading'>My Fleet</h4>
          </Link>
          <div>
            <button className='my-fleet__content-header-button btn btn-success btn-md'>
              <SVGIcon src={Icons.Plus} width={24} height={24} />
              Add New
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

interface PartnerListProps {
  id: string,
  customerName: string,
  carName: string,
  carBrand: string,
  carBrandaddedDate: string,
  quantity: string,
  returnaddedDate: string,
  addedDate: string,
  total: string,
  status: string,
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { id, carName, carBrand, quantity, addedDate, status } = props
  const [showActionDropdown, setShowActionDropdown] = useState<boolean>(false)

  return (
    <tr className="my-fleet__table-list">
      <td>{id}</td>
      <td>
        <div className="my-fleet__table-list--carname">
          <BlurPlaceholderImage className="my-fleet__table-list--icon" src={Images.Placeholder} alt="Review Image" width={20} height={20} />
          {carName}
        </div>
      </td>
      <td>
        <div className="my-fleet__table-list--return">
          <p>{carBrand}</p>
        </div>
      </td>
      <td>
        <div className="my-fleet__table-list--return">
          <p>{quantity}</p>
        </div>
      </td>
      <td>
        {(status === '0') && (
          <div className="my-fleet__table-status my-fleet__table-status--waiting">Waiting</div>
        )}
        {(status === '1') && (
          <div className="my-fleet__table-status my-fleet__table-status--paid">Yes</div>
        )}
        {(status === '2') && (
          <div className="my-fleet__table-status my-fleet__table-status--canceled">No</div>
        )}
        {(status === '3') && (
          <div className="my-fleet__table-status my-fleet__table-status--ongoing">Ongoing</div>
        )}
      </td>
      <td>
        <div className="my-fleet__table-list--icon">
          <SVGIcon src={Icons.Calendar} width={20} height={20} className="" />
          {addedDate}
        </div>
      </td>
      <td>
        <div className="custom-dropdown">
          <div onClick={() => setShowActionDropdown(true)} className="custom-dropdown-toggle admin-booking-flight__table-dropdown">
            <SVGIcon src={Icons.More} width={20} height={20} className="" />
          </div>
          <DropdownMenu show={showActionDropdown} setShow={setShowActionDropdown} className="admin-booking-flight__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -110, width: 155 }}>
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/booking/flight/detail" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-flight__dropdown-menu-option-details">
                  <SVGIcon src={Icons.Eye} width={20} height={20} className="" />
                  <p>See Details</p>
                </div>
              </Link>
              <Link href="#" className="admin-booking-flight__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                <div className="admin-booking-flight__dropdown-menu-option-delete">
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