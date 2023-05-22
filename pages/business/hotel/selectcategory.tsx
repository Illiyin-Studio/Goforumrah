import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import categoryBack from '@/assets/images/arrow_left_green.svg'
import hotelImage from '@/assets/images/hotel_category.png'
import Link from 'next/link'

const selectCategory = () => {
  return (
    <Layout>
      <Navbar showHelp={false}  hideAuthButtons={true} />
      <div className='hotel-dashboard hotel-dashboard--grey-background hotel-dashboard--remove-height hotel-dashboard__select-category'>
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
                  <h3 className='hotel-dashboard__nav-title-heading'>Select your category</h3>
                  <p>From the list below, which property category is the best fit for your place?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='hotel-dashboard__select-category-list'>
          <div className='container'>
            <div className='row'>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Hotel</h5>
                  <p className='hotel-category-card__caption'>Accommodations for travelers often with restaurants, meeting rooms and other guest services</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Guesthouse</h5>
                  <p className='hotel-category-card__caption'>Private home with separate living facilities for host and guest</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Bed and Breakfast</h5>
                  <p className='hotel-category-card__caption'>Private home offering overnight stays and breakfast</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Homestay</h5>
                  <p className='hotel-category-card__caption'>A shared home where the guest has a private room and the host lives and is on site.</p>
                </div>
              </div>
            </div>
            <div className='row'>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Hostel</h5>
                  <p className='hotel-category-card__caption'>Budget accommodations with mostly dorm-style beds and social atmosphere</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Condo Hotel</h5>
                  <p className='hotel-category-card__caption'>Independent apartments with some hotel facilities like a front desk</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Lodge</h5>
                  <p className='hotel-category-card__caption'>Private home with accommodations surrounded by nature, such as a forest or mountains</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Ryokan</h5>
                  <p className='hotel-category-card__caption'>Traditional Japanese-style accommodations with meal options</p>
                </div>
              </div>
            </div>
            <div className='row'>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Capsule Hotel</h5>
                  <p className='hotel-category-card__caption'>Extremely small units or capsules offering cheap and basic overnight accommodations</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Country House</h5>
                  <p className='hotel-category-card__caption'>Private home in the countryside with simple accommodations</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Farm Stay</h5>
                  <p className='hotel-category-card__caption'>Private farm with simple accommodations</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Inn</h5>
                  <p className='hotel-category-card__caption'>Traditional Japanese-style accommodations with meal options</p>
                </div>
              </div>
            </div>
            <div className='row'>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Love Hotel</h5>
                  <p className='hotel-category-card__caption'>Adult-only accommodations rented by the hour or night</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Motel</h5>
                  <p className='hotel-category-card__caption'>Roadside hotel usually for motorists, with direct access to parking and fewer amenities</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Resort</h5>
                  <p className='hotel-category-card__caption'>A place for relaxation with on-site restaurants, activities and often a luxury feel</p>
                </div>
              </div>
              <div className='col-xl-3 col-lg-3 col-md-6 hotel-category-card'>
                <div className='hotel-category-card__box'>
                  <div className='hotel-category-card__thumbnail'>
                    <BlurPlaceholderImage className='hotel-category-card__thumbnail-image' alt='image' src={hotelImage} width={72} height={72} />
                  </div>
                  <h5 className='hotel-category-card__title'>Riad</h5>
                  <p className='hotel-category-card__caption'>Traditional Moroccan accommodations with a courtyard and luxury feel</p>
                </div>
              </div>
            </div>
            <div className='row'>
              <div className='col-12'>
                <div className='hotel-dashboard__button-list'>
                  <button className='button goform-button goform-button--outline-green hotel-dashboard__button-list-item'>Cancel</button>
                  <Link href='/business/hotel/detailcategory/' className='button goform-button goform-button--fill-green hotel-dashboard__button-list-item'>Continue</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default selectCategory
