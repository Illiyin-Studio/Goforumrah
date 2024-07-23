import React from 'react';
import { useState } from 'react';
import Image from 'next/image';
import { Icons } from '@/types/enums';
import SVGIcon from '@/components/elements/icons';
import logoText from '@/assets/images/logo_text.svg';
import Link from 'next/link';
import { callAPI } from '@/lib/axiosHelper';

interface IProps {
  children?: React.ReactNode;
}

const Footer = (props: IProps) => {
  const [isSubscribe, setIsSubscribe] = useState<boolean>()
  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string; // Assuming the input field has name="email"

    // Extracting first name and last name from email address
    const atIndex = email.indexOf('@');
    const firstName = email.substring(0, atIndex);
    const lastName = email.substring(0, atIndex); // Default last name, change as needed

    const dataToSend = {
      email: email,
      firstname: firstName,
      lastname: lastName,
    };

    try {
      const { status, data, ok, error } = await callAPI('/mailchimp/create-contact', 'POST', dataToSend, true);

      if (ok) {
        // Handle success, maybe show a success message to the user
        // window.location.reload();
        setIsSubscribe(true);
        console.log('Subscription successful', data);
      } else {
        // Handle error, maybe show an error message to the user
        console.error('Subscription failed', error);
      }
    } catch (error) {
      console.error('There was a problem subscribing:', error);
      e.preventDefault(); // Prevent page refresh on error
    }
  };
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="row gx-4 gy-8 footer-content-top mb-8">
          <div className="col-md-4 col-6 row-2" style={{marginBottom: '1.5rem'}}>
            <div className="footer-menu">
              <h5 className="footer-menu__title">Explore</h5>
              <div className="footer-menu__links">
                <Link href="/search/hotel">Hotels</Link>
                <Link href="/search/flights">Flights</Link>
                <Link href="#">Live Flight Finders</Link>
                <Link href="/search/book-transfer">Transfers</Link>
                <Link href="#">Car Hire</Link>
                <Link href="/search/tour-package">Tour Packages</Link>
                <Link href="#">Train</Link>
                <Link href="#">Shopping</Link>
                <Link href="#">Dining Deals</Link>
                <Link href="/loyalty">Loyalty</Link>
                <Link href="#">Ziyarah</Link>
                <Link href="#">Corporates</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-6 row-1 ">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Groups</h5>
              <div className="footer-menu__links">
                <Link href="#">Group Flight Bookings</Link>
                <Link href="#">Large Group Bookings</Link>
                <Link href="#">Group Train Bookings</Link>
                <Link href="#">Group Tours</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-12 ">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Join goforumrah.com</h5>
              <div className="footer-menu__links">
                <Link href="#">List your property</Link>
                <Link href="#">Become a B2B agent</Link>
                <Link href="#">Buy an sell on our global marketplace</Link>
                <Link href="#">Become a guide programme</Link>
                <Link href="#">Corporates account</Link>
                <Link href="#">Become licence programme</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-6 row-1 ">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Tools/ Login</h5>
              <div className="footer-menu__links">
                <Link href="#">Hotel Extranet</Link>
                <Link href="#">Investor Portal</Link>
                <Link href="#">Revenue Share Portal</Link>
                <Link href="#">Car Extranet</Link>
                <Link href="#">B2B Agent Portal</Link>
                <Link href="#">Corporates Login</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-6 row-2 ">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Support</h5>
              <div className="footer-menu__links">
              <Link href="#">Sign In</Link>
              <Link href="#">Mobile App</Link>
                <Link href="/contact-us">Help</Link>
                <Link href="#">Complains</Link>
                <Link href="#">Refunds</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-6 row-2 ">
            <div className="footer-menu">
              <h5 className="footer-menu__title">About Us</h5>
              <div className="footer-menu__links">
                <Link href="#">Sign In</Link>
                <Link href="/blog">Blog</Link>
                <Link href="#">Careers</Link>
                <Link href="#">Why goforumrah</Link>
                <Link href="#">FAQ&apos;s</Link>
                <Link href="#">T&C&apos;s</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-content-middle">
          <div style={{ flex: '5.9' }}>
            <Link href="/" className="footer-brand">
              <Image src={logoText} alt="GoForUmrah" height={40} />
            </Link>
            <div className="socials">
              <Link href="instagram.com/goforumrah">
                <SVGIcon src={Icons.Instagram} width={24} height={24} />
              </Link>
              <Link href="facebook.com/goforumrah">
                <SVGIcon src={Icons.Facebook} width={24} height={24} />
              </Link>
              <Link href="twitter.com/goforumrah">
                <SVGIcon src={Icons.Twitter} width={24} height={24} />
              </Link>
              <Link href="youtube.com/goforumrah">
                <SVGIcon src={Icons.Youtube} width={24} height={24} />
              </Link>
            </div>
          </div>
          <div style={{ flex: '4.1' }} className='w-100 w-md-auto'>
            <div className="footer-content-top--separator"></div>
            <div className="col">
              <div className="footer-menu subscribe-wrap">
                <h5 className="footer-menu__title">Join Our Newsletter</h5>
                <div>
                  <div>Sign up and we'll send the best deals to you</div>
                  {!isSubscribe ? (
                    <form onSubmit={handleSubscribe} className="subscribe-form">
                      <input className="form-control" style={{ width: '100%' }} name="email" type="email" placeholder="Enter your email here" required />
                      <button className="btn btn-success" type="submit">
                        Subscribe
                      </button>
                    </form>
                  ) : (
                    <div className='subscribe-banner'>
                      <p>Thank you for subscribing!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-content-bottom">
          <Link href="/site-work">How the site works</Link>
          <Link href="/cookie-consent">Cookie consent</Link>
          <Link href="/site-map">Site Map</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/privacy">Privacy and Cookies Statement</Link>
        </div>
        <div className='text-center mt-6'>© 2024 Powered by alfursaangroup.com - All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
