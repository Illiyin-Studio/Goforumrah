import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import categoryBack from '@/assets/images/arrow_left_green.svg'
import hotelImage from '@/assets/images/hotel_category.png'
import Link from 'next/link'

const detailCategory = () => {
  return (
    <Layout>
      <Navbar showHelp={false}  hideAuthButtons={true} />
      <div className='hotel-dashboard hotel-dashboard--grey-background hotel-dashboard__select-category'>
        <div className='hotel-dashboard__select-category-title'>
          <div className='container'>
            <div className='row align-items-center'>
              <div className='col-xl-2 col-lg-2 col-md-3'>
                <div className='hotel-dashboard__nav'>
                  <a className='hotel-dashboard__nav-link' href='#'>
                    <BlurPlaceholderImage className='hotel-dashboard__nav-image' alt='image' src={categoryBack} width={20} height={20} />
                    Back
                  </a>
                </div>
              </div>
              <div className='col-xl-10 col-lg-10 col-md-9'>
                <div className='hotel-dashboard__nav-title'>
                  <h3 className='hotel-dashboard__nav-title-heading'>How many hotel are you listing?</h3>
                  <p>From the list below, which property category is the best fit for your place?</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='hotel-dashboard__select-category-list'>
          <div className='container'>
            <div className='row'>
              <div className='col-12 hotel-category-card'>
                <div className='hotel-category-card__box hotel-category-card__box--full-width'>
                  <div className='hotel-category-card__thumbnail hotel-category-card__thumbnail--full-width'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <div className='hotel-category-card__full-width-content'>
                    <h5 className='hotel-category-card__title'>One Hotel</h5>
                    <p className='hotel-category-card__caption'>One hotel with one or multiple rooms that guests can book</p>
                  </div>
                </div>
              </div>
              <div className='col-12 hotel-category-card'>
                <div className='hotel-category-card__box hotel-category-card__box--full-width'>
                  <div className='hotel-category-card__thumbnail hotel-category-card__thumbnail--full-width'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <div className='hotel-category-card__full-width-content'>
                    <h5 className='hotel-category-card__title'>Multiple Hotel</h5>
                    <p className='hotel-category-card__caption'>Multiple hotels with one or multiple rooms that guests can book</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='row'>
              <div className='col-12'>
                <div className='hotel-dashboard__button-list'>
                  <button className='button goform-button goform-button--outline-green hotel-dashboard__button-list-item'>Cancel</button>
                  <Link href='/business/hotel/registration/basicinfo/' className='button goform-button goform-button--fill-green hotel-dashboard__button-list-item'>Continue</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  )
}

export default detailCategory