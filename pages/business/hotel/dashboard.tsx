import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import hotelImage from '@/assets/images/icon_hotel.svg'

const Dashboard = () => {
  return (
    <Layout>
      <Navbar showHelp={false}  hideAuthButtons={true} />
      <div className="hotel-dashboard hotel-dashboard__empty-box">
        <div className='container'>
          <div className='row'>
            <div className='col'>
              <BlurPlaceholderImage className='hotel-dashboard__empty-icon' alt='image' src={hotelImage} width={200} height={200} />
              <h3 className='hotel-dashboard__empty-title'>No hotels have been entered</h3>
              <p className='hotel-dashboard__empty-caption'>
                There are still no properties listed, you can enter them below and share your properties
              </p>
              <a href="#" className="btn hotel-dashboard__green-button">List your property</a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard
