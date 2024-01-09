import React, { useEffect, useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelBookingSummary from '@/components/pages/booking/hotels/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import TourBookingSummary from '../summary'
import { useRouter } from 'next/router'
import { callAPI } from '@/lib/axiosHelper'
import { useSession } from 'next-auth/react'


interface IProps {
  handleNextStep: () => void
  data: any
}

const BookingPayment = (props: IProps) => {
  const { data } = props

  const [dataPaymentUser, setDataPaymentUser] = useState(null)

  const { data: session, status: sessionStatus } = useSession()
  console.log(sessionStatus);
  console.log(session);

  const id_customer = (sessionStatus === 'authenticated' ? session.user.id : null)

  useEffect(() => {
    // get data payment user
    const getDataPayment = async () => {
      try {
        const { data, error, ok } = await callAPI('/customer/payment/show', 'POST', { id_customer: id_customer }, true)
        if (error) {
          console.log('Error fetching: ', error);
        }
        if (ok && data) {
          setDataPaymentUser(data)
        }
      } catch (error) {
        console.log(error);

      }
    }

    if (id_customer && !dataPaymentUser) {
      getDataPayment()
    }

  }, [dataPaymentUser, id_customer])

  return (
    <>

      <TimerSection />
      <div className="container">
        <div className="booking-tour__wrapper">
          <form action="#" className="booking-tour__inner">
            <BannerSection />
            <PaymentSection dataPaymentUser={dataPaymentUser} setDataPaymentUser={setDataPaymentUser} />
            <FooterSection {...props} />
          </form>
          <TourBookingSummary data={data} />
        </div>
      </div>
    </>
  )
}

const TimerSection = () => {
  return (
    <div className="booking-tour__timer">
      <div className="container">
        <div className="booking-tour__timer-wrapper">
          <p>Complete our payment in</p>
          <div className="booking-tour__timer-countdown">
            <div className="booking-tour__timer-number">00</div>
            <p>:</p>
            <div className="booking-tour__timer-number">30</div>
            <p>:</p>
            <div className="booking-tour__timer-number">59</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const BannerSection = () => {
  const bannerInfo =
  {
    title: '',
    description: 'In response to Coronavirus (COVID-19), additional safety and sanitation measures are in effect at this property.',
    icon: Icons.FaceMask,
    linkText: 'Learn More',
    linkURL: '#'
  }

  return (
    <div className="">
      <BannerInfo {...bannerInfo} />
    </div>
  )
}


const PaymentSection = ({ dataPaymentUser, setDataPaymentUser }) => {

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Update state with the new value based on input name
    setDataPaymentUser(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="booking-tour__card">
      <div className="booking-tour__card-row">
        <p className="booking-tour__card-title">Payment Details</p>
        <div className="booking-tour__card-icon">
          <SVGIcon src={Icons.PaymentMastercard} width={32} height={24} />
          <SVGIcon src={Icons.PaymentVisa} width={32} height={24} />
          <SVGIcon src={Icons.PaymentAmex} width={32} height={24} />
          <SVGIcon src={Icons.PaymentDci} width={32} height={24} />
          <SVGIcon src={Icons.PaymentJcb} width={32} height={24} />
          <SVGIcon src={Icons.PaymentDiscover} width={32} height={24} />
        </div>
      </div>
      <div className="booking-tour__payment">
        <div className="booking-tour__payment-block w-100">
          <label htmlFor="card_name">Cardholder's Name</label>
          <input value={dataPaymentUser?.card_name} onChange={handleInputChange} type="text" name="card_name" id="card_name" placeholder="Enter Cardholder name" />
        </div>
        <div className="booking-tour__payment-block w-100">
          <label htmlFor="card_number">Card number</label>
          <input value={dataPaymentUser?.card_number} onChange={handleInputChange} type="text" name="card_number" id="card_number" placeholder="0000 0000 0000 0000" />
        </div>
        <div className="booking-tour__payment-block w-100">
          <label htmlFor="card_type">Card Type</label>
          <select value={dataPaymentUser?.card_type} onChange={handleInputChange} name="card_type" id="card_type" placeholder="Select your card type">
            <option value="asia">Credit Card</option>
            <option value="europe">Debit Card</option>
            <option value="rusia">Regular Bank</option>
          </select>
        </div>
        <div className="booking-tour__payment-row w-100">
          <div className="booking-tour__payment-block w-100">
            <label htmlFor="expired_date">Expiry Date</label>
            <div className="booking-tour__payment-input">
              <input value={dataPaymentUser?.expired_date} onChange={handleInputChange} type="text" name="expired_date" id="expired_date" placeholder="MM / YY" />
              <SVGIcon className="booking-tour__payment-input--icon" src={Icons.Calendar} width={20} height={20} />
            </div>
          </div>
          <div className="booking-tour__payment-block w-100">
            <label htmlFor="cvv">CVV/CVC</label>
            <input value={dataPaymentUser?.cvv} type="number" name="cvv" id="cvv" placeholder="000" />
          </div>
        </div>

      </div>
    </div>
  )
}

const FooterSection = (props: IProps) => {
  const router = useRouter()
  const { id_plan, tickets } = router.query

  const foundPlan = props.data?.tour_plans?.find(plan => plan.id_tour_plan === Number(id_plan));
  const totalPrice = parseFloat(foundPlan?.price) * Number(tickets);

  return (
    <div className="booking-tour__card">
      <div className="booking-tour__footer">
        <div className="booking-tour__footer-total">
          <p>Total :</p>
          <div className="booking-tour__footer-price">
            <h5>$ {totalPrice}</h5>
            <a href="#" className="booking-tour__footer-details">See pricing details</a>
          </div>
        </div>
        <button onClick={props.handleNextStep} type="button" className="btn btn-lg btn-success">Complete Booking</button>
      </div>
    </div>
  )
}


export default BookingPayment