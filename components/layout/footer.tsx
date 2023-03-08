import React from 'react'
import Image from 'next/image';
import { Icons } from '@/types/enums';
import SVGIcon from '@/components/elements/icons';
import logoText from '@/assets/images/logo_text.svg';

interface IProps {
  children?: React.ReactNode
}

const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
}

const Footer = (props: IProps) => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row gx-4">
          <div className="col">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Explore</h5>
              <div className="footer-menu__links">
                <a href="#">Hotels</a>
                <a href="#">Airports</a>
                <a href="#">Airlines</a>
                <a href="#">Flights</a>
                <a href="#">Car Hire</a>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="footer-menu">
              <h5 className="footer-menu__title">About Us</h5>
              <div className="footer-menu__links">
                <a href="#">About Us</a>
                <a href="#">Careers</a>
                <a href="#">Contact Us</a>
                <a href="#">Partners</a>
                <a href="#">Blogs</a>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Helps</h5>
              <div className="footer-menu__links">
                <a href="#">Help</a>
                <a href="#">Privacy Settings</a>
                <a href="#">Security</a>
              </div>
            </div>
          </div>
          <div className="col-5">
            <div className="footer-menu">
              <h5 className="footer-menu__title">Join Our Newsletter</h5>
              <div>
                <div>Sign up and we'll send the best deals to you</div>
                <form onSubmit={handleSubscribe} className="subscribe-form">
                  <input className="form-control" type="email" placeholder="Enter your email here" />
                  <button className="btn btn-success" type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-content-middle">
          <div>
            <div className="footer-brand">
              <Image src={logoText} alt="GoForUmrah" height={40} />
            </div>
            <div>© 2022 Umarah LLC All rights reserved.</div>
          </div>
          <div className="socials">
            <a href="#">
              <SVGIcon src={Icons.Instagram} width={24} height={24} />
            </a>
            <a href="#">
              <SVGIcon src={Icons.Facebook} width={24} height={24} />
            </a>
            <a href="#">
              <SVGIcon src={Icons.Twitter} width={24} height={24} />
            </a>
            <a href="#">
              <SVGIcon src={Icons.Youtube} width={24} height={24} />
            </a>
          </div>
        </div>

        <div className="footer-content-bottom">
          <a href="#">How the site works</a>
          <a href="#">Cookie consent</a>
          <a href="#">Site Map</a>
          <a href="#">Terms of Use</a>
          <a href="#">Privacy and Cookies Statement</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer