import React, { useState } from 'react'
import { BlurPlaceholderImage } from '@/components/elements/images'
import categoryBack from '@/assets/images/arrow_left_green.svg'
import hotelImage from '@/assets/images/hotel_category.png'
import Link from 'next/link'
import alertInfo from '@/assets/images/alert_info.svg'
import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import payment1 from '@/assets/images/hotel_payment_image_1.svg'
import payment2 from '@/assets/images/hotel_payment_image_2.svg'
import payment3 from '@/assets/images/hotel_payment_image_3.svg'
import payment4 from '@/assets/images/hotel_payment_image_4.svg'
import payment5 from '@/assets/images/hotel_payment_image_5.svg'
import payment6 from '@/assets/images/hotel_payment_image_6.svg'
import payment7 from '@/assets/images/hotel_payment_image_7.svg'
import payment8 from '@/assets/images/hotel_payment_image_8.svg'
import { HotelCategory } from '@/types/types'
import { RFHInput, RFHSelect, RFHSelectAndInput, RFHTextarea } from '@/components/forms/fields'
import PhoneInput, { getCountries, getCountryCallingCode, parsePhoneNumber } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import { callAPI } from '@/lib/axiosHelper'

interface LayoutPricingProps {
  categoryId: number
  userName: string
  onCancel: () => void
  onSubmit: () => void
}

const LayoutPricing = ({ categoryId, userName, onCancel, onSubmit }: LayoutPricingProps) => {
  const [confirm, setConfirm] = useState<boolean>(false)
  const fieldShapes = {
    roomName: yup.string().required('Room name is required'),
    roomType: yup.string().required('Room type is required'),
    roomNumber: yup.number().min(1).required('Number of room is required'),
    smokingPolicy: yup.string().required('Smoking policy is required'),
    maxGuest: yup.number().required('Max guest is required'),
    roomSize: yup.number().required('Room size is required'),
    price: yup.number().required('Price is required'),
  }

  const schema = yup.object().shape(fieldShapes)

  const [loading, setLoading] = useState<boolean>(false)
  const [bedCount, setBedCount] = useState(1)
  const [roomSizeType, setRoomSizeType] = useState<string>('Square per meter')
  const [priceType, setPriceType] = useState<string>('$ / Per night')

  const [error, setError] = useState<string>()
  const { register, handleSubmit, reset, formState: { errors, isValid }, getValues, setValue, clearErrors, setError: setFieldError } = useForm({ resolver: yupResolver(schema) })

  // Submit and validate whether is valid or invalid
  // We will need more logic because of step method & grouped form
  const onFormSubmit = async (values) => {
    // setConfirm(true)

    return onSubmit()
  }

  return (
    <div className='hotel-registration'>
      <div className='hotel-registration__step'>
        <div className='container hotel-registration__step-container'>
          <div className='row'>
            <div className='col'>
              <ul className="hotel-registration__step-list">
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <span className='hotel-registration__step-number hotel-registration__step-number--visited'>1</span> Basic info
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <span className='hotel-registration__step-number hotel-registration__step-number--active'>2</span> Layout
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
            {confirm ? (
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
            ) : (
              <div className='hotel-registration__content-container'>
                <div className='hotel-registration__content-title'>
                  <h3 className='hotel-registration__content-title-heading'>Layout & Pricing</h3>
                  <p className='hotel-registration__content-title-caption'>Tell us about your first room. After entering all the necessary info, you can fill in the details of your other rooms.</p>
                </div>
                <div className='goform-alert hotel-registration__content-alert'>
                  <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                  <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
                </div>
                <form onSubmit={handleSubmit(onFormSubmit, onFormSubmit)}>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Room Type</p>
                    <div className='goform-group row'>
                      <div className='col-xl-6'>
                        <label className="form-label goform-label">Room name</label>
                        <RFHSelect
                          register={register('roomName')}
                          onChange={(e) => setValue('roomName', e.target.value, { shouldValidate: true })}
                          error={errors.roomName?.message.toString()}
                        >
                          <option value={''}>Select your room name</option>
                          <option value={'Budget Double or Twin Room'}>Budget Double or Twin Room</option>
                          <option value={'Cabin on Boat'}>Cabin on Boat</option>
                          <option value={'Deluxe Double or Twin Room'}>Deluxe Double or Twin Room</option>
                          <option value={'Deluxe Double or Twin Room with Balcony'}>Deluxe Double or Twin Room with Balcony</option>
                          <option value={'Deluxe Double or Twin Room with City View'}>Deluxe Double or Twin Room with City View</option>
                          <option value={'Deluxe Double or Twin Room with Garden View'}>Deluxe Double or Twin Room with Garden View</option>
                          <option value={'Deluxe Double or Twin Room with Lake View'}>Deluxe Double or Twin Room with Lake View</option>
                          <option value={'Deluxe Double or Twin Room with Mountain View'}>Deluxe Double or Twin Room with Mountain View</option>
                          <option value={'Deluxe Double or Twin Room with Ocean View'}>Deluxe Double or Twin Room with Ocean View</option>
                          <option value={'Deluxe Double or Twin Room with Pool Access'}>Deluxe Double or Twin Room with Pool Access</option>
                          <option value={'Deluxe Double or Twin Room with Pool View'}>Deluxe Double or Twin Room with Pool View</option>
                          <option value={'Deluxe Double or Twin Room with River View'}>Deluxe Double or Twin Room with River View</option>
                          <option value={'Deluxe Double or Twin Room with Sea View'}>Deluxe Double or Twin Room with Sea View</option>
                          <option value={'Deluxe Double or Twin Room with Spa Bath'}>Deluxe Double or Twin Room with Spa Bath</option>
                          <option value={'Double or Twin Room'}>Double or Twin Room</option>
                          <option value={'Double or Twin Room - Disability Access '}>Double or Twin Room - Disability Access </option>
                          <option value={'Double or Twin Room with Balcony '}>Double or Twin Room with Balcony </option>
                          <option value={'Double or Twin Room with Bathroom '}>Double or Twin Room with Bathroom </option>
                          <option value={'Double or Twin Room with Canal View '}>Double or Twin Room with Canal View </option>
                          <option value={'Double or Twin Room with City View'}>Double or Twin Room with City View</option>
                        </RFHSelect>
                      </div>
                      <div className='col-xl-6'>
                        <label className="form-label goform-label">Room type</label>
                        <RFHSelect
                          register={register('roomType')}
                          onChange={(e) => setValue('roomType', e.target.value, { shouldValidate: true })}
                          error={errors.roomType?.message.toString()}
                        >
                          <option value={''}>Select your room type</option>
                          <option value={'Single'}>Single</option>
                          <option value={'Double'}>Double</option>
                          <option value={'Twin'}>Twin</option>
                          <option value={'Twin/Double'}>Twin/Double</option>
                          <option value={'Triple'}>Triple</option>
                          <option value={'Quad'}>Quad</option>
                          <option value={'Family'}>Family</option>
                          <option value={'Suite'}>Suite</option>
                        </RFHSelect>
                      </div>
                    </div>
                    <div className='goform-group row'>
                      <div className='col-xl-6'>
                        <label htmlFor="numberRoom" className="form-label goform-label">Number of room <span className='goform-label__caption'>(of this type)</span></label>
                        <RFHInput register={register('roomNumber')} type="number" min={1} placeholder="00" error={errors.roomNumber?.message.toString()} />
                      </div>
                      <div className='col-xl-6'>
                        <label htmlFor="smookingPolicy" className="form-label goform-label">Smoking policy</label>
                        <RFHSelect
                          register={register('smokingPolicy')}
                          onChange={(e) => setValue('smokingPolicy', e.target.value, { shouldValidate: true })}
                          error={errors.smokingPolicy?.message.toString()}
                        >
                          <option value={''}>Select type</option>
                          <option value={'Non-smoking'}>Non-smoking</option>
                          <option value={'Smoking'}>Smoking</option>
                          <option value={'I have both smoking and non-smoking options for this room type'}>I have both smoking and non-smoking options for this room type</option>
                        </RFHSelect>
                      </div>
                    </div>
                  </div>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Bed Option</p>
                    <div className='goform-alert hotel-registration__content-alert'>
                      <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                      <p>Tell us only about the existing beds in a room (don't include extra beds).</p>
                    </div>
                    {Array.from(Array(bedCount).keys()).map((value) => (
                      <div key={`bed-option-${value}`} data-form="bed-option" className='goform-group row'>
                        <div className='col-xl-6'>
                          <label htmlFor="bedType" className="form-label goform-label">What kind of beds are available in this room?</label>
                          <RFHSelect
                            data-form="bed-type"
                          >
                            <option value={''}>Select your bed type</option>
                            <option value={'Single Bed'}>Single Bed</option>
                            <option value={'Double Bed'}>Double Bed</option>
                            <option value={'Queen Size Bed'}>Queen Size Bed</option>
                            <option value={'King Size Bed'}>King Size Bed</option>
                          </RFHSelect>
                        </div>
                        <div className='col-xl-6'>
                          <label htmlFor="smookingPolicy" className="form-label goform-label">How many bed in the room?</label>
                          <RFHSelect
                            data-form="bed-amount"
                          >
                            <option value={''}>Select amount</option>
                            <option value={1}>1</option>
                            <option value={2}>2</option>
                            <option value={3}>3</option>
                            <option value={4}>4</option>
                            <option value={5}>5</option>
                          </RFHSelect>
                        </div>
                      </div>
                    ))}
                    <div className='goform-group'>
                      <button
                        onClick={() => setBedCount(bedCount + 1)}
                        type="button" className='button goform-button goform-button--outline-green'>+ Add another bed</button>
                    </div>
                    <div className='goform-group'>
                      <label htmlFor="guestCount" className="form-label goform-label">How many guests can stay in this room?</label>
                      <RFHInput register={register('maxGuest')} type="number" min={1} max={8} placeholder="1" defaultValue={1} error={errors.maxGuest?.message.toString()} />
                    </div>
                  </div>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Room Size</p>
                    <label className="form-label goform-label">Room Size</label>
                    <RFHSelectAndInput
                      selectOptions={[{ value: 'Square per meter', label: 'Square per meter' }]}
                      selectValue={roomSizeType} selectOnChange={(e) => setRoomSizeType(e.target.value || null)} register={register('roomSize')} type="number" min={0} placeholder="00" error={errors.roomSize?.message.toString()} />
                  </div>
                  <div className='hotel-registration__content-form'>
                    <p className='hotel-registration__content-form-title'>Price</p>
                    <div className='goform-alert hotel-registration__content-alert'>
                      <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                      <p>This is the lowest price that we automatically apply to this room for all dates. Before your property goes live, you can set seasonal pricing on your property dashboard.</p>
                    </div>
                    <label className="form-label goform-label">Price</label>
                    <RFHSelectAndInput
                      selectOptions={[{ value: '$ / Per night', label: '$ / Per night' }]}
                      selectValue={priceType} selectOnChange={(e) => setPriceType(e.target.value || null)} register={register('price')} type="number" min={0} placeholder="00" error={errors.price?.message.toString()} />
                  </div>
                  <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                    <div>
                      {error && (
                        <div className="d-flex flex-column align-items-stretch text-danger-main">
                          {error}
                        </div>
                      )}
                    </div>
                    <div className='hotel-registration__button-list-group'>
                      <button
                        onClick={() => onCancel()}
                        type='button' className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                      <button type='submit' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item' disabled={loading}>{loading ? 'Please wait...' : 'Continue'}</button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LayoutPricing

export const Facilities = () => {
  return (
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>2</span> Layout
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>3</span> Facilities
                  </Link>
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
                <h3 className='hotel-registration__content-title-heading'>Facilities & Services</h3>
                <p className='hotel-registration__content-title-caption'>Now let us know some general details about your property like facilities available, internet, parking, and the languages you speak</p>
              </div>
              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>
              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Parking</p>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>This information is especially important for those traveling to your property by car.</p>
                  </div>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">Available Parking</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>---</option>
                      <option value={1}>10</option>
                      <option value={2}>20</option>
                      <option value={3}>30</option>
                      <option value={4}>40</option>
                      <option value={5}>50</option>
                    </select>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Breakfast</p>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">Available Breakfast</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>---</option>
                      <option value={1}>Breads</option>
                      <option value={2}>French Fries</option>
                      <option value={3}>Coffee</option>
                      <option value={4}>Tea</option>
                      <option value={5}>Fried Rice</option>
                    </select>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Languages Spoken</p>
                  <label htmlFor="propertyName" className="form-label goform-label">Languages</label>
                  <div className='goform-group row hotel-registration__facilities-lang'>
                    <div className='col hotel-registration__facilities-lang-field'>
                      <select className="form-select goform-select" aria-label="star rating select">
                        <option value={0}>---</option>
                        <option value={1}>Breads</option>
                        <option value={2}>French Fries</option>
                        <option value={3}>Coffee</option>
                        <option value={4}>Tea</option>
                        <option value={5}>Fried Rice</option>
                      </select>
                    </div>
                    <div className='col hotel-registration__facilities-lang-colbutton'>
                      <button className='button goform-button goform-button--outline-green hotel-registration__facilities-lang-button'>+ Add another language</button>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Facilities That Are Popular With Guests</p>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>Guests look for these facilities the most when they’re searching for properties.</p>
                  </div>
                  <div className='goform-group row'>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-wifi' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-wifi" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Free wifi</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-smoking' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-smoking" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Non smoking room</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-rest' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-rest" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Restaurant</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-airport' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-airport" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Airport suffle</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-service' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-service" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Room service</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-family' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-family" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Family room</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-bar' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-bar" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Bar</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-spa' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-spa" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Spa</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-front' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-front" className='goform-selection__label hotel-registration__facilities-checkbox-label'>24 - Front desk</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-jacuzzi' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-jacuzzi" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Hot tub/Jacuzzi</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-sauna' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-sauna" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Sauna</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-ac' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-ac" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Air conditioning</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-fitness' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-fitness" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Fitness center</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-waterpark' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-waterpark" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Waterpark</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-garden' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-garden" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Garden</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-terrace' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-terrace" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Terrace</label>
                      </div>
                    </div>
                    <div className='col-xl-4 col-lg-4 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__facilities-checkbox">
                        <input type="checkbox" id='facilities-terrace-2' className="form-check-input goform-selection__input" />
                        <label htmlFor="facilities-terrace-2" className='goform-selection__label hotel-registration__facilities-checkbox-label'>Terrace</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                    <Link href='/business/hotel/registration/amenities/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Amenities = () => {
  return (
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>2</span> Layout
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>3</span> Facilities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/amenities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>4</span> Amenities
                  </Link>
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
                <h3 className='hotel-registration__content-title-heading'>Amenities</h3>
                <p className='hotel-registration__content-title-caption'>You're almost done! We just need a few more details about the extra bed options you provide, plus any amenities or specific features and services available.</p>
              </div>
              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>
              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Extra Bed Option</p>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>These are the options for beds that can be added upon request.</p>
                  </div>
                  <label htmlFor="propertyName" className="form-label goform-label">Can you provide extra beds?</label>
                  <div className='goform-group'>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="extrabedRadioOptions" id="hotelregRadio1" defaultValue="yes" />
                      <label className="form-check-label" htmlFor="extrabedRadio1">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="extrabedRadioOptions" id="hotelregRadio2" defaultValue="no" />
                      <label className="form-check-label" htmlFor="extrabedRadio2">No</label>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Amenities</p>
                  <div className='hotel-registration__content-inner'>
                    <p className='hotel-registration__content-inner-title'>Most requested by Guest</p>
                    <div className='hotel-registration__content-inside'>
                      <div className='hotel-registration__content-inside-header'>
                        <div className="form-check form-check-inline">
                          <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                          <label className="form-check-label" htmlFor="allroomCheck">Air conditioning</label>
                        </div>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="all" />
                        <label className="form-check-label" htmlFor="acRadio1">All room</label>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Some room</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Bathub</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className='hotel-registration__content-inside-header'>
                        <div className="form-check form-check-inline">
                          <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                          <label className="form-check-label" htmlFor="allroomCheck">Spa tub</label>
                        </div>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="all" />
                        <label className="form-check-label" htmlFor="acRadio1">All room</label>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Some room</label>
                      </div>
                      <p className='hotel-registration__amenities-radio-help'>Select where this amenity is available.</p>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Budget single room</label>
                      </div>
                      <div className="form-check hotel-registration__amenities-radio">
                        <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="some" />
                        <label className="form-check-label" htmlFor="acRadio2">Deluxe Double Room (2 Adults + 1 Child)</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Flat-screen TV</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Electric kattle</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Balcony</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">View</label>
                      </div>
                    </div>

                    <div className='hotel-registration__content-inside'>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                        <label className="form-check-label" htmlFor="allroomCheck">Terrace</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Back</button>
                    <Link href='/business/hotel/registration/photos/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Photo = () => {
  return (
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>2</span> Layout
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>3</span> Facilities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/amenities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>4</span> Amenities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/photos/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>5</span> Photos
                  </Link>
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
                <h3 className='hotel-registration__content-title-heading'>Property Photos</h3>
                <p className='hotel-registration__content-title-caption'>
                  Great photos invite guests to get the full experience of your property, so upload some high-resolution photos that
                  represent all your property has to offer. We'll display these photos on your property's page on the Booking.com website.
                </p>
              </div>

              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>

              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Photo Gallery</p>
                  <div className='goform-drag-upload'>
                    <p className='goform-drag-upload__title'>Drag and drop your photos here</p>
                    <p className='goform-drag-upload__caption'>You’ll also be able to upload more after registration</p>
                    <p className='goform-drag-upload__caption'>Or</p>
                    <button type='button' className='button goform-button goform-button--fill-green goform-drag-upload__button'>
                      <SVGIcon className='goform-drag-upload__button-icon' src={Icons.Plus} width={20} height={20} /> Add photos</button>
                  </div>
                  <div className='goform-tips'>
                    <div className='goform-tips__icon'>
                      <SVGIcon src={Icons.Lamp} width={24} height={24} />
                    </div>
                    <div className='goform-tips__text'>
                      <h6 className='goform-tips__text-title'>Tips</h6>
                      <p className='goform-tips__text-caption'>Guests love photos! Here are some tips to help you take great photos of your property</p>
                    </div>
                    <a href='#' className='goform-tips__text-link'>See tips</a>
                  </div>
                </div>
                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Back</button>
                    <Link href='/business/hotel/registration/policies/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Policies = () => {
  return (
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>2</span> Layout
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>3</span> Facilities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/amenities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>4</span> Amenities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/photos/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>5</span> Photos
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/policies/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>6</span> Policies
                  </Link>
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
                <h3 className='hotel-registration__content-title-heading'>Policies</h3>
                <p className='hotel-registration__content-title-caption'>
                  Specify some basic policies. Do you allow children or pets? How flexible are you with cancellations?
                </p>
              </div>

              <div className='goform-alert hotel-registration__content-alert'>
                <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                <p>After you complete registration you'll be able to make changes to your listing before it goes live</p>
              </div>

              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Cancellation</p>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">How many days in advance can guests cancel free of charge?</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>Day of arrival</option>
                      <option value={1}>6 Hours before check-In</option>
                      <option value={2}>1 Day before check-In</option>
                      <option value={3}>2 Day before check-In</option>
                      <option value={4}>3 Day before check-In</option>
                      <option value={5}>7 Day before check-In</option>
                      <option value={6}>14 Day before check-In</option>
                    </select>
                  </div>
                </div>

                <div className='hotel-registration__content-form hotel-registration__content-form--row'>
                  <div className='hotel-registration__content-form-col hotel-registration__poli-left-col'>
                    <p className='hotel-registration__poli-form-title'>Protect Against Accidental Bookings</p>
                    <p className='hotel-registration__content-form-caption'>
                      To save you time handling accidental bookings, we automatically waive cancellation fees for guests who cancel within
                      the first 24 hours of a booking being made. You can change this period of time later in your property management
                      platform.
                    </p>
                  </div>
                  <div className='hotel-registration__content-form-col'>
                    <div className='goform-switches hotel-registration__poli-switch'>
                      <input className='goform-switches__check' type="checkbox" id="checkone" />
                      <label htmlFor="checkone">
                        <span></span>
                        <span></span>
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      {/* <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked" defaultChecked /> */}
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-slice row'>
                  <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                    <div className='hotel-registration__content-form'>
                      <p className='hotel-registration__content-form-title'>Check In</p>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">From :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">To :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                    <div className='hotel-registration__content-form'>
                      <p className='hotel-registration__content-form-title'>Check Out</p>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">From :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                      <div className='goform-group'>
                        <label htmlFor="checkInFrom" className="form-label goform-label">To :</label>
                        <select id='checkInFrom' className="form-select goform-select" aria-label="star rating select">
                          <option value={0}>00:00 PM</option>
                          <option value={1}>01:00 PM</option>
                          <option value={2}>03:00 PM</option>
                          <option value={3}>04:00 PM</option>
                          <option value={4}>05:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title hotel-registration__poli-child-title'>Children</p>
                  <div className='goform-group row'>
                    <div className='col-xl-6 col-xl-offset-6 col-lg-6 col-md-12'>
                      <label htmlFor="contactName" className="form-label goform-label goform-label--text-bold hotel-registration__poli-child-label">
                        Can you accommodate children? (You can specify the ages and prices later)
                      </label>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="hotelregRadioOptions" id="hotelregRadio1" defaultValue="yes" />
                        <label className="form-check-label" htmlFor="hotelregRadio1">Yes</label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="hotelregRadioOptions" id="hotelregRadio2" defaultValue="no" />
                        <label className="form-check-label" htmlFor="hotelregRadio2">No</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title hotel-registration__poli-child-title'>Children</p>
                  <div className='goform-group'>
                    <label htmlFor="propertyName" className="form-label goform-label">Star Rating</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      <option value={0}>Yes</option>
                      <option value={1}>No</option>
                    </select>
                  </div>
                  <div className='goform-alert hotel-registration__content-alert'>
                    <BlurPlaceholderImage className='goform-alert-image' alt='image' src={alertInfo} width={28} height={28} />
                    <p>Some guests like to travel with their furry friends. Indicate if you allow pets and if any charges apply.</p>
                  </div>
                </div>

                <div className='hotel-registration__button-list hotel-registration__button-list--draft'>
                  <a href='#' className='hotel-registration__button-draft'>Save as draft</a>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item'>Cancel</button>
                    <Link href='/business/hotel/registration/payment/' className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Continue</Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Payment = () => {
  return (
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
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/layoutpricing/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>2</span> Layout
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/facilities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>3</span> Facilities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/amenities/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>4</span> Amenities
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/photos/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>5</span> Photos
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--visited">
                  <Link href='/business/hotel/registration/policies/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--visited'>6</span> Policies
                  </Link>
                </li>
                <li className="hotel-registration__step-list-item hotel-registration__step-list-item--active">
                  <Link href='/business/hotel/registration/payment/'>
                    <span className='hotel-registration__step-number hotel-registration__step-number--active'>7</span> Payment
                  </Link>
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
                <h3 className='hotel-registration__content-title-heading'>Payments</h3>
                <p className='hotel-registration__content-title-caption'>
                  Specify the payment types you accept, tax details, and other options like additional charges.
                </p>
              </div>
              <form>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Guest Payment Option</p>
                  <div className='goform-group row'>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment1} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>American express</p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment2} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>Visa </p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment3} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>Euro/Mastercard</p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment4} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>Dinners club</p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment5} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>JCB</p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment6} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>Maestro</p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment7} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>Discover</p>
                        </label>
                      </div>
                    </div>
                    <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                      <div className="form-check goform-selection hotel-registration__payment-checkbox">
                        <input type="checkbox" id='paymentOption' className="form-check-input goform-selection__input" />
                        <label htmlFor="paymentOption" className='goform-selection__label hotel-registration__payment-checkbox-label'>
                          <BlurPlaceholderImage className='hotel-registration__payment-option-image' alt='image' src={payment8} width={56} height={32} />
                          <p className='hotel-registration__payment-option-font'>Union credit card</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Commission Payment</p>
                  <div className="hotel-registration__content-comm-payment">
                    <p className='hotel-registration__content-comm-payment__left'>At the beginning of each month, we'll send you an invoice for all complete bookings in the previous month.
                    </p>
                    <p className='hotel-registration__content-comm-payment__right'>Commission presentage 15%</p>
                  </div>
                  <div className='goform-group'>
                    <label htmlFor="Name" className="form-label goform-label hotel-registration__payment-comm-label">What name should be placed on the invoice (e.g. legal/company name)?</label>
                    <input type="text" placeholder='Enter your your name' className="form-control goform-input" id="Name" aria-describedby="NameHelp" />
                  </div>
                  <div className='col-xl-8 col-lg-6 col-md-12'>
                    <label htmlFor="contactName" className="form-label goform-label goform-label--text-bold hotel-registration__poli-child-label">
                      Does this recipient have the same address as your property?
                    </label>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="hotelregRadioOptions" id="hotelregRadio1" defaultValue="yes" />
                      <label className="form-check-label" htmlFor="hotelregRadio1">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="hotelregRadioOptions" id="hotelregRadio2" defaultValue="no" />
                      <label className="form-check-label" htmlFor="hotelregRadio2">No</label>
                    </div>
                  </div>
                </div>
                <div className="form-check goform-selection hotel-registration__payment-checkbox">
                  <input type="checkbox" id='terms1' className="form-check-input goform-selection__input goform-selection__input-terms" />
                  <label htmlFor="terms1" className='hotel-registration__payment-terms'>
                    <p>I certify that this is a legitimate accommodation business with all necessary licenses and permits, which can be shown upon first request. Booking.com B.V. reserves the right to verify and investigate any details provided in this registration.</p>
                  </label>
                </div>
                <div className="form-check goform-selection hotel-registration__payment-checkbox">
                  <input type="checkbox" id='terms1' className="form-check-input goform-selection__input goform-selection__input-terms" />
                  <label htmlFor="terms1" className='hotel-registration__payment-terms'>
                    <p>I have read, accepted, and agreed to the <b>General Delivery Terms</b> and <b>Privacy Statement.</b>
                      Booking.com enables accommodations and guests to communicate through Booking.com, which receives and processes communications in accordance with the Booking.com Privacy Statement and General Delivery Terms.</p>
                  </label>
                </div>
                <div className='hotel-registration__button-list hotel-registration__button-list--payment'>
                  <div className='hotel-registration__button-list-group'>
                    <button className='button goform-button goform-button--outline-green goform-button--large-text hotel-registration__button-list-item hotel-registration__button-list-item'>Complete and open later</button>
                    <Link href={"/business/hotel/dashboard"} className='button goform-button goform-button--fill-green goform-button--large-text hotel-registration__button-list-item'>Complete and open for booking</Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}