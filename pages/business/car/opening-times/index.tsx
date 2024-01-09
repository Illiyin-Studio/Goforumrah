import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/business/car/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'

export default function OpeningTime() {
  return (
    <Layout>
      <Navbar showHelp={true} lightMode={true} showNotification={true} loggedIn={true} />
      <div className="car-dashboard">
        <HeaderOpeningTime />
        <div className="container">
          <div className='car-dashboard__content-container'>
            <ContentOpeningTime />
          </div>
        </div>
      </div>
    </Layout>
  )
};

const HeaderOpeningTime = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header car-dashboard__content-header--time">
          <div className="car-dashboard__header-left">
            <Link href={"#"}>
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            </Link>
            <h4 className='car-dashboard__content-title-heading'>Back</h4>
          </div>
          <button className="goform-save">Save</button>
        </div>
      </div>
    </header>
  )
}

const ContentOpeningTime = () => {
  const data = [
    { Day: 'Monday' },
    { Day: 'Tuesday' },
    { Day: 'Thursday' },
    { Day: 'Friday' },
    { Day: 'Saturday' },
    { Day: 'Sunday' },
  ]

  return (
    <div className="dashboard__data dashboard__data--opening">
      <div className="table-responsive">
        <table className="dashboard__data-table table">
          <thead>
            <tr className="dashboard__data-list">
              <th>Day</th>
              <th>Time From</th>
              <th>Time to</th>
              <th><div className="car-dashboard__title-radio">24 Hours</div></th>
              <th><div className="car-dashboard__title-radio">Closed</div></th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, index) => (
              <tr key={index} className="dashboard__data-list">
                <td>{d.Day}</td>
                <td>
                  <div className='add-location__content-label--time'>
                    <input type="text" placeholder='00:00' className="form-control goform-input goform-input__opening" id={`workingTimeFrom${d.Day}`} aria-describedby="workingTimeFromHelp" />
                  </div>
                </td>
                <td>
                  <div className='add-location__content-label--time'>
                    <input type="text" placeholder='00:00' className="form-control goform-input goform-input__opening" id={`workingTimeTo${d.Day}`} aria-describedby="workingTimeFromHelp" />
                  </div>
                </td>
                <td>
                  <div className="car-dashboard__radio">
                    <input className="form-check-input" type="radio" name={`24hourOption${d.Day}`} id={`24hourOption${d.Day}`} defaultValue="24hour" defaultChecked={true} />
                  </div>
                </td>
                <td>
                  <div className="car-dashboard__radio">
                    <input className="form-check-input" type="radio" name={`24hourOption${d.Day}`} id={`closedOption${d.Day}`} defaultValue="closed" />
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