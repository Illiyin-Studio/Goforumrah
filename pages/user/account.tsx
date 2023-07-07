import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import UserLayout from '@/components/user/layout'
import React, { useEffect, useState } from 'react'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import ManageCard from '@/components/pages/manage/manageCard'
import { useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import moment from 'moment'
import Link from 'next/link'

const AccountSettings = () => {
  const [loading, setLoading] = useState<boolean>(false)

  return (
    <Layout>
      <Navbar showCurrency={true} hideAuthButtons={true} />
      <UserLayout activeMenu='booking' header={{ title: 'Back', url: '/' }}>
        {loading ? (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-center">Loading...</div>
        ) : (
          <div className="search-hotel__content">
            <div className="manage-account__wrapper">
              <Link href="/account/personal" className="manage-account__box">
                <SVGIcon src={Icons.User} className="manage-account__box-icon" width={32} height={32} />
                <div className="manage-account__box-text">
                  <p className="manage-account__box-title">Personal details</p>
                  <p className="manage-account__box-desc">Update your info and find out how it’s used</p>
                </div>
              </Link>
              <Link href="/account/payment" className="manage-account__box">
                <SVGIcon src={Icons.Receipt} className="manage-account__box-icon" width={32} height={32} />
                <div className="manage-account__box-text">
                  <p className="manage-account__box-title">Payment details</p>
                  <p className="manage-account__box-desc">Securely add or remove payment method</p>
                </div>
              </Link>
              <Link href="/account/security" className="manage-account__box">
                <SVGIcon src={Icons.ShieldCheck} className="manage-account__box-icon" width={32} height={32} />
                <div className="manage-account__box-text">
                  <p className="manage-account__box-title">Security settings</p>
                  <p className="manage-account__box-desc">Make your account more securely </p>
                </div>
              </Link>
              <Link href="/account/email" className="manage-account__box">
                <SVGIcon src={Icons.Mail} className="manage-account__box-icon" width={32} height={32} />
                <div className="manage-account__box-text">
                  <p className="manage-account__box-title">Email notifications</p>
                  <p className="manage-account__box-desc">Set what your email will receive</p>
                </div>
              </Link>
            </div>
          </div>
        )}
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

export default AccountSettings