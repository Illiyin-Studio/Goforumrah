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
  id: number
  onCancel: () => void
  onSubmit: () => void
}

interface Layout {
  roomName: string
  roomType: string
  roomNumber: number
  smokingPolicy: string
  maxGuest: number
  roomSize: number
  price: number
  beds: { type: string, amount: number }[]
  roomSizeType: string
  priceType: string
}

const LayoutPricing = ({ id, onCancel, onSubmit }: LayoutPricingProps) => {
  const [layouts, setLayouts] = useState<Layout[]>([])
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

  const [beds, setBeds] = useState<{ type: string, amount: number }[]>([{ type: '', amount: 1 }])
  const [roomSizeType, setRoomSizeType] = useState<string>('Square per meter')
  const [priceType, setPriceType] = useState<string>('$ / Per night')

  const [loading, setLoading] = useState<boolean>(false)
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
                    {beds.map(({ type, amount }, index) => (
                      <div key={`bed-option-${index}`} data-form="bed-option" className='goform-group row'>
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
                        onClick={() => setBeds([...beds, { type: '', amount: 1 }])}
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