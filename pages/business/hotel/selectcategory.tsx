import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import categoryBack from '@/assets/images/arrow_left_green.svg'

const selectCategory = () => {
  return (
    <Layout>
      <Navbar showHelp={false}  hideAuthButtons={true} />
      <div className='hotel-dashboard hotel-dashboard--remove-height hotel-dashboard__select-category'>
        <div className='hotel-dashboard__select-category-title'>
          <div className='container'>
            <div className='row align-items-center'>
              <div className='col-xl-2'>
                <div className='hotel-dashboard__nav'>
                  <a className='hotel-dashboard__nav-link' href='#'>
                    <BlurPlaceholderImage className='hotel-dashboard__nav-image' alt='image' src={categoryBack} width={20} height={20} />
                    Back
                  </a>
                </div>
              </div>
              <div className='col-xl-10'>
                <div className='hotel-dashboard__nav-title'>
                  <h3 className='hotel-dashboard__nav-title-heading'>Select your category</h3>
                  <p>From the list below, which property category is the best fit for your place?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='hotel-dashboard__select-category-list'>
          <div className='container'>
            <div className='col-xl-4'>
              
            </div>
            <div className='col-xl-4'></div>
            <div className='col-xl-4'></div>
            <div className='col-xl-4'></div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default selectCategory
