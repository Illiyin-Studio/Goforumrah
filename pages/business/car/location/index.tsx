import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/business/car/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'

export default function LocationManagement() {
  return (
    <Layout>
      <div className="add-location">
        <Navbar showHelp={true} lightMode={true} showNotification={true} loggedIn={true} />
        <HeaderLocation />
        <div className="container">
          <div className='add-location__content-container'>
            <ContentManagement />
            <TableLocation />
          </div>
        </div>
      </div>
    </Layout>
  )
};

const HeaderLocation = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            <h4 className='car-dashboard__content-title-heading'>Location Management</h4>
          </Link>
        </div>
      </div>
    </header>
  )
}

const ContentManagement = () => {
  return (
    <div className="add-location__content-tabel">
      <Link href={'/business/car/location/add'} className='btn btn-success add-location__tabel-button'>Add new location</Link>
    </div>
  )
}

const TableLocation = () => {


  return (
    <div className="dashboard__data">
      <div className="table-responsive">
        <table className="dashboard__data-table table">
          <thead>
            <tr className="dashboard__data-list">
              <th>Name</th>
              <th>Address</th>
              <th>City</th>
              <th>Pascode</th>
              <th className='all-location__content-action'>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="dashboard__data-list">
              <td>
                <div className="admin-booking__table-list--icon">
                  Name
                  <div className="add-location__info-approval">approval</div>
                </div>
              </td>
              <td>
                <div className="admin-booking__table-list--icon">
                  <SVGIcon src={Icons.MapPinOutline} width={20} height={20} color="#1b1b1bf5" />
                  address
                </div>
              </td>
              <td>city</td>
              <td>passcode</td>
              <td>
                <Link href='/business/car/location/review' className='btn btn-outline-success btn-sm'>Review</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

