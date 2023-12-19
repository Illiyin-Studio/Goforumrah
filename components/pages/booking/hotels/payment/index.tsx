import React, { useState, useEffect } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import HotelBookingSummary from '@/components/pages/booking/hotels/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import { callAPI } from '@/lib/axiosHelper'
import { useSession } from 'next-auth/react'
import LoadingOverlay from '@/components/loadingOverlay/index'
import StripePaymentElements from './stripe'
import { Stripe, loadStripe } from '@stripe/stripe-js'
import { GetServerSideProps } from 'next'

interface IProps {
  handleNextStep?: () => void
  data: any;
  bookingDetailData?: any;
  onDataPaymentSubmit?: (formData: any) => void; // Add this prop for the callback function
}
interface formProps {
  formData: {
    id_hotel_booking: number,
    card_name: string,
    card_number: string,
    card_type: string,
    expired_date: string,
    cvv: number,
  };
}
interface handleInputChangeProps {
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
interface handleSelectChangeProps {
  handleSelectChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}
interface handleSubmitProps {
  handleSubmit: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const BookingPayment = (props: IProps) => {
  const data = props;
  console.log("data BookingPayment index : ", data)
  //! I don't know with this price, get it from FooterSection. The hotel layout is wrong, need to update the flow
  const price = data?.data?.hotel_layout?.price;

  const { data: session, status } = useSession();
  const [dataPaymentUser, setDataPaymentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(!price ? 'Unknown price' : null);

  // console.log('Booking Payment ', props.bookingDetailData);
  const idHotelBooking = props?.bookingDetailData?.id_hotel_booking ? props.bookingDetailData.id_hotel_booking : 1;

  //Forms
  const [formData, setFormData] = useState({
    id_hotel_booking: Number(idHotelBooking),
    card_name: "",
    card_number: "",
    card_type: "",
    expired_date: "",
    cvv: null,
  });

  const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.preventDefault();

    const { status, data, ok, error } = await callAPI('/hotel-booking/payment', 'POST', formData, true)
    console.log(status, data, ok, error);
    if (ok) {
      console.log("success api handle submit BOOKING PAYMENT store   ", status, data, ok, error);
      // Call the callback function with the formData when the API call is successful
      props.onDataPaymentSubmit(data);
    } else {
      console.log("fail to handle submit post api BOOKING PAYMENT store   ", status, data, ok, error);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

    console.log('Booking Payment Form Data Update : ', formData);
  };

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

    console.log('Booking Payment Form Data Update : ', formData);
  };


  // Start::Stripe logic

  const [stripePromise, setStripePromise] = useState<Stripe | null>(null);
  const [stripeClientSecret, setStripeClientSecret] = useState<string | null>(null);

  const initializeStripe = async () => {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) return;

    const [stripePromise, stripeClientSecret] = await Promise.all([
      loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
      new Promise(async (resolve, reject) => {
        try {
          const response = await fetch('/api/create-payment-intent', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ amount: Math.round(price * 100), currency: 'usd', }), // Adjust amount and currency as needed
          });

          const data = await response.json();
          if (data.clientSecret) {
            resolve(data.clientSecret);
          } else {
            resolve(null)
            // Handle error scenario where client secret is not retrieved
          }
        } catch (error) {
          // Handle fetch error
          resolve(null)
          console.error(error);
        }
      })
    ]);

    if (!stripePromise || !stripeClientSecret) return setError('Failed to initialize stripe.')

    setStripePromise(stripePromise)
    setStripeClientSecret(stripeClientSecret as string)
  }

  // End::Stripe logic


  const fetchData = async () => {
    if (status !== 'authenticated') return
    try {
      const { status, data, ok, error } = await callAPI('/customer/payment/show', 'POST', { id_customer: session.user.id }, true);
      setDataPaymentUser(data)
      setFormData((prevFormData) => ({
        ...prevFormData,
        card_name: data.card_name,
        card_number: data.card_number,
        card_type: data.card_type,
        expired_date: data.expired_date,
        cvv: data.cvv,
      }));
      await initializeStripe()
      setLoading(false)
    } catch (error) {
      return {
        notFound: true,
      };
    }
  }

  useEffect(() => {
    if (dataPaymentUser) return
    fetchData();
  }, []); // Trigger the fetch when the currentPage changes

  return (
    <>
      {loading && <LoadingOverlay />}
      {error && <LoadingOverlay title='An Error Occured' subtitle={error || 'Unknown error'} />}
      <Countdown data={data.data}/>
      <div className="container">
        <div className="booking-hotel__wrapper">
          <div className="booking-hotel__inner">
            <BannerSection />
            {/* <PaymentSection handleInputChange={handleInputChange} handleSelectChange={handleSelectChange} formData={formData} /> */}
            {!!(stripePromise && stripeClientSecret) && (
              <StripePaymentElements
                hotelBookingID={idHotelBooking}
                stripe={stripePromise}
                clientSecret={stripeClientSecret}
                price={price}
                onError={(error) => setError(error)}
                onSuccess={() => props.handleNextStep()}
              />
            )}
          </div>
          <HotelBookingSummary data={data.data} />
        </div>
      </div>
    </>
  )
}

const Countdown = (props) => {
  // console.log('Countdown : ', props.data);

  const calculateRemainingTime = () => {
    const createdAtTimestamp = new Date(props.data.created_at).getTime();
    const currentTime = new Date().getTime();
    const timeDifferenceInSeconds = Math.floor((currentTime - createdAtTimestamp) / 1000);

    // Set a limit for the countdown (e.g., 24 hours)
    const maxCountdown = 24 * 60 * 60;

    return Math.max(maxCountdown - timeDifferenceInSeconds, 0);
  };

  // Create a state variable for the remaining time (in seconds)
  const [remainingTime, setRemainingTime] = useState(calculateRemainingTime);

  // Update the countdown every second
  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prevTime) => Math.max(prevTime - 1, 0));
    }, 1000);

    // Clear the interval when the component unmounts
    return () => {
      clearInterval(timer);
    };
  }, []);
  return (
    <div className="booking-hotel__timer">
      <div className="container">
        <div className="booking-hotel__timer-wrapper">
          <p>Complete our payment in</p>
          <div className="booking-hotel__timer-countdown">
            <div className="booking-hotel__timer-number">{Math.floor(remainingTime / 3600).toString().padStart(2, '0')}</div>
            <p>:</p>
            <div className="booking-hotel__timer-number">{Math.floor((remainingTime % 3600) / 60).toString().padStart(2, '0')}</div>
            <p>:</p>
            <div className="booking-hotel__timer-number">{(remainingTime % 60).toString().padStart(2, '0')}</div>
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

const PaymentSection = (props: formProps & handleInputChangeProps & handleSelectChangeProps) => {
  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__card-row">
        <p className="booking-hotel__card-title">Payment Details</p>
        <div className="booking-hotel__card-icon">
          <SVGIcon src={Icons.PaymentMastercard} width={32} height={24} />
          <SVGIcon src={Icons.PaymentVisa} width={32} height={24} />
          <SVGIcon src={Icons.PaymentAmex} width={32} height={24} />
          <SVGIcon src={Icons.PaymentDci} width={32} height={24} />
          <SVGIcon src={Icons.PaymentJcb} width={32} height={24} />
          <SVGIcon src={Icons.PaymentDiscover} width={32} height={24} />
        </div>
      </div>
      <div className="booking-hotel__payment">
        {/* <StripePaymentElements /> */}
        <div className="booking-hotel__payment-block w-100">
          <label htmlFor="card_name_Payment">Cardholder's Name</label>
          <input type="text" name="card_name" id="card_name_Payment" placeholder="Enter Cardholder name" onChange={props.handleInputChange} value={props?.formData?.card_name} />
        </div>
        <div className="booking-hotel__payment-block w-100">
          <label htmlFor="card_number_Payment">Card number</label>
          <input type="text" name="card_number" id="card_number_Payment" placeholder="0000 0000 0000 0000" onChange={props.handleInputChange} value={props?.formData?.card_number} />
        </div>
        <div className="booking-hotel__payment-block w-100">
          <label htmlFor="card_type_Payment">Card Type</label>
          <select name="card_type" id="card_type_Payment" placeholder="Select your card type" onChange={props.handleSelectChange} value={props?.formData?.card_type}>
            <option value="" disabled selected>Select your card type</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="Regular Bank">Regular Bank</option>
            <option value="Visa">Visa</option>
            <option value="Master Card">Master Card</option>
          </select>
        </div>
        <div className="booking-hotel__payment-row w-100">
          <div className="booking-hotel__payment-block w-100">
            <label htmlFor="expired_date_Payment">Expiry Date</label>
            <div className="booking-hotel__payment-input">
              <input type="text" name="expired_date" id="expired_date_Payment" placeholder="MM / YY" onChange={props.handleInputChange} value={props?.formData?.expired_date} />
              <SVGIcon className="booking-hotel__payment-input--icon" src={Icons.Calendar} width={20} height={20} />
            </div>
          </div>
          <div className="booking-hotel__payment-block w-100">
            <label htmlFor="cvv_Payment">CVV/CVC</label>
            <input type="number" name="cvv" id="cvv_Payment" min={0} placeholder="000" onChange={props.handleInputChange} value={props?.formData?.cvv} />
          </div>
        </div>

      </div>
    </div>
  )
}

const FooterSection = (props: IProps & handleSubmitProps) => {
  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__footer">
        <div className="booking-hotel__footer-total">
          <p>Total :</p>
          <div className="booking-hotel__footer-price">
            <h5>$
              {props.data.hotel_layout[0].price}</h5>
            <a href="#" className="booking-hotel__footer-details">See pricing details</a>
          </div>
        </div>
        <button
          onClick={(event) => {
            // Call the handleSubmit function from props
            props.handleSubmit(event);

            // Check if the agreement checkbox is checked before proceeding to the next step
            // if (props.agreementChecked) {
            //   // Call the handleNextStep function to proceed to the next step
            //   props.handleNextStep();
            // }
          }} type="button" className="btn btn-lg btn-success">Complete Booking</button>
      </div>
    </div>
  )
}


export default BookingPayment