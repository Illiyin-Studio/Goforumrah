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
import { useRouter } from 'next/router'

interface IProps {
  data: any
  resolvedUrl: string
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

const BookingPayment = ({ data, resolvedUrl }: IProps) => {
  const price = data?.hotel_layout?.price;
  const idHotelBooking = data?.id_hotel_booking;

  const router = useRouter()

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(!price ? 'Unknown price' : null);
  // setError("Unknown Error")

  // Start::Stripe logic
  const [stripePromise, setStripePromise] = useState<Stripe | null>(null);
  const [stripeClientSecret, setStripeClientSecret] = useState<string | null>(null);
  const [priceCalculation, setPriceCalculation] = useState(null)

  const fetchMarkupPrice = async () => {
    try {
      const { data: priceData, ok } = await callAPI(
        '/hotel-price-calculation/show',
        'POST',
        { id_price_calculation: 1 },
        true
      )

      if (ok && priceData) {
        setPriceCalculation(priceData)
      }
    } catch (error) {
      console.log('Error fetching price details:', error)
    }
  }

  useEffect(() => {
    fetchMarkupPrice()
  }, [])

  // Calculate number of nights
  const getNumberOfNights = (checkin, checkout) => {
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);

    checkinDate.setHours(0, 0, 0, 0);
    checkoutDate.setHours(0, 0, 0, 0);

    // Calculate days difference
    const timeDiff = checkoutDate.getTime() - checkinDate.getTime();
    const nightCount = Math.round(timeDiff / (1000 * 60 * 60 * 24));

    return Math.max(1, nightCount);
  }

  // Calculate the final price with markup
  const calculateMarkupPrice = () => {
    if (!priceCalculation) return 0;

    // Calculate number of nights
    const numberOfNights = getNumberOfNights(data?.check_in || data?.checkin, data?.check_out || data?.checkout);

    // Use the wholesale cost (price) as base price
    const wholesaleCost = price || 0;
    const bookingComPrice = data?.bookingdotcom_price || 0;

    // Get rates from price calculation
    const commissionRate = priceCalculation?.commission_rate || 0;
    const processingFeeRate = priceCalculation?.processing_fee_rate || 0;
    const salesMarketingRate = priceCalculation?.sales_marketing_cost_rate || 0;
    const profitMarginRate = priceCalculation?.profit_margin_rate || 0;
    const sellingRateDiscount = priceCalculation?.selling_rate_discount || 0;

    // Calculate price components
    const commission = wholesaleCost * (commissionRate / 100);
    const processingFees = wholesaleCost * (processingFeeRate / 100);
    const salesMarketingCost = wholesaleCost * (salesMarketingRate / 100);
    const profitMargin = wholesaleCost * (profitMarginRate / 100);

    // Calculate final prices
    const totalPrice = wholesaleCost + commission + processingFees + salesMarketingCost + profitMargin;
    const otaSellingPrice = bookingComPrice > 0 ?
      bookingComPrice - (sellingRateDiscount / 100 * bookingComPrice) : 0;

    // Determine final price per night based on backend logic
    let finalPricePerNight;
    if (bookingComPrice === 0 || bookingComPrice === null) {
      finalPricePerNight = totalPrice;
    } else {
      finalPricePerNight = otaSellingPrice;
    }

    // Multiply by number of nights for final total price
    const finalPrice = finalPricePerNight * numberOfNights;
    return finalPrice;
  };

  const markupPrice = calculateMarkupPrice();

  console.log('Total markup price (including nights):', markupPrice)

  const initializeStripe = async () => {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) return;

    // Calculate the markup price

    const [stripePromise, stripeClientSecret] = await Promise.all([
      loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
      new Promise(async (resolve, reject) => {
        try {
          const response = await fetch('/api/create-payment-intent', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ amount: Math.round(markupPrice * 100), currency: 'usd', }), // Using markup price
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

  useEffect(() => {
    (async () => {
      // Only initialize Stripe when we have price calculation data and a valid markup price
      if (!priceCalculation || markupPrice <= 0) return;

      setLoading(true)

      await initializeStripe()

      setLoading(false)
    })()
  }, [markupPrice, priceCalculation]); // Trigger when markup price or price calculation changes

  const onCloseErrorOverlay = () => {
    setError(null)
  }

  return (
    <>
      {loading && <LoadingOverlay />}
      {error && <LoadingOverlay title='An Error Occured' subtitle={error || 'Unknown error'} onClick={onCloseErrorOverlay} />}

      <Countdown data={data} />

      <div className="container">
        <div className="booking-hotel__wrapper">
          <div className="booking-hotel__inner">
            <BannerSection />

            {!!(stripePromise && stripeClientSecret) && (
              <StripePaymentElements
                hotelBookingID={idHotelBooking}
                stripe={stripePromise}
                clientSecret={stripeClientSecret}
                price={markupPrice}
                currentURL={resolvedUrl}
                onError={(error) => setError(error)}
                onSuccess={() => router.replace(resolvedUrl + '/complete')}
                hotelData={data}
              />
            )}
          </div>
          <HotelBookingSummary data={data} />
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
    const timeDifferenceInSeconds = Math.floor(
      (currentTime - createdAtTimestamp) / 1000
    );

    const maxCountdown = 24 * 60 * 60;

    return Math.max(maxCountdown - timeDifferenceInSeconds, 0);
  };
  const [remainingTime, setRemainingTime] = useState(null);

  // Initialize the remaining time on the client side
  useEffect(() => {
    setRemainingTime(calculateRemainingTime());

    const timer = setInterval(() => {
      setRemainingTime((prevTime) => Math.max(prevTime - 1, 0));
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [props.data.created_at]);

  // If remainingTime is null, don't render the countdown
  if (remainingTime === null) {
    return null;
  }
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


export default BookingPayment
