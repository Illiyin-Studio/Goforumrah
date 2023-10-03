import React, { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { useDropzone } from 'react-dropzone'
import styles from './index.module.scss'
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

const HeaderAllocation = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link className="d-flex gap-2 align-items-center" href={"/business/hotel/room"}>
            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} color='#1CB78D' />
            <h4 className='car-dashboard__content-title-heading'>Edit Room</h4>
          </Link>
        </div>
      </div>
    </header>
  )
}

const Photos = () => {

  const [isRemoveShow, setIsRemoveShow] = useState(false);

  const handleRemoveShow = () => {
    setIsRemoveShow(!isRemoveShow)
  }

  const dropzoneOptions = {
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
    },
    maxFiles: 10,
    maxSize: 10000000,
    multiple: true,
    onDropAccepted: useCallback((acceptedFiles) => {
      acceptedFiles.forEach((file) => {
        const reader = new FileReader()

        reader.onabort = () => console.log('file reading was aborted')
        reader.onerror = () => console.log('file reading has failed')
        reader.onloadend = () => {
          setImages((prevState) => [...prevState, { name: file?.name || '', url: reader.result.toString() }])
        }
        reader.readAsDataURL(file)
      })

    }, []),
  }
  const { getRootProps: getRootPropsImages2, getInputProps: getInputPropsImages2 } = useDropzone(dropzoneOptions)


  const { data: session, status } = useSession()
  const router = useRouter()
  const hotelId = router.query.hotelId

  const { ok: isLayoutOK, data: layoutData, error: layoutError, loading: layoutLoading } = useFetch('/hotel-layout/show', 'POST', { id_hotel: hotelId }, true)

  const [extraBed, setExtraBed] = useState<boolean>(false)
  const [amenities, setAmenities] = useState<{ [name: string]: { all: boolean, layouts: number[] } }>({})
  const [layouts, setLayouts] = useState<number[]>([])

  const [images, setImages] = useState<{ name: string, url: string }[]>([])

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()


    const payload = {
      photos: images.map(({ url }) => url)
    }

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
                        {images.length > 0 ?
                          (
                            <button type='button' className="btn btn-outline-danger btn-sm" onClick={handleRemoveShow}>Remove</button>
                          ) : (
                            <button type='button' className="btn btn-outline-danger btn-sm disabled" style={{ opacity: "0.5 !important" }}>Remove</button>
                          )
                        }
                        <div>
                          {images.length > 0 ? (
                            <div {...getRootPropsImages2()} className="dropzone-edit-room">
                              <div>
                                <button type="button" className="btn btn-outline-success btn-sm">
                                  <span>Add Photos</span>
                                </button>
                              </div>
                              <input {...getInputPropsImages2()} />
                            </div>
                          ) : (
                            <>
                              <label className="btn btn-outline-success btn-sm disabled" htmlFor="addPhotosLabel" style={{ opacity: "0.5 !important" }}>Add Photos</label>
                              <input type="file" id="addPhotosLabel" hidden />
                            </>
                          )
                          }

                        </div>
                      </div>
                    </div>
                    <div style={{ marginBottom: 24 }}>
                      {images.length > 0 ? (
                        <div style={{ display: "none" }}>
                          <CustomDropzone
                            images={images}
                            setImages={setImages}
                          />
                        </div>
                      ) : (
                        <CustomDropzone
                          images={images}
                          setImages={setImages}
                        />
                      )
                      }
                      <div className="admin-property-business wrapper">
                        {!!images.length && (
                          <div className="uploadedImages">
                            {images.map(({ name, url }, index) => (
                              <div key={index} className="column">
                                <div className="image" title={name} style={{ backgroundImage: `url('${url}')` }}>

                                  {isRemoveShow ?
                                    (
                                      <>
                                        <div
                                          onClick={() => {
                                            setImages(images.filter((_, i) => i !== index));
                                          }}
                                          className="removeButton"
                                        >
                                          <SVGIcon src={Icons.CloseIcon} width={12} height={12} />
                                        </div>
                                      </>
                                    ) : (
                                      ''
                                    )
                                  }
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </form>

                <div className="hotel-registration__content-form">
                  <p className='admin-property-business__content-form-title'>Room Type</p>
                  <div className="admin-property-business__form-wrapper">
                    <div className="admin-property-business__form-content-wrapper">
                      <label htmlFor="streetAddress" className="form-label goform-label">Category Name</label>
                      <select name="country" id="" className='w-100 admin-property-business__content-form-select'>
                        <option value="">Standard Room</option>
                        <option value="">King Room</option>
                        <option value="">Queen Room</option>
                      </select>
                    </div>
                    <div className="admin-property-business__form-content-wrapper">
                      <label htmlFor="streetAddress" className="form-label goform-label">Room Name</label>
                      <input type="text" placeholder='Double Or Twin Room' name='roomName' className='form-control' />
                    </div>
                    <div className="admin-property-business__content-separator"></div>
                    <div className="admin-property-business__form-wrapper row d-flex align-items-center">
                      <div className="admin-property-business__content-form-wrapper">
                        <div className="admin-property-business__form-content-wrapper w-100">
                          <label htmlFor="streetAddress" className="form-label goform-label">Bed type</label>
                          <select name="country" id="" className='w-100 admin-property-business__content-form-select'>
                            <option value="">Standard Room</option>
                            <option value="">Double Room</option>
                            <option value="">Triple Room</option>
                          </select>
                        </div>
                        <div className="admin-property-business__form-content-wrapper w-100">
                          <label htmlFor="streetAddress" className="form-label goform-label">Number of bed</label>
                          <select name="country" id="" className='w-100 admin-property-business__content-form-select'>
                            <option value="">1</option>
                            <option value="">2</option>
                            <option value="">3</option>
                          </select>
                        </div>
                      </div>
                      <button type='button' className='admin-property-business__form-btn'>
                        <SVGIcon src={Icons.Plus} width={16} height={16} color='#1CB78D' />
                        Add Bed
                      </button>
                    </div>
                    <div className="admin-property-business__content-separator"></div>
                    <div className="admin-property-business__form-content-wrapper">
                      <label htmlFor="streetAddress" className="form-label goform-label">Guest Number</label>
                      <select name="country" id="" className='w-100 admin-property-business__content-form-select'>
                        <option value="">1</option>
                        <option value="">2</option>
                        <option value="">3</option>
                      </select>
                    </div>
                  </div>

                </div>

                <div className='hotel-registration__content-form'>
                  <p className='hotel-registration__content-form-title'>Amenities</p>
                  <div className='hotel-registration__content-inner'>
                    <p className='hotel-registration__content-inner-title'>Most requested by Guest</p>
                    {['Air conditioning', 'Bathub', 'Spa tub', 'Flat-screen TV', 'Electric kattle', 'Balcony', 'View', 'Terrace'].map((amenity, index) => (
                      <label key={`amenity-${index}`} className='hotel-registration__content-inside' htmlFor={`amenity-${index}`} >
                        {Object.keys(amenities).includes(amenity) ? (
                          <>

                          </>
                        ) : (
                          <div className="form-check form-check-inline">
                            <input className="form-check-input" type="checkbox" name={`amenity-${index}`} id={`amenity-${index}`} />
                            <label className="form-check-label" htmlFor={`amenity-${index}`}>{amenity}</label>
                          </div>
                        )}
                      </label>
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
    </Layout >
  )
}

const ModalSaveValidation = () => {
  return (
    <div className="modal fade" id="SaveValidation" tabIndex={-1} aria-labelledby="SaveValidationLabel" aria-hidden="true">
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
    <div className="modal fade" id="AddValidation" tabIndex={-1} aria-labelledby="AddValidationLabel" aria-hidden="true">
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

export default Photos