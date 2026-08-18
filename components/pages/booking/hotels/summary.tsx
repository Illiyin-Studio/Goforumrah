import React, { useState, useEffect } from 'react'
import { Icons, Images } from '@/types/enums'
import SVGIcon from '@/components/elements/icons'
import { BlurPlaceholderImage } from '@/components/elements/images'
import { HotelPassenger } from '@/types/types';
import { UseCurrencyConverter } from "@/components/convertCurrency"
import { callAPI } from "@/lib/axiosHelper"

interface HotelBookingSummaryProps {
  data: any;
}

const HotelBookingSummary = (props: HotelBookingSummaryProps) => {
  const { data } = props;
  console.log("HotelBookingSummary : ", data);
  const [passenger, setPassenger] = useState(null)
  const [showPriceDetails, setShowPriceDetails] = useState(false)
  const [priceCalculation, setPriceCalculation] = useState(null)

  useEffect(() => {
    if (passenger) return
    // Load saved passenger
    const savedPassenger = localStorage.getItem('search-hotel-passenger')
    let initialPassenger: HotelPassenger = JSON.parse(savedPassenger)
    setPassenger(initialPassenger)
  }, [])

  const { changePrice, currencySymbol } = UseCurrencyConverter();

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

  const handlePriceDetailsClick = () => {
    setShowPriceDetails(!showPriceDetails)
  }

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
    if (!priceCalculation || !data) return {
      components: {},
      finalPrice: data?.price || 0
    }

    // Calculate number of nights
    const numberOfNights = getNumberOfNights(data?.check_in || data?.checkin, data?.check_out || data?.checkout);

    // Use the wholesale cost (hotel_layout.price) as base price
    const wholesaleCost = data?.hotel_layout?.price || 0;
    const bookingComPrice = data?.bookingdotcom_price || 0;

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

    // Determine final price based on backend logic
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

  useEffect(() => {
    fetchMarkupPrice();
  }, [])

  return (
    <div className="booking-hotel__summary">
      <div className="booking-hotel__summary-title">Booking Details</div>
      <div className="booking-hotel__summary-preview">
        {!!(data?.hotel_photo?.length || data?.hotel?.hotel_photo?.length) ? (
          <img
            src={
              data.hotel_photo?.[0]?.photo ||
              data.hotel?.hotel_photo?.[0]?.photo
            }
            alt="Uploaded"
            className="booking-hotel__summary-preview-image"
            style={{ width: '104px', height: '104px' }}
          />
        ) : (
          <BlurPlaceholderImage
            className="booking-hotel__summary-preview-image"
            src={Images.Placeholder}
            alt="Choosed Hotel"
            width={92}
            height={92}
          />
        )}
        <div className="booking-hotel__summary-preview-content">
          <div className="booking-hotel__summary-preview-content-title">{data?.property_name || data?.hotel?.property_name}</div>
          <div className="booking-hotel__summary-preview-content-desc">{data?.hotel_layout?.room_type}</div>
          <div className="booking-hotel__summary-preview-content-box">
            <div className="booking-hotel__summary-preview-content-box">
              <SVGIcon src={Icons.Moon} width={16} height={16} />
              <div>{getNumberOfNights(data?.check_in || data?.checkin, data?.check_out || data?.checkout)} nights</div>
            </div>
            <div className="booking-hotel__summary-preview-content-dot"></div>
            <div className="booking-hotel__summary-preview-content-box">
              <SVGIcon src={Icons.Users} width={16} height={16} />
              <div>{passenger?.adult} guest</div>
            </div>
          </div>
          {passenger?.children > 0 && (
            <div className="booking-hotel__summary-preview-content-box">
              <div className="booking-hotel__summary-preview-content-box">
                <SVGIcon src={Icons.Users} width={16} height={16} />
                <div>{passenger?.children} child</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="booking-hotel__summary-separator"></div>
      <div className="booking-hotel__summary-time">
        <div className="booking-hotel__summary-time-type">
          <SVGIcon src={Icons.CircleTime} width={20} height={20} />
          Check-in Time :
        </div>
        <div className="booking-hotel__summary-time-date">{new Date(data?.check_in || data?.checkin).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
      </div>
      <div className="booking-hotel__summary-time">
        <div className="booking-hotel__summary-time-type">
          <SVGIcon src={Icons.CircleTime} width={20} height={20} />
          Check-out Time :
        </div>
        <div className="booking-hotel__summary-time-date">{new Date(data?.check_out || data?.checkout).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
      </div>
      <div className="booking-hotel__summary-separator"></div>
      <div className="booking-hotel__summary-total">
        <div className="booking-hotel__summary-total-title">Total</div>
        <div className="booking-hotel__summary-total-price">
          <div className="booking-hotel__summary-total-price--text">
            {priceDetails ? currencySymbol + " " + changePrice(priceDetails.finalPrice) : "Calculating ..."}
          </div>
          <a href="#" className="booking-hotel__summary-total-price--link" onClick={handlePriceDetailsClick}>
            {showPriceDetails ? 'Hide pricing details' : 'See pricing details'}
          </a>
        </div>
      </div>

      {showPriceDetails && priceCalculation && (
        <div className="booking-hotel__summary-price-details">
          <div className="booking-hotel__summary-separator"></div>
          <div className="booking-hotel__summary-price-details-title">Price Breakdown</div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Base Price (per night)</span>
            <span>{currencySymbol} {changePrice(priceDetails.components.wholesaleCost)}</span>
          </div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Commission ({priceCalculation.commission_rate}%)</span>
            <span>{currencySymbol} {changePrice(priceDetails.components.commission)}</span>
          </div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Processing Fee ({priceCalculation.processing_fee_rate}%)</span>
            <span>{currencySymbol} {changePrice(priceDetails.components.processingFees)}</span>
          </div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Marketing Cost ({priceCalculation.sales_marketing_cost_rate}%)</span>
            <span>{currencySymbol} {changePrice(priceDetails.components.salesMarketingCost)}</span>
          </div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Profit Margin ({priceCalculation.profit_margin_rate}%)</span>
            <span>{currencySymbol} {changePrice(priceDetails.components.profitMargin)}</span>
          </div>
          {data?.bookingdotcom_price > 0 && priceCalculation.selling_rate_discount > 0 && (
            <div className="booking-hotel__summary-price-details-item discount">
              <span>Discount ({priceCalculation.selling_rate_discount}%)</span>
              <span>-{currencySymbol} {changePrice(priceDetails.components.discount)}</span>
            </div>
          )}
          <div className="booking-hotel__summary-separator"></div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Price per night</span>
            <span>{currencySymbol} {changePrice(priceDetails.finalPricePerNight)}</span>
          </div>
          <div className="booking-hotel__summary-price-details-item">
            <span>Number of nights</span>
            <span>{priceDetails.numberOfNights}</span>
          </div>
          <div className="booking-hotel__summary-separator"></div>
          <div className="booking-hotel__summary-price-details-item">
            <span><strong>Total Price ({priceDetails.numberOfNights} nights)</strong></span>
            <span><strong>{currencySymbol} {changePrice(priceDetails.finalPrice)}</strong></span>
          </div>
        </div>
      )}
    </div>
  )
}

export default HotelBookingSummary
