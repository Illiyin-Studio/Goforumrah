import Layout from '@/components/layout'
import React, { useEffect, useState } from 'react'
import Navbar from '@/components/layout/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import Link from 'next/link';
import arrowLeft from 'assets/images/arrow_left_green.svg'
import iconInfo from 'assets/images/alert_info.svg'
import iconPlus from 'assets/images/icon_plus_soft.svg'
import iconCheck from 'assets/images/icon_check_soft.svg'
import { callAPI } from '@/lib/axiosHelper';
import { useSession } from "next-auth/react"
import { useRouter } from 'next/router'

const addFleet = () => {

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const router = useRouter()

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { data: session, status } = useSession();
  const id_car_business = (status === 'authenticated' || session) ? Number(session.user.id) : null

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [formData, setFormData] = useState({
    id_car_business: id_car_business,
    fuel_type: "",
    car_brand: "",
    model: "",
    edition: "",
    transmission: "",
    aircon: "",
    quantity: ""
  })

  const onMutate = (e) => {
    let boolean = null

    if (e.target.value === 'true') {
      boolean = true
    }
    if (e.target.value === 'false') {
      boolean = false
    }

    setFormData((prevState) => ({
      ...prevState,
      [e.target.id]: boolean ?? e.target.value,
    }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    console.log('Form Data : ', formData);

    const { ok, error } = await callAPI('/car-business/fleet/store', 'POST', formData, true)

    if (ok) {
      console.log('Success');
      router.push(`/business/car/registration`)
    } else {
      console.log(error);

    }
  }

  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <header>
        <div className="car-dashboard__header">
          <Link href={"./"}>
            <div className="container car-dashboard__content-header">
              <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
              <h4 className='car-dashboard__content-title-heading'>Add your car</h4>
            </div>
          </Link>
        </div>
      </header>
      <form onSubmit={onSubmit}>
        <div className="add-fleet">
          <div className="container">
            <div className="row">
              <div className="col">
                <div className='add-fleet__content-container'>
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                      <div className="goform-alert__box">
                        <BlurPlaceholderImage className='' alt='image' src={iconInfo} width={28} height={28} />
                        <div className="add-location__content-flag-form">
                          <p className="add-location__content-title add-location__content-title--alert-info">This is important</p>
                          <div className="add-location__content-flag-desc">
                            <p className='add-location__content-caption'>
                              This is where you can list the cars you’d like to make available on Marketplace.
                            </p>
                            <p className='add-location__content-caption'>
                              We use industry standard ACRISS codes to classify cars. The four letters reflect the size and features of each car group. You can find out more about what each code means at the <a href="#">ACRISS</a> website
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="add-location__content-form col-xl-8 col-lg-8 col-md-12 col-sm-12">
                      <p className="add-location__content-title">Add car</p>
                      <div className='goform-group row'>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="fuel_type" className="form-label goform-label">Fuel type : </label>
                          <select onChange={onMutate} id="fuel_type" className="form-select goform-select-white goform-select" aria-label="star rating select">
                            <option selected disabled>-- Select Fuel Type --</option>
                            <option value='Hydrogen'>Hydrogen</option>
                            <option value='Diesel'>Diesel</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="car_brand" className="form-label goform-label">Car Brand</label>
                          <select onChange={onMutate} id="car_brand" className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option selected disabled>-- Select Car Brand --</option>
                            <option value='BMW'>BMW</option>
                            <option value='Mercy'>Mercy</option>
                            <option value='Land Rover'>Land Rover</option>
                            <option value='Porsche'>Porsche</option>
                            <option value='Rolls Royce'>Rolls Royce</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="model" className="form-label goform-label">Model </label>
                          <select onChange={onMutate} id="model" className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option selected disabled>-- Select Model --</option>
                            <option value='1 Series'>1 Series</option>
                            <option value='2 Series'>2 Series</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="edition" className="form-label goform-label">Edition</label>
                          <select onChange={onMutate} id="edition" className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option selected disabled>-- Select Edition --</option>
                            <option value='1 1 6i 5dr'>1 1 6i 5dr</option>
                            <option value='1 1 5i 5dr'>1 1 5i 5dr</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="transmission" className="form-label goform-label">Transmission</label>
                          <select onChange={onMutate} id="transmission" className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option selected disabled>-- Select Transmission --</option>
                            <option value='Automatic'>Automatic</option>
                            <option value='Manual'>Manual</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="aircon" className="form-label goform-label">Aircon :</label>
                          <select onChange={onMutate} id="aircon" className="form-select goform-select goform-select-white" aria-label="star rating select">
                            <option selected disabled>-- Select Aircon --</option>
                            <option value={0}>Yes</option>
                            <option value={1}>No</option>
                          </select>
                        </div>
                        <div className='col-xl-4 col-lg-4 col-md-6 col-sm-12 company-detail__content-label'>
                          <label htmlFor="quantity" className="form-label goform-label">Quantity</label>
                          <input onChange={onMutate} type="number" placeholder='Enter your Quantity' className="form-control goform-input goform-input--active" id="quantity" aria-describedby="QuantityHelp" />
                        </div>
                      </div>
                      <button className='add-fleet__button-car'>
                        <BlurPlaceholderImage className='' alt='image' src={iconPlus} width={24} height={24} />
                        <p className="add-fleet__button-caption">Add another car</p>
                      </button>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12"></div>
                    <div className='add-location__button-list add-location__button-list--payment col-xl-8 col-lg-8 col-md-12 col-sm-12'>
                      <div className='add-location__button-list-group'>
                        <a href="#popup">
                          <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text'>Complete registration</button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="company-detail__popup" id='popup'>
            <div className="company-detail__popup-form">
              <div className="company-detail__popup-form-content">
                <BlurPlaceholderImage className='' alt='image' src={iconCheck} width={72} height={72} />
                <div className="company-detail__popup-content">
                  <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Mark this step as complete?</h3>
                  <p className="company-detail__content-caption--popup">Once marked as complete you will not be able to update the information until your registration is complete and your account is live.</p>
                </div>
              </div>
              <div className='company-detail__button-list-group row'>
                <a href={"#"} className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                  <button type='button' className='button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item'>Save & Close</button>
                </a>
                <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6'>
                  <button type='submit' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item '>Yes, Complete step</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </form>
    </Layout >
  )
}

export default addFleet