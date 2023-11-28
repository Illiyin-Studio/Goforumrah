import React, { Fragment, useState, useRef, useEffect } from 'react'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import BookingSummary from '@/components/pages/booking/flights/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import BookingHeader from '@/components/pages/booking/header'
import airlineQatarAirways from '@/assets/images/airline_partner_qatar_airways.png'
import { callAPI, callMystiflyAPI, callSkyscannerAPI } from '@/lib/axiosHelper'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next'
import { useSession } from 'next-auth/react'
import moment from 'moment'
import Link from 'next/link'
import { useReactToPrint } from 'react-to-print';
import { Data } from '@react-google-maps/api'


export const getServerSideProps: GetServerSideProps<{
  tripDetails: any
  airports: any
  uniqueID: string
}> = async (context) => {
  const uniqueID = context.params?.uniqueID

  const { ok, data: tripDetails, status, error } = await callMystiflyAPI({
    url: 'https://restapidemo.myfarebox.com/api/tripdetails/' + uniqueID,
    method: 'GET',
  }, (context.req.headers.host.includes('localhost') || context.req.headers.host.includes('127.0.0.1') ? 'http://' : 'https://') + context.req.headers.host)

  if (ok && tripDetails?.Data?.TripDetailsResult && tripDetails?.Success) {
    const { ok: airportsOK, data: airports } = await callSkyscannerAPI({
      url: 'https://partners.api.skyscanner.net/apiservices/v3/geo/hierarchy/flights/en-US',
      method: 'GET'
    }, (context.req.headers.host.includes('localhost') || context.req.headers.host.includes('127.0.0.1') ? 'http://' : 'https://') + context.req.headers.host)

    if (airports?.places) {
      return {
        props: {
          tripDetails: tripDetails.Data.TripDetailsResult,
          airports: airports.places,
          uniqueID: uniqueID as string
        },
      }
    }
  }

  return {
    notFound: true,
  }
}

export default function Page({
  tripDetails,
  airports,
  uniqueID
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const { data: session, status } = useSession()

  useEffect(() => {

    const fetchPersonalUser = async () => {

      const payload = {
        id_customer: session?.user?.id
      }

      const { data, ok, error } = await callAPI('/customer/personal/show', 'POST', payload, true)

      try {
        if (data) {
          setUserPersonal(data)
        } else {
          console.log('Data personal not found!')
        }
      } catch (err) {
        console.log(err.message)
      }

    }

    fetchPersonalUser()

  }, [session?.user?.id])

  const itineraries = tripDetails?.TravelItinerary?.Itineraries.length ? tripDetails?.TravelItinerary?.Itineraries[0]?.ItineraryInfo?.ReservationItems : []
  // console.log(itineraries)
  // console.log(session?.user)
  // console.log(session)

  const ETicketRef = useRef();
  const handleETicketPrint = useReactToPrint({
    content: () => ETicketRef.current,
    documentTitle: `${session?.user?.email}-${uniqueID}`,
  });
  // console.log(airports)
  // console.log(itineraries)

  const [userPersonal, setUserPersonal] = useState<any>([]);
  console.log(userPersonal)

  const passengers = tripDetails?.TravelItinerary?.PassengerInfos?.length ? tripDetails?.TravelItinerary?.PassengerInfos : []
  passengers.map((passenger, index) => (
    console.log(passenger)
  ))

  return (
    <Layout>
      <Navbar showCurrency={true} />
      <main className="booking-hotel">
        <BookingHeader current={'confirmation'} handlePreviousStep={() => { }} />
        <div className="container">
          <div className="booking-hotel__confirmation">
            <div className="booking-hotel__confirmation-top">
              <div className="booking-hotel__confirmation-top-header">
                <div className="booking-hotel__confirmation-top-image">
                  <SVGIcon src={Icons.CheckRounded} width={48} height={48} />
                </div>
                <div className="booking-hotel__confirmation-top-title">
                  {(session?.user && status === 'authenticated') && (
                    <p className="booking-hotel__confirmation-top-title--name">Thanks, {userPersonal?.title} {userPersonal?.fullname}!</p>
                  )}
                  <h4>Your booking is confirmed.</h4>
                </div>
              </div>
              <div className="booking-hotel__confirmation-top-buttons">
                <button className="btn btn-lg btn-success" onClick={handleETicketPrint}>
                  <SVGIcon src={Icons.Printer} width={20} height={20} />
                  <span>Download E-Ticket</span>
                </button>
              </div>
              {/* ETicket Invoice */}
              <div className='booking-hotel__invoice-container' id='bookingHotelPaymentInvoice' ref={ETicketRef}>
                <main className='booking-hotel__invoice'>
                  {/* <Image className='d-flex justify-content-center w-100 booking-hotel__invoice-image--keep-visible' src={logoTextDark} alt="Logo" width={300} /> */}
                  <div className="booking-hotel__invoice-wrapper--top">
                    <div className='booking-hotel__invoice-top-header'>
                      <div className='booking-hotel__invoice-top-header booking-hotel__invoice-top-header--booking'>
                        <span className='booking-hotel__invoice-top-header-label'>Booking ID</span>
                        <div className='booking-hotel__invoice-top-header-value'></div>
                      </div>
                      <div className="booking-hotel__confirmation-separator"></div>
                      <div className='booking-hotel__invoice-top-header booking-hotel__invoice-top-header--hotel'>
                        <span className='booking-hotel__invoice-top-header-label'>Hotel ID</span>
                        <div className='booking-hotel__invoice-top-header-value'></div>
                      </div>
                    </div>
                    <div className="booking-hotel__invoice-top-header">
                      <div className="booking-hotel__invoice-top-header">
                        <h4 className='booking-hotel__invoice-top-header--title'>

                        </h4>
                      </div>
                      <span className='booking-hotel__invoice-top-header-address'>
                        <SVGIcon src={Icons.MapPin} width={24} height={24} />

                      </span>
                      <div className="booking-hotel__invoice-top-header-checkin">
                        <div className='booking-hotel__invoice-top-header-checkin--wrap'>
                          <span className='booking-hotel__invoice-top-header-checkin'>Check-in</span>
                          {/* <span className='booking-hotel__invoice-top-header-checkin booking-hotel__invoice-top-header-checkin--date'>{new Date(props.data.checkin).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span> */}
                        </div>
                        <div className='booking-hotel__invoice-top-header-checkin--wrap'>
                          <span>Check-out</span>
                          {/* <span className='booking-hotel__invoice-top-header-checkin--date'>{new Date(props.data.checkout).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span> */}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="booking-hotel__invoice-wrapper">
                    <div className="booking-hotel__invoice-header">
                      <h4 className='booking-hotel__invoice-header-title'><i>Passenger Details</i></h4>
                    </div>
                    {!!passengers.length && (
                      <div>
                        {passengers.map((passenger, index) => (
                          <div className="booking-hotel__invoice-wrapper" key={index}>
                            <table className='booking-hotel__invoice-booking'>
                              <thead>
                                <tr>
                                  <th>Name</th>
                                  <th>Email</th>
                                  <th>Phone Number</th>
                                  <th>Passport Number</th>
                                  <th>Expired Date</th>
                                  <th>Total</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr key={index}>
                                  <td className='booking-hotel__invoice-booking-important'>
                                    {passenger?.Passenger?.PaxName?.PassengerTitle} {passenger?.Passenger?.PaxName?.PassengerFirstName} {passenger?.Passenger?.PaxName?.PassengerLastName}
                                  </td>
                                  <td>
                                    {passenger?.Passenger?.EmailAddress}
                                  </td>
                                  <td className='booking-hotel__invoice-booking-important'>
                                    {passenger?.Passenger?.PhoneNumber}
                                  </td>
                                  <td>
                                    {passenger?.Passenger?.PassportNumber}
                                  </td>
                                  <td></td>
                                  <td></td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                </main>
                <footer className="booking-hotel__invoice-footer">
                  <div className="booking-hotel__invoice-footer-top">
                    <div className="booking-hotel__invoice-footer-item">
                      <span className='booking-hotel__invoice-footer-title'> FOR ANY QUESTIONS, VISIT GOFORUMARAH HELP CENTER :</span>
                      <div className="booking-hotel__invoice-footer-link">
                        <SVGIcon src={Icons.Help} width={24} height={24} />
                        <Link href={'https://goforumara-git-dev-illiyinstudio.vercel.app/contact-us'}>
                          https://goforumara-git-dev-illiyinstudio.vercel.app/contact-us
                        </Link>
                      </div>
                    </div>
                    <div className="booking-hotel__invoice-footer-item">
                      <span className='booking-hotel__invoice-footer-title'>  CUSTOMER SERVICE (ID)</span>
                      <div className="booking-hotel__invoice-footer-link">
                        <SVGIcon src={Icons.Phone} width={24} height={24} />
                        <span>+91 1234567890</span>
                      </div>
                    </div>
                    <div className="booking-hotel__invoice-footer-item">
                      <span className='booking-hotel__invoice-footer-title'>  BOOKING ID </span>
                      <div className="booking-hotel__invoice-footer-link">
                        <SVGIcon src={Icons.BookingComplete} width={24} height={24} />
                      </div>
                    </div>
                  </div>
                </footer>

              </div>
              {/* ETicket Invoice */}
            </div>
            <div className="booking-hotel__confirmation-separator"></div>
            {!!itineraries?.length && itineraries.map((itinerary, index) => {
              const origin = itinerary?.DepartureAirportLocationCode
              const originKey = Object.keys(airports || {}).find(key => airports[key]?.iata === origin)
              const originName = airports?.[originKey]?.name

              const destination = itinerary?.ArrivalAirportLocationCode
              const destinationKey = Object.keys(airports || {}).find(key => airports[key]?.iata === destination)
              const destinationName = airports?.[destinationKey]?.name

              return (
                <Fragment key={`flight-details-${index}`}>
                  <div className="booking-flight__confirmation-item">
                    <div className="booking-flight__confirmation-item-brand">
                      <BlurPlaceholderImage src={Images.Placeholder} alt="Qatar Airways" width={160} height={48} />
                    </div>
                    <div>
                      <h5 className="booking-flight__confirmation-item-title">{[`${originName} ${origin && `(${origin})`}`, `${destinationName} ${destination && `(${destination})`}`].join(' - ')}</h5>
                      <div className="booking-flight__confirmation-item-details">
                        <div>{moment(itinerary?.DepartureDateTime).format('ddd, DD MMM YY')}</div>
                        <div className="booking-flight__confirmation-item-details-bullet" />
                        <div>{moment(itinerary?.DepartureDateTime).format('HH:mm')}</div>
                      </div>
                      {itinerary?.IsReturn && (
                        <div className="booking-flight__summary-item-cta">
                          <div className="link link-green-01">Return Flight</div>
                        </div>
                      )}
                    </div>
                  </div>
                </Fragment>
              )
            })}
            <div className="booking-hotel__confirmation-separator"></div>
            <div className="booking-hotel__confirmation-details">
              <div className="booking-hotel__confirmation-content">
                <div className="booking-hotel__confirmation-content__info">
                  <div className="booking-hotel__confirmation-content__info-rows">
                    <SVGIcon className="booking-hotel__confirmation-content__info-icon" src={Icons.Check} width={20} height={20} />
                    <div className="booking-hotel__confirmation-content__info-text">
                      You can <span className="booking-hotel__confirmation-content__info-text--highlighted">modify or cancel</span> your booking until check-in.
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </Layout>
  )
}