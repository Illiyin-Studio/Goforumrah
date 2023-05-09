import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import UserLayout from '@/components/user/layout'
import React from 'react'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import ManageCard from '@/components/pages/manage/manageCard'

const BookingHistory = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} hideAuthButtons={true} />
      <UserLayout activeMenu='booking'>
        <div className="search-hotel__content">
          <div className="search-hotel__content-header">
            <div className="search-hotel__content-header-title">Showing 500+ best accomodation with best deals</div>
            <div className="d-flex flex-row align-items-center">
              <div className="pe-2">
                <div className="custom-dropdown">
                  <div className="custom-dropdown-toggle">
                    <SVGIcon src={Icons.Filter} width={20} height={20} className="me-2 text-neutral-primary" />
                    <div>Filter</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                </div>
              </div>
              <div className="ps-1">
                <div className="custom-dropdown">
                  <div className="custom-dropdown-toggle">
                    <div>Sort by: Newest</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ManageList />
        </div>
      </UserLayout>
      <Footer />
    </Layout>
  )
}

const ManageList = () => {
  const manages = [
    { type: Services.Flights, image: Images.Placeholder, orderId: '123456789', name: { from: 'Jakarta', to: 'Jeddah' }, status: 'check-in', tenant: 'Emirates airlines', desc: { date: 'Sun, 27 Oct 2022', time: '16.30', people: '1 Adult' }, linkURL: '#' },
    { type: Services.Hotel, image: Images.Placeholder, orderId: '123456789', name: { name: 'Sheraton Makkah Jabal Al Kaaba' }, status: 'confirm', location: 'Hotel in Ayjad, Makkah', desc: { date: 'Sun, 27 Oct 2022', people: '2 Guest', duration: '2 Guest' }, linkURL: '#' },
    { type: Services.BookTransfer, image: Images.Placeholder, orderId: '123456789', name: { name: 'Mercedez-Benz E-Class Estate' }, status: 'check-in', tenant: 'Green Motion Rental', desc: { date: 'Sun, 27 Oct 2022', vehicle: '1 Car', duration: '1 day' }, linkURL: '#' }
  ]

  return (
    <div className="search-hotel__content-list">
      {manages.map((manages, index) => (
        <ManageCard {...manages} key={index} />
      ))}
    </div>
  )
}

export default BookingHistory