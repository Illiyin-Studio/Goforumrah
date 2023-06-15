import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import DropdownMenu from "@/components/elements/dropdownMenu"
import { useState } from "react"
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import iconCompany from 'assets/images/icon_company-detail.svg'
import iconMap from 'assets/images/icon_map_pin.svg'
import iconCar from 'assets/images/icon_car.svg'
import iconRight from 'assets/images/icon_right.svg'

export default function LocationManagement() {
  return (
    <Layout>
        <div className="car-dashboard">
          <Navbar showHelp={false}  hideAuthButtons={true}/>
          <HeaderLocation />
          <div className="container">
            <div className='car-dashboard__content-container'>
              <ContentManagement />
              <TableLocation />
            </div>
          </div>
        </div>
    </Layout>
  )
};

const HeaderLocation = () => {
  return(
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"#"}>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
          </Link>
          <h4 className='car-dashboard__content-title-heading'>Location Management</h4>
        </div>
      </div>     
    </header>
  )
}

const ContentManagement = () => {
  return(
    <div className="add-location__content-tabel">
        <p className='add-location__tabel-text'>You have : <span>2 Locations</span></p>
        <button className='add-location__tabel-button'>Add new location</button>
    </div>
  )
}

const TableLocation = () => {
  const data = [
    { number: '01', name: 'Jeddah', approval: 'Need Approval', address:'Corniche Street, Al Shatie District', city: 'Jeddah', passcode: '23415', action: 'Review', },
    { number: '02', name: 'Jeddah', approval: 'Need Approval', address:'Corniche Street, Al Shatie District', city: 'Jeddah', passcode: '23415', action: 'Review', },
    { number: '03', name: 'Jeddah', approval: 'Need Approval', address:'Corniche Street, Al Shatie District', city: 'Jeddah', passcode: '23415', action: 'Review', },
  ]

  return(
    <div className="dashboard__data">
      <div className="table-responsive">
        <table className="dashboard__data-table table">
          <thead>
            <tr className="dashboard__data-list">
              <th>Number</th>
              <th>Name</th>
              <th>Address</th>
              <th>City</th>
              <th>Pascode</th>
              <th className='all-location__content-action'>Action</th>
            </tr>
          </thead>
          <tbody>
          {data.map((d, index) => (
            <tr key={index} className="dashboard__data-list">
              <td>{d.number}</td>
              <td>
                <div className="admin-booking__table-list--icon">
                  {d.name}
                  <div className="add-location__info-approval">{d.approval}</div>
                </div>
              </td>
              <td>
                <div className="admin-booking__table-list--icon">
                  <SVGIcon src={Icons.MapPinOutline} width={20} height={20} color="#1b1b1bf5" />
                  {d.address}
                </div>
              </td>
              <td>{d.city}</td>
              <td>{d.passcode}</td>
              <td>
                <button className='add-location__button-review'>{d.action}</button>
              </td>              
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
        
