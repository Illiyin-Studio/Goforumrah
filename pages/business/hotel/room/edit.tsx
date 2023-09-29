import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'

import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import LayoutForm from '@/components/pages/business/hotel/registration/layout'
import SVGIcon from '@/components/elements/icons'
import { BlurPlaceholderImage } from '@/components/elements/images'
import alertInfo from '@/assets/images/alert_info.svg'
import { Icons } from '@/types/enums'
import { callAPI } from '@/lib/axiosHelper'
import CustomDropzone from '@/components/dropzone'
import useFetch from '@/hooks/useFetch'
import { set } from 'react-hook-form'

const HeaderAllocation = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"/business/hotel/room"}>
            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} color='#1CB78D'/>
          </Link>
          <h4 className='car-dashboard__content-title-heading'>Edit Room</h4>
        </div>
      </div>
    </header>
  )
}

const EditRoomPage = () => {
  
  const [hotelData, setHotelData] = useState({})
  const [amenities, setAmenities] = useState<{ [name: string]: { all: boolean, layouts: number[] } }>({})
  const [images, setImages] = useState<{ name: string, url: string }[]>([])
  const [roomType, setRoomType] = useState('')
  const [hotelBed, setHotelBed] = useState([])
  const [guestCount, setGuestCount] = useState(1)

  const router = useRouter()
  const id_hotel_layout = router.query.id_hotel_layout

  useEffect(() => {
    if (!id_hotel_layout) {
      return
    }

    const getDataHotel = async () => {
      const {ok, error, data} = await callAPI(`/hotel-layout/show-v3`, 'POST', {'id_hotel_layout': id_hotel_layout}, true)
      if (error) {
        console.log('Error get data hotel: ', error);
      }
      if (ok) {
        setHotelData(data)
        setRoomType(data.room_type)
        setHotelBed(data.hotel_bed)
        setGuestCount(data.guest_count)
        setAmenities(data.amenities)
      }
    }

    getDataHotel()
  }, [id_hotel_layout])
  
  console.log('Id Hotel Layout: ', id_hotel_layout);
  console.log('Hotel Data: ', hotelData);
  console.log('Hotel Bed: ', hotelBed);
  console.log('Guest Count: ', guestCount);
  console.log('Amenities: ', amenities);
  
  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()


    const payload = {
      photos: images.map(({ url }) => url)
    }

  }

  const handleGuestCountChange = (e) => {
    setGuestCount(e.target.value)
  }

  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <div className='hotel-registration'>
        <HeaderAllocation />
        <div className='container'>
          <div className='row'>
            <div className='col'>
              <div className='hotel-registration__content-container'>

                <form onSubmit={onFormSubmit}>
                  <div className='hotel-registration__content-form'>
                    <div className="admin-property-business__form-header">
                      <p className='admin-property-business__content-form-title admin-property-business__content-form-title--image'>Image</p>
                      <div className="admin-property-business__content-btn">
                        <button type='button' className="admin-property-business__photo-btn admin-property-business__photo-btn--danger">Remove</button>
                        <button type='button' className="admin-property-business__photo-btn admin-property-business__photo-btn--success">Add Photos</button>
                      </div>
                    </div>
                    <div style={{ marginBottom: 24 }}>
                      <CustomDropzone
                        images={images}
                        setImages={setImages}
                      />
                    </div>
                  </div>
                </form>

                <div className="hotel-registration__content-form">
                  <p className='admin-property-business__content-form-title'>Room Type</p>
                  <div className="admin-property-business__form-wrapper">
                    {/* <div className="admin-property-business__form-content-wrapper">
                      <label htmlFor="streetAddress" className="form-label goform-label">Category Name</label>
                      <select name="country" id="" className='w-100 admin-property-business__content-form-select'>
                        <option value="">Standard Room</option>
                        <option value="">King Room</option>
                        <option value="">Queen Room</option>
                      </select>
                    </div> */}
                    <div className="admin-property-business__form-content-wrapper">
                      <label htmlFor="streetAddress" className="form-label goform-label">Room Name</label>
                      <input
                        type="text" 
                        placeholder='Double Or Twin Room' 
                        name='roomName' 
                        className='form-control' 
                        value={roomType}
                        onChange={(e) => {
                          setRoomType(e.target.value)
                        }}
                      />
                    </div>
                    <div className="admin-property-business__content-separator"></div>
                    <div className="admin-property-business__form-wrapper row d-flex align-items-center">
                      <div className="admin-property-business__content-form-wrapper">
                        <div className="admin-property-business__form-content-wrapper w-100">
                          <label htmlFor="bedType" className="form-label goform-label">Bed type</label>
                          {hotelBed.map((bed, index) => (
                            <select 
                              name="bedType" 
                              id={`bedType-${index}`} 
                              className='w-100 admin-property-business__content-form-select' 
                              key={index}
                              value={bed.bed_type}
                            >
                              <option value="Single bed">Single Bed</option>
                              <option value="Double bed">Double Bed</option>
                              <option value="Triple bed">Triple Bed</option>
                            </select>
                          ))}
                        </div>
                        <div className="admin-property-business__form-content-wrapper w-100">
                          <label htmlFor="bedType" className="form-label goform-label">Number of bed</label>
                          {hotelBed.map((bed, index) => (
                          <select 
                            name="bedAmount" 
                            id={`bedAmount-${index}`} 
                            className='w-100 admin-property-business__content-form-select' 
                            key={index}
                            value={bed.amount}
                          >
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                          </select>
                          ))}
                        </div>
                      </div>
                      <button type='button' className='admin-property-business__form-btn'>
                        <SVGIcon src={Icons.Plus} width={16} height={16} color='#1CB78D'/>
                        Add Bed
                      </button>
                    </div>

                    <div className="admin-property-business__content-separator"></div>
                    <div className="admin-property-business__form-content-wrapper">
                      <label htmlFor="guestCount" className="form-label goform-label">Guest Number</label>
                      <select value={guestCount} onChange={handleGuestCountChange} name="guestCount" id="guestCount" className='w-100 admin-property-business__content-form-select'>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                      </select>
                    </div>

                  </div>
                  
                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Amenities</p>
                  <div className='hotel-registration__content-inner'>
                    <p className='hotel-registration__content-inner-title'>Most requested by Guest</p>
                    {['Air conditioning', 'Bathub', 'Spa tub', 'Flat-screen TV', 'Electric kattle', 'Balcony', 'View', 'Terrace'].map((amenity, index) => (
                      <div key={`amenity-${index}`} className='hotel-registration__content-inside'>
                        {Object.keys(amenities).includes(amenity) ? (
                          <>
                          
                          </>
                        ) : (
                          <div className="form-check form-check-inline">
                            <input className="form-check-input" type="checkbox" name={`amenity-${index}`} id={`amenity-${index}`} />
                            <label className="form-check-label" htmlFor={`amenity-${index}`}>{amenity}</label>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className='row'>
                    <div className='col-12'>
                      <div className='hotel-dashboard__button-list'>
                        <button type='button' className='button goform-button goform-button--outline-green hotel-dashboard__button-list-item' data-bs-toggle="modal" data-bs-target="#AddValidation">Cancel</button>
                        <button type='button' className='button goform-button goform-button--fill-green hotel-dashboard__button-list-item' data-bs-toggle="modal" data-bs-target="#SaveValidation">Continue</button>
                      </div>
                    </div>
                  </div>  
              </div>
            </div>
          </div>
        </div>
      </div>
      <ModalSaveValidation />
      <ModalAddValidation />
    </Layout>
  )
}

const ModalSaveValidation = () => {
  return (
    <div  className="modal fade" id="SaveValidation" tabIndex={-1} aria-labelledby="SaveValidationLabel" aria-hidden="true">
      <div className="modal-dialog cancelation__modal admin-reservation__modal">
        <div className="modal-content admin-reservation__modal-content">
          <div className="admin-reservation__modal-wrapper">
            <div className="admin-reservation__notification-icon admin-reservation__notification-icon--success">
              <SVGIcon src={Icons.CheckRoundedGreen} width={48} height={48} />
            </div>
            <div className="company-detail__popup-contents">
              <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Are you sure want to edit this room ?</h3>
              <p className="company-detail__content-caption--popup">If you agree, the room will be update immediately</p>
            </div>
          </div>
          <div className='company-detail__button-list-group row'>
            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
            </div>
            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Yes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ModalAddValidation = () => {
  return (
    <div  className="modal fade" id="AddValidation" tabIndex={-1} aria-labelledby="AddValidationLabel" aria-hidden="true">
      <div className="modal-dialog cancelation__modal admin-reservation__modal">
        <div className="modal-content admin-reservation__modal-content">
          <div className="admin-reservation__modal-wrapper">
            <div className="admin-reservation__notification-icon admin-reservation__notification-icon--success">
              <SVGIcon src={Icons.CheckRoundedGreen} width={48} height={48} />
            </div>
            <div className="company-detail__popup-contents">
              <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Are you sure want to add this room ?</h3>
              <p className="company-detail__content-caption--popup">If you agree, the room will be added immediately</p>
            </div>
          </div>
          <div className='company-detail__button-list-group row'>
            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Cancel</button>
            </div>
            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
              <button type='button' data-bs-dismiss="modal" className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Yes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


export default EditRoomPage
