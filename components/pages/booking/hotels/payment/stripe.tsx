import React, { useEffect, useState } from 'react';
import { Elements, PaymentElement, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Stripe, StripeElementsOptions, StripePaymentElementOptions, loadStripe } from '@stripe/stripe-js';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images } from '@/types/enums'
import { useSession } from 'next-auth/react';
import { callAPI } from '@/lib/axiosHelper';
import { UseCurrencyConverter } from '@/components/convertCurrency';

interface Props {
  hotelBookingID: string | number
  stripe: Stripe
  clientSecret: string
  price: number
  currentURL: string
  onError: (error: string) => void
  onSuccess: () => void
  hotelData?: any
}

export default function StripePaymentElements(props: Props) {
  const { stripe, clientSecret } = props

  const options: StripeElementsOptions = {
    // passing the client secret obtained from the server
    clientSecret,
  };

  return (
    <>
      <Elements
        stripe={stripe}
        options={options}
      >
        <CheckoutForm {...props} />
      </Elements>
    </>
  )
};

const CheckoutForm = ({ hotelBookingID, price, currentURL, onError, onSuccess, hotelData }: Props) => {
  const options: StripePaymentElementOptions = {
    fields: {
      billingDetails: {
        name: 'auto'
      }
    },
  }

  const { data: session } = useSession()
  const stripe = useStripe();
  const elements = useElements();
  const [origin, setOrigin] = useState('');
  const [loading, setLoading] = useState(false);
  const [priceCalculation, setPriceCalculation] = useState(null);

  useEffect(() => {
    setOrigin(window.location.origin || '')
  }, [])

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

  const handlePriceDetailsClick = async (e) => {
    e.preventDefault()

    if (!priceCalculation) {
      fetchMarkupPrice()
    }
  }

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

  const calculatePrice = () => {
    if (!priceCalculation || !hotelData) return {
      components: {},
      finalPrice: price || 0
    }

    // Calculate number of nights
    const numberOfNights = getNumberOfNights(hotelData?.check_in || hotelData?.checkin, hotelData?.check_out || hotelData?.checkout);

    // Use the wholesale cost (hotel_layout.price) as base price
    const wholesaleCost = hotelData?.hotel_layout?.price || 0;
    const bookingComPrice = hotelData?.bookingdotcom_price || 0;

    // Get rates from price calculation
    const commissionRate = priceCalculation.commission_rate || 0;
    const processingFeeRate = priceCalculation.processing_fee_rate || 0;
    const salesMarketingRate = priceCalculation.sales_marketing_cost_rate || 0;
    const profitMarginRate = priceCalculation.profit_margin_rate || 0;
    const sellingRateDiscount = priceCalculation.selling_rate_discount || 0;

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

    return {
      components: {
        wholesaleCost,
        commission,
        processingFees,
        salesMarketingCost,
        profitMargin,
        otaSellingPrice,
        discount: bookingComPrice > 0 ? (sellingRateDiscount / 100 * bookingComPrice) : 0
      },
      totalPrice,
      finalPricePerNight,
      finalPrice,
      numberOfNights
    };
  }

  const priceDetails = priceCalculation ? calculatePrice() : null;

  const handleSubmit = async (event) => {
    // We don't want to let default form submission happen here,
    // which would refresh the page.
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    setLoading(true)

    const result = await stripe.confirmPayment({
      //`Elements` instance that was used to create the Payment Element
      elements,
      confirmParams: {
        return_url: origin + '/bookingAgent/hotel/stripe/callback',
        payment_method_data: {
          billing_details: {
            name: session?.user?.name || '',
          }
        }
      },
      redirect: 'if_required'
    });

    if (result.error) {
      // Show error to your customer (for example, payment details incomplete)
      onError(result.error.message);
    } else {
      // Your customer will be redirected to your `return_url`. For some payment
      // methods like iDEAL, your customer will be redirected to an intermediate
      // site first to authorize the payment, then redirected to the `return_url`.



      const { ok } = await callAPI('/hotel-booking/payment', 'POST', {
        id_hotel_booking: hotelBookingID,
        payment_intent: result.paymentIntent.id,
      }, true)

      if (ok) {
        if (result.paymentIntent.status === 'succeeded') {
          const payload = {
            id_hotel_booking: hotelBookingID
          }

          const { ok } = await callAPI('/hotel-booking/confirm', 'POST', payload, true)

          if (!ok) {
            onError('Stripe succeeded but failed to update booking status on our server');
          }
        } else if (result.paymentIntent.status === 'processing') {
          // Processing the order
        } else {
          const payload = {
            id_hotel_booking: hotelBookingID
          }

          const { ok } = await callAPI('/hotel-booking/cancel', 'POST', payload, true)

          if (!ok) {
            onError('Stripe canceled but failed to update booking status on our server');
          }
        }

        onSuccess()
      } else {
        onError('Failed to update booking status on our server');
      }
    }

    setLoading(false)
  };

  const { changePrice, currencySymbol } = UseCurrencyConverter();

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <div className="booking-hotel__card">
        <div className="booking-hotel__card-row">
          <p className="booking-hotel__card-title">Payment Details</p>
        </div>
        <div className="booking-hotel__payment" style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          <PaymentElement
            options={options}
          />
        </div>
      </div>
      <div className="booking-hotel__card">
        <div className="booking-hotel__footer">
          <div className="booking-hotel__footer-total">
            <p>Total :</p>
            <div className="booking-hotel__footer-price">
              <h5>{priceDetails?.finalPrice ? currencySymbol + " " + changePrice(priceDetails?.finalPrice) : "Calculating..."}</h5>
              <a href="#" className="booking-hotel__footer-details" onClick={handlePriceDetailsClick} data-bs-toggle="modal" data-bs-target="#priceModal">See pricing details</a>
            </div>
          </div>
          <button
            disabled={!stripe || !!loading}
            type="submit"
            className="btn btn-lg btn-success">{loading ? 'Please wait...' : 'Complete Booking'}</button>
        </div>
      </div>

      {/* Price Details Modal */}
      <div className="modal fade" id="priceModal" tabIndex={-1} aria-labelledby="priceModalLabel" aria-hidden="true">
        <div className="modal-dialog admin-blog__modal">
          <div className="modal-content admin-blog__modal-body">
            <div className="admin-blog__modal-content">
              <div className="admin-blog__modal-text">
                <h3>Price Breakdown</h3>
              </div>
              <div className="booking-hotel__summary-price-details">
                <div className="booking-hotel__summary-price-details-item">
                  <span>Base Price (per night)</span>
                  <span>{currencySymbol} {changePrice(String(priceDetails?.components?.wholesaleCost || 0))}</span>
                </div>
                <div className="booking-hotel__summary-price-details-item">
                  <span>Commission ({priceCalculation?.commission_rate}%)</span>
                  <span>{currencySymbol} {changePrice(String(priceDetails?.components?.commission || 0))}</span>
                </div>
                <div className="booking-hotel__summary-price-details-item">
                  <span>Processing Fee ({priceCalculation?.processing_fee_rate}%)</span>
                  <span>{currencySymbol} {changePrice(String(priceDetails?.components?.processingFees || 0))}</span>
                </div>
                <div className="booking-hotel__summary-price-details-item">
                  <span>Marketing Cost ({priceCalculation?.sales_marketing_cost_rate}%)</span>
                  <span>{currencySymbol} {changePrice(String(priceDetails?.components?.salesMarketingCost || 0))}</span>
                </div>
                <div className="booking-hotel__summary-price-details-item">
                  <span>Profit Margin ({priceCalculation?.profit_margin_rate}%)</span>
                  <span>{currencySymbol} {changePrice(String(priceDetails?.components?.profitMargin || 0))}</span>
                </div>
                {hotelData?.bookingdotcom_price > 0 && priceCalculation?.selling_rate_discount > 0 && (
                  <div className="booking-hotel__summary-price-details-item discount">
                    <span>Discount ({priceCalculation?.selling_rate_discount}%)</span>
                    <span>-{currencySymbol} {changePrice(String(priceDetails?.components?.discount || 0))}</span>
                  </div>
                )}
                <div className="booking-hotel__summary-separator"></div>
                <div className="booking-hotel__summary-price-details-item">
                  <span>Price per night</span>
                  <span>{currencySymbol} {changePrice(String(priceDetails?.finalPricePerNight || 0))}</span>
                </div>
                <div className="booking-hotel__summary-price-details-item">
                  <span>Number of nights</span>
                  <span>{priceDetails?.numberOfNights || 1}</span>
                </div>
                <div className="booking-hotel__summary-separator"></div>
                <div className="booking-hotel__summary-price-details-item">
                  <span><strong>Total Price ({priceDetails?.numberOfNights || 1} nights)</strong></span>
                  <span><strong>{currencySymbol} {changePrice(String(priceDetails?.finalPrice || price))}</strong></span>
                </div>
              </div>
            </div>
            <div className="admin-blog__modal-footer">
              <button type="button" className="btn btn-success admin-blog__modal-button" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
};
