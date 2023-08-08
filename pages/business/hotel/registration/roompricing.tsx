import Layout from '@/components/layout'
import React from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import alertInfo from '@/assets/images/alert_info.svg'
import Link from 'next/link'

const roomPricing = () => {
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
                <div className='goform-alert hotel-registration__content-alert'>
                  <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                  <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
                </div>
                <form>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Room Type</p>
                    <div className='goform-group row'>
                      <div className="col-xl-6">
                        <label htmlFor="roomName" className="form-label goform-label">Room name</label>
                        <select className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>Select your room name</option>
                          <option value={1}>Standart room</option>
                          <option value={2}>Standart room</option>
                        </select>
                      </div>
                      <div className="col-xl-6">
                        <label htmlFor="propertyName" className="form-label goform-label">Room type</label>
                        <select className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>Select your room type</option>
                          <option value={1}>Single</option>
                          <option value={2}>Double</option>
                          <option value={3}>Triple</option>
                          <option value={4}>Quad</option>
                          <option value={5}>Family</option>
                          <option value={6}>Suite</option>
                        </select>
                      </div>
                    </div>
                    <div className='goform-group row'>
                      <div className='col-xl-6'>
                        <label htmlFor="numberRoom" className="form-label goform-label">Number of room <span className='goform-label__caption'>(of this type)</span></label>
                        <input type="number" placeholder='00' className="form-control goform-input" id="numberRoom" aria-describedby="numberRoomHelp" />
                      </div>
                      <div className='col-xl-6'>
                        <label htmlFor="smookingPolicy" className="form-label goform-label">Smoking policy</label>
                        <input type="text" placeholder='Select type' className="form-control goform-input" id="smookingPolicy" aria-describedby="smookingPolicyHelp" />
                      </div>
                    </div>
                  </div>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Bed Option</p>
                    <div className='goform-alert hotel-registration__content-alert'>
                      <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                      <p>Tell us only about the existing beds in a room (don't include extra beds).</p>
                    </div>
                    <div className='goform-group row'>
                      <div className='col-xl-6'>
                        <label htmlFor="bedType" className="form-label goform-label">What kind of beds are available in this room?</label>
                        <select className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>Select your bed type</option>
                          <option value={1}>Single Bed</option>
                          <option value={2}>Double Bed</option>
                          <option value={3}>Queen Size Bed</option>
                          <option value={4}>King Size Bed</option>
                        </select>
                      </div>
                      <div className='col-xl-6'>
                        <label htmlFor="smookingPolicy" className="form-label goform-label">Amount</label>
                        <select className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>Select</option>
                          <option value={1}>1</option>
                          <option value={2}>2</option>
                          <option value={3}>3</option>
                          <option value={4}>4</option>
                          <option value={5}>5</option>
                        </select>
                      </div>
                    </div>
                    <div className='goform-group'>
                      <button className='button goform-button goform-button--outline-green'>+ Add another bed</button>
                    </div>
                    <div className='goform-group'>
                      <label htmlFor="guestCount" className="form-label goform-label">How many guests can stay in this room?</label>
                      <select className="form-select goform-select" aria-label="guest count select">
                        <option value={0}>Add people</option>
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={4}>4</option>
                        <option value={5}>5</option>
                      </select>
                    </div>
                  </div>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Room Size</p>
                    <label htmlFor="guestCount" className="form-label goform-label">Country/Region</label>
                    <div className="input-group goform-dropdown-phone">
                      <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Square per meter</button>
                      <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#">Square per meter</a></li>
                        <li><a className="dropdown-item" href="#">Square per meter</a></li>
                      </ul>
                      <input type="number" placeholder='00' className="form-control" aria-label="Phone Number 2" />
                    </div>
                  </div>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Price</p>
                    <div className='goform-alert hotel-registration__content-alert'>
                      <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                      <p>This is the lowest price that we automatically apply to this room for all dates. Before your property goes live, you can set seasonal pricing on your property dashboard.</p>
                    </div>
                    <label htmlFor="guestCount" className="form-label goform-label">Price</label>
                    <div className="input-group goform-dropdown-phone">
                      <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">$ / Per night</button>
                      <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#">$ / Per night</a></li>
                        <li><a className="dropdown-item" href="#">Rp / Per night</a></li>
                      </ul>
                      <input type="number" placeholder='00' className="form-control" aria-label="Phone Number 2" />
                    </div>
                  </div>
                  <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                    <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                    <div className='hotel-registration__button-list-group'>
                      <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                      <Link href='/business/hotel/registration/facilities/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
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
    
  export default roomPricing