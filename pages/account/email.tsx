import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { Icons, Images, Services } from '@/types/enums'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import SVGIcon from '@/components/elements/icons'


export default function Home() {
  return (
    <>
      <Layout>
        <Navbar showCurrency={true} loggedIn={true} />
        <main className="manage-account">
          <AccountHeader />
          <div className="container">
            <div className="search-hotel__wrapper">
              <MenuBar />
              <form className="search-hotel__content">                
                <ManageContent />
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </Layout>
    </>
  )
}

const AccountHeader = () => {
  return (
    <div className="booking-hotel__header">
      <div className="container">
        <div className="booking-hotel__header-wrapper">
          <Link href="/manage-account" className="booking-hotel__header-title">
            <div className="booking-hotel__header-title-button">
              <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
            </div>
            <h4>Security settings</h4>
          </Link>
        </div>
      </div>
    </div>
  )
}

const MenuBar = () => {
  return (
    <div className="manage__menu">      
      <div className="manage__menu-list">
        <Link href="/account/personal" className="manage__menu-item">
          <SVGIcon className="manage__menu-item--icon" src={Icons.User} width={20} height={20} />
          <p>Personal details</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/payment" className="manage__menu-item ">
          <SVGIcon className="manage__menu-item--icon" src={Icons.Box} width={20} height={20} />
          <p>Payment details</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/security" className="manage__menu-item ">
          <SVGIcon className="manage__menu-item--icon" src={Icons.StarOutline} width={20} height={20} />
          <p>Security settings</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="/account/email" className="manage__menu-item active">
          <SVGIcon className="manage__menu-item--icon" src={Icons.Setting} width={20} height={20} />
          <p>Email notification</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>        
      </div>
    </div>
  )
}

const ManageContent = () => {  
  const tabs = {
    'News letter and news': '',
    'Reservations': '',    
  }
  const [selectedTab, setSelectedTab] = useState<String>(Object.keys(tabs)[0])

  return (
    <>
      <div className="manage-account__card">
        <div className="manage-account__header">
          <h5>Email notification</h5>
          <p className="manage-account__card-header-desc">Add or remove payment methods securely to make it easier when you order.</p>
        </div>
        <div className="manage-account__tab">
          <div className="manage-account__tab-menu">
            {Object.keys(tabs).map((tab, index) => (
              <button
                key={index}
                className={`btn ${ tab === selectedTab ? 'active' : ''}`}
                onClick={() => setSelectedTab(tab)}>
                {tab}
              </button>
            ))}
          </div>                  
        </div>
      </div>      
        {(selectedTab === 'News letter and news') && (       
          <>
            
            <div className="manage-account__card">
              <div className="manage-account__tab-content">
                <div className="manage-account__tab-header">
                  <p className="manage-account__tab-header-title">Promotions and deals</p>
                  <p className="manage-account__tab-header-subtitle">Email based on destination you’re interested in (Search assistance) and news letter highlighting</p>
                </div>
                <div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailDeal" className="form-check-label manage-account__email-label">Deal discovery</label>
                    <input type="checkbox" id="accountEmailDeal" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailReward" className="form-check-label manage-account__email-label">Reward</label>
                    <input type="checkbox" id="accountEmailReward" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailRear" className="form-check-label manage-account__email-label">Refer a friend</label>
                    <input type="checkbox" id="accountEmailRear" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailAssistance" className="form-check-label manage-account__email-label">Search assistance</label>
                    <input type="checkbox" id="accountEmailAssistance" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailDirect" className="form-check-label manage-account__email-label">Direct mail</label>
                    <input type="checkbox" id="accountEmailDirect" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                </div>
              </div>                        
            </div>
            <div className="manage-account__card">
              <div className="manage-account__tab-content">
                <div className="manage-account__tab-header">
                  <p className="manage-account__tab-header-title">Product and service</p>
                  <p className="manage-account__tab-header-subtitle">Communications about Booking.com's products and services.</p>
                </div>
                <div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailBusiness" className="form-check-label manage-account__email-label">GoForUmrah for Business</label>
                    <input type="checkbox" id="accountEmailBusiness" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailFeedback" className="form-check-label manage-account__email-label">Customer feedback and survey</label>
                    <input type="checkbox" id="accountEmailFeedback" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailAnnouncement" className="form-check-label manage-account__email-label">Product announcements and news</label>
                    <input type="checkbox" id="accountEmailAnnouncement" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailMissions" className="form-check-label manage-account__email-label">Emails about earning travel rewards with Missions</label>
                    <input type="checkbox" id="accountEmailMissions" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>                  
                </div>
              </div>                        
            </div>     
            <div className="manage-account__card">
              <div className="manage-account__tab-content">
                <div className="manage-account__tab-header">
                  <p className="manage-account__tab-header-title">Ground transportation</p>
                  <p className="manage-account__tab-header-subtitle">Everything to help you get around during your stay.</p>
                </div>
                <div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailPublic" className="form-check-label manage-account__email-label">Public Transport</label>
                    <input type="checkbox" id="accountEmailPublic" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailTaxi" className="form-check-label manage-account__email-label">Taxi</label>
                    <input type="checkbox" id="accountEmailTaxi" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                  <div className="manage-account__email form-check">                            
                    <label htmlFor="accountEmailCars" className="form-check-label manage-account__email-label">Cars</label>
                    <input type="checkbox" id="accountEmailCars" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                </div>
              </div>                        
            </div>
          </>
        )}  
        {(selectedTab === 'Reservations') && (
          <>
            <div className="manage-account__card">
              <div className="manage-account__tab-content">                                
                <div>
                  <div className="manage-account__email manage-account__email--reservation form-check">                            
                    <div className="manage-account__email-reservation">
                      <label htmlFor="accountEmailPublic" className="form-check-label manage-account__email-label">Public Transport</label>
                      <p className="manage-account__tab-header-subtitle">Emails you receive after making a reservation. This includes invitations to review the properties you stayed in.</p>                      
                    </div>
                    <input type="checkbox" id="accountEmailPublic" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>                  
                  <div className="manage-account__email manage-account__email--reservation form-check">                            
                    <div className="manage-account__email-reservation">
                      <label htmlFor="accountEmailUpcoming" className="form-check-label manage-account__email-label">Upcoming booking</label>
                      <p className="manage-account__tab-header-subtitle">Emails that remind you of your upcoming booking with all the details you need</p>                      
                    </div>
                    <input type="checkbox" id="accountEmailUpcoming" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>                  
                  <div className="manage-account__email manage-account__email--reservation form-check">                            
                    <div className="manage-account__email-reservation">
                      <label htmlFor="accountEmailInvites" className="form-check-label manage-account__email-label">Review invites</label>
                      <p className="manage-account__tab-header-subtitle">Emails inviting you to leave a review on the property you stayed at</p>                      
                    </div>
                    <input type="checkbox" id="accountEmailInvites" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>                  
                  <div className="manage-account__email manage-account__email--reservation form-check">                            
                    <div className="manage-account__email-reservation">
                      <label htmlFor="accountEmailOffers" className="form-check-label manage-account__email-label">Offers in confirmation emails</label>
                      <p className="manage-account__tab-header-subtitle">Other product deals and upgrades in your confirmation emails.</p>                      
                    </div>
                    <input type="checkbox" id="accountEmailOffers" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>                  
                  <div className="manage-account__email manage-account__email--reservation form-check">                            
                    <div className="manage-account__email-reservation">
                      <label htmlFor="accountEmailBooking" className="form-check-label manage-account__email-label">Booking confirmation emails</label>
                      <p className="manage-account__tab-header-subtitle">You are not able to unsubscribe from booking confirmation emails</p>                      
                    </div>
                    <input type="checkbox" id="accountEmailBooking" className="form-check-input manage-account__email-checkbox" defaultChecked />
                  </div>
                </div>
              </div>                        
            </div>
          </>
        )}
        <div className="manage-account__card">
          <div className="manage-account__form-buttons">
            <button type="button" className="btn btn-lg btn-outline-success">Cancel</button>            
            <button type="submit" className="btn btn-lg btn-success">Save</button>            
          </div>
        </div>
    </>
  )
}