import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons } from "@/types/enums"
import SVGIcon from "@/components/elements/icons"
import Link from 'next/link'

const layoutPricing = () => {
  return (
    <Layout>
      <Navbar showHelp={false}  hideAuthButtons={true} />
      <div className='hotel-registration'>
        <div className='hotel-registration__step'>
          <div className='container hotel-registration__step-container'>
            <div className='row'>
              <div className='col'>
                <ul className="hotel-registration__step-list">
                  <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                    <Link href='/business/hotel/registration/basicinfo/'>
                      <span className='hotel-registration__step-number hotel-registration__step-number--visited'>1</span> Basic info
                    </Link>
                  </li>
                  <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                    <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>2</span> Layout
                    </Link>
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>3</span> Facilities
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>4</span> Amenities
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>5</span> Photos
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>6</span> Policies
                  </li>
                  <li className="hotel-registration__step-list-item">
                    <span className='hotel-registration__step-number'>7</span> Payment
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className='container'>
          <div className='row'>
            <div className='col'>
              <div className='hotel-registration__content-container'>
                <div className='hotel-registration__content-title'>
                  <h3 className='hotel-registration__content-title-heading'>Layout & Pricing</h3>
                  <p className='hotel-registration__content-title-caption'>Tell us about your first room. After entering all the necessary info, you can fill in the details of your other rooms.</p>
                </div>
                <form>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title hotel-registration__layout-title'>Summary</p>
                    <div className='goform-group hotel-registration__layout-item'>
                      <div className='hotel-registration__layout-item-content hotel-registration__layout-item-content--first'>
                        <label htmlFor="propertyName" className="form-label goform-label hotel-registration__layout-item-label">Room name</label>
                        <p className='hotel-registration__layout-item-data'>Budget single room</p>
                      </div>
                      <div className='hotel-registration__layout-item-content hotel-registration__layout-item-content--middle'>
                        <label htmlFor="propertyName" className="form-label goform-label hotel-registration__layout-item-label">Number of type</label>
                        <p className='hotel-registration__layout-item-data'>1</p>
                      </div>
                      <div className='hotel-registration__layout-item-content hotel-registration__layout-item-content--last'>
                        <button className='button goform-button goform-button--outline-green hotel-registration__layout-item-button'>Edit</button>
                        <button className='button goform-button goform-button--outline-red hotel-registration__layout-item-button'>
                          <SVGIcon src={Icons.Trash} width={22} height={22} />
                        </button>
                      </div>
                    </div>

                    <div className='goform-group hotel-registration__layout-item'>
                      <div className='hotel-registration__layout-item-content hotel-registration__layout-item-content--first'>
                        <label htmlFor="propertyName" className="form-label goform-label hotel-registration__layout-item-label">Room name</label>
                        <p className='hotel-registration__layout-item-data'>Deluxe Double Room (2 Adults + 1 Child)</p>
                      </div>
                      <div className='hotel-registration__layout-item-content hotel-registration__layout-item-content--middle'>
                        <label htmlFor="propertyName" className="form-label goform-label hotel-registration__layout-item-label">Number of type</label>
                        <p className='hotel-registration__layout-item-data'>2</p>
                      </div>
                      <div className='hotel-registration__layout-item-content hotel-registration__layout-item-content--last'>
                        <button className='button goform-button goform-button--outline-green hotel-registration__layout-item-button'>Edit</button>
                        <button className='button goform-button goform-button--outline-red hotel-registration__layout-item-button'>
                          <SVGIcon src={Icons.Trash} width={22} height={22} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                    <a href='#' className='hotel-registration__button-draft'>Add another room</a>
                    <div className='hotel-registration__button-list-group'>
                      <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                      <Link href='/business/hotel/registration/roompricing/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
    
  export default layoutPricing