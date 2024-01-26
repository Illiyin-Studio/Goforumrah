/* eslint-disable @next/next/no-img-element */

import Layout from '@/components/layout'
import React, { useEffect, useState, useRef } from 'react'
import Navbar from '@/components/business/car/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'
import { callAPI } from '@/lib/axiosHelper';
import { useSession } from "next-auth/react"
import LoadingOverlay from '@/components/loadingOverlay';
import { useRouter } from 'next/router';
import SVGIcon from '@/components/elements/icons';
import { Icons } from '@/types/enums';
import placeholder from '@/public/images/placeholder.svg';


const AddFleet = () => {
   const router = useRouter()
   const { data: session, status } = useSession();

   const [loading, setLoading] = useState<boolean>(false);
   const [CarPhotos, setCarPhotos] = useState<any>([])
   const [errors, setErrors] = useState<any>(null);
   const [formData, setFormData] = useState<any>({
      fuel_type: '',
      car_brand: '',
      model: '',
      edition: '',
      transmission: '',
      aircon: '',
      quantity: '',
      total_car: ''
   })

   const id_car_business = (status === 'authenticated' || session) ? Number(session.user.id) : null
   const inputFileRef = useRef(null);

   //Photo Functionality

   const handleAddPhotosClick = () => { // For add photos
      // Trigger input file click to open file dialog
      if (inputFileRef && inputFileRef.current) {
         inputFileRef.current.click();
      }
   };

   const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;

      const convertToBase64 = (file) => {
         return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => {
               resolve(reader.result);
            };

            reader.onerror = reject;

            reader.readAsDataURL(file);
         });
      };

      const uploadedPhotos = await Promise.all(
         Array.from(files).map(async (file) => {
            const base64String = await convertToBase64(file);
            return base64String;
         })
      );

      setCarPhotos([...CarPhotos, ...uploadedPhotos]);
   };

   const handleDeletePhoto = (index) => {
      const updatedPhotos = [...CarPhotos];
      updatedPhotos.splice(index, 1);
      setCarPhotos(updatedPhotos);
   };


   useEffect(() => {
      if (!id_car_business) return

      const addIdCar = {
         ...formData,
         id_car_business
      }
      setFormData(addIdCar)
   }, [id_car_business])


   const handleChange = (event) => {
      const { name, value } = event.target;

      // Menggunakan spread operator untuk mempertahankan nilai sebelumnya dari formData
      setFormData((prevFormData) => ({
         ...prevFormData,
         [name]: value,
      }));
   };


   const onSubmit = async (e) => {
      e.preventDefault();


      // Validation form submit
      let errorMessage = {
         full_type: '',
         car_brand: '',
         model: '',
         edition: '',
         transmission: '',
         aircon: '',
         quantity: '',
         total_car: ""
      }

      if (!formData.fuel_type) {
         errorMessage.full_type = 'Fuel type cannot be empty'
      }
      if (!formData.car_brand) {
         errorMessage.car_brand = 'Car brand cannot be empty'
      }
      if (!formData.model) {
         errorMessage.model = 'Model cannot be empty'
      }
      if (!formData.edition) {
         errorMessage.edition = 'Edition cannot be empty'
      }
      if (!formData.transmission) {
         errorMessage.transmission = 'Transmission cannot be empty'
      }
      if (!formData.aircon) {
         errorMessage.aircon = 'Aircon cannot be empty'
      }
      if (!formData.quantity) {
         errorMessage.quantity = 'Quantity cannot be empty'
      }
      if (formData.quantity <= 0) {
         errorMessage.quantity = 'Quantity must be more than 0'
      }
      if (!formData.total_car) {
         errorMessage.total_car = 'Total car cannot be empty'
      }
      if (formData.total_car <= 0) {
         errorMessage.total_car = 'Total car must be more than 0'
      }

      if (errorMessage.full_type || errorMessage.car_brand || errorMessage.model || errorMessage.edition || errorMessage.transmission || errorMessage.aircon || errorMessage.quantity || errorMessage.total_car) {
         setErrors(errorMessage);
         return
      }

      // Reset error
      if (!errorMessage.full_type && !errorMessage.car_brand && !errorMessage.model && !errorMessage.edition && !errorMessage.transmission && !errorMessage.aircon && !errorMessage.quantity && !errorMessage.total_car) {
         setErrors(null);
      }


      // Submit form
      try {
         setLoading(true)

         const { data: carFleetData, error, ok } = await callAPI('/car-business/fleet/store', 'POST', formData, true)
         if (error) {
            console.log(error);
         }
         if (ok) {
            console.log("Car fleet added successfully");
            const idCarBusinessFleet = carFleetData.id_car_business_fleet

            // Upload photos

            const payloadPhoto = {
               id_car_business_fleet: idCarBusinessFleet,
               photos: CarPhotos
            }

            // console.log('payloadPhoto: ', payloadPhoto);

            const { ok, data, error }
               = await callAPI
                  (
                     '/admin-car-business/fleet-photo/store',
                     'POST',
                     payloadPhoto,
                     true
                  )

            if (error) {
               console.log(error);
            }

            if (ok) {
               console.log("Car fleet photos added successfully");

            }
         }
      } catch (error) {
         console.log('Error: ', error);
      } finally {
         setLoading(false)
         router.push('/business/car/my-fleet')
      }

   }

   if (!id_car_business || loading) {
      return <LoadingOverlay />
   }

   return (
      <Layout>
         <Navbar showHelp={true} lightMode={true} showNotification={true} loggedIn={true} />
         <header>
            <div className="car-dashboard__header">
               <Link href={"/business/car/my-fleet"}>
                  <div className="container car-dashboard__content-header">
                     <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
                     <h4 className='car-dashboard__content-title-heading'>Add car</h4>
                  </div>
               </Link>
            </div>
         </header>
         <form onSubmit={onSubmit}>
            <div className="add-fleet">
               <div className="container py-5">

                  <div className="row">
                     <div className="add-location__content-form col-xl-12 col-lg-12 col-md-12 col-sm-12">
                        <p className="add-location__content-title">Add car</p>
                        <div className='goform-group row'>
                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="fuel_type" className="form-label goform-label">Fuel type : </label>
                              <select
                                 id="fuel_type"
                                 name="fuel_type"
                                 onChange={handleChange}
                                 value={formData.fuel_type}
                                 className="form-select goform-select-white goform-select"
                                 aria-label="star rating select"
                              >
                                 <option value="" >-- Select Fuel Type --</option>
                                 <option value='Hydrogen'>Hydrogen</option>
                                 <option value='Diesel'>Diesel</option>
                              </select>
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.full_type}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="car_brand" className="form-label goform-label">Car Brand</label>
                              <select
                                 id="car_brand"
                                 name="car_brand"
                                 onChange={handleChange}
                                 value={formData.car_brand}
                                 className="form-select goform-select goform-select-white" aria-label="star rating select"
                              >
                                 <option value="" >-- Select Car Brand --</option>
                                 <option value='BMW'>BMW</option>
                                 <option value='Mercy'>Mercy</option>
                                 <option value='Land Rover'>Land Rover</option>
                                 <option value='Porsche'>Porsche</option>
                                 <option value='Rolls Royce'>Rolls Royce</option>
                              </select>
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.car_brand}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="model" className="form-label goform-label">Model </label>
                              <select
                                 id="model"
                                 name="model"
                                 onChange={handleChange}
                                 value={formData.model}
                                 className="form-select goform-select goform-select-white" aria-label="star rating select"
                              >
                                 <option value="" >-- Select Model --</option>
                                 <option value='1 Series'>1 Series</option>
                                 <option value='2 Series'>2 Series</option>
                              </select>
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.model}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="edition" className="form-label goform-label">Edition</label>
                              <select
                                 id="edition"
                                 name="edition"
                                 onChange={handleChange}
                                 value={formData.edition}
                                 className="form-select goform-select goform-select-white" aria-label="star rating select"
                              >
                                 <option value="" >-- Select Edition --</option>
                                 <option value='1 1 6i 5dr'>1 1 6i 5dr</option>
                                 <option value='1 1 5i 5dr'>1 1 5i 5dr</option>
                              </select>
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.edition}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="transmission" className="form-label goform-label">Transmission</label>
                              <select
                                 id="transmission"
                                 name="transmission"
                                 onChange={handleChange}
                                 value={formData.transmission}
                                 className="form-select goform-select goform-select-white" aria-label="star rating select"
                              >
                                 <option value="" >-- Select Transmission --</option>
                                 <option value='Automatic'>Automatic</option>
                                 <option value='Manual'>Manual</option>
                              </select>
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.transmission}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="aircon" className="form-label goform-label">Aircon :</label>
                              <select
                                 id="aircon"
                                 name="aircon"
                                 onChange={handleChange}
                                 value={formData.aircon}
                                 className="form-select goform-select goform-select-white" aria-label="star rating select"
                              >
                                 <option value="" >-- Select Aircon --</option>
                                 <option value={0}>Yes</option>
                                 <option value={1}>No</option>
                              </select>
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.aircon}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="quantity" className="form-label goform-label">Quantit (seat)</label>
                              <input type="number"
                                 id="quantity"
                                 name="quantity"
                                 onChange={handleChange}
                                 value={formData.quantity}
                                 placeholder='Enter your Quantity'
                                 className="form-control goform-input goform-input--active"
                                 aria-describedby="QuantityHelp"
                              />
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.quantity}</p>
                              </div>
                           </div>

                           <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                              <label htmlFor="total_car" className="form-label goform-label">Total Car</label>
                              <input type="number"
                                 id="total_car"
                                 name="total_car"
                                 onChange={handleChange}
                                 value={formData.total_car}
                                 placeholder='Enter your total car'
                                 className="form-control goform-input goform-input--active"
                                 aria-describedby="totalCarHelp"
                              />
                              <div className="form-control-message form-control-message--error">
                                 <p>{errors?.total_car}</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/** Add photo field */}

                  <div className="add-location__content-form col-xl-12 col-lg-12 col-md-12 col-sm-12">
                     <p className="add-location__content-title">Add car photo</p>
                     <div className="admin-partner__photos">
                        <div>
                           <div className="admin-partner__photos-header">
                              <div className="admin-partner__photos-header-title"></div>
                              <div className="admin-partner__photos-header-buttons">
                                 <button
                                    type="button"
                                    className="btn btn-outline-success"
                                    onClick={handleAddPhotosClick}
                                 >
                                    Add Photos
                                 </button>
                              </div>
                           </div>

                           <div className="admin-partner__photos-list ">
                              {CarPhotos.map((photo, index) => (
                                 <div
                                    key={index}
                                    className="admin-partner__photos-list position-relative"
                                 >
                                    <img
                                       src={photo}
                                       alt={`Preview ${index}`}
                                       className="admin-partner__detail-hotel__image-src"
                                       width={123}
                                       height={123}
                                    />
                                    <button
                                       type="button"
                                       className="admin-partner__detail-hotel__image-button show position-absolute"
                                       onClick={() => handleDeletePhoto(index)}
                                    >
                                       <SVGIcon src={Icons.Cancel} height={24} width={24} />
                                    </button>
                                 </div>
                              ))}
                              {CarPhotos.length === 0 && (
                                 <div>
                                    <div className="position-relative">
                                       <BlurPlaceholderImage
                                          src={placeholder}
                                          className="admin-partner__detail-hotel__image-src"
                                          alt=""
                                          width={123}
                                          height={123}
                                       />
                                    </div>
                                 </div>
                              )}
                              <div className="d-none">
                                 <input
                                    type="file"
                                    className="form-control"
                                    id={`photos`}
                                    multiple
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                    ref={inputFileRef}
                                 />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="admin-blog__modal-footer">
                     <Link href={'/business/car/my-fleet'} type="button" className="btn btn-lg btn-outline-success">Cancel</Link>
                     <button type="button" className="btn btn-lg btn-success" data-bs-toggle="modal" data-bs-target="#postModal">Save</button>
                  </div>

               </div>
            </div>

            <div className="modal fade" id="postModal" tabIndex={-1} aria-labelledby="postLabel" aria-hidden="true">
               <div className="modal-dialog admin-blog__modal">
                  <div className="modal-content admin-blog__modal-body">
                     <div className="admin-blog__modal-content">
                        <div className="admin-blog__modal-image">
                           <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
                        </div>
                        <div className="admin-blog__modal-text">
                           <h3 className="company-detail_content-title-heading company-detail_content-title-heading--popup">Add this car to your fleet?</h3>
                           <p className="company-detail__content-caption--popup">Once marked as complete, the car will be added to your fleet.</p>
                        </div>
                     </div>
                     <div className="admin-blog__modal-footer">
                        <button type="button" className="btn btn-outline-secondary admin-blog__modal-button" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" className="btn btn-success admin-blog__modal-button" data-bs-dismiss="modal">Yes, Add this car</button>
                     </div>
                  </div>
               </div>
            </div>

         </form>
      </Layout>
   );
}

export default AddFleet;