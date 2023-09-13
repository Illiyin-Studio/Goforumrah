import React, { Fragment, useState } from 'react'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import BookingSummary from '@/components/pages/booking/flights/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import BookingHeader from '@/components/pages/booking/header'
import airlineQatarAirways from '@/assets/images/airline_partner_qatar_airways.png'
import { callMystiflyAPI, callSkyscannerAPI } from '@/lib/axiosHelper'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next'
import { useSession } from 'next-auth/react'
import moment from 'moment'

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

  const itineraries = tripDetails?.TravelItinerary?.Itineraries.length ? tripDetails?.TravelItinerary?.Itineraries[0]?.ItineraryInfo?.ReservationItems : []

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
                    <p className="booking-hotel__confirmation-top-title--name">Thanks, {session?.user.name}!</p>
                  )}
                  <h4>Your booking is confirmed.</h4>
                </div>
              </div>
              <div className="booking-hotel__confirmation-top-buttons">
                <button className="btn btn-lg btn-success">
                  <SVGIcon src={Icons.Printer} width={20} height={20} />
                  <span>Download E-Ticket</span>
                </button>
              </div>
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