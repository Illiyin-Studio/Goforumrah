import React, { useState } from 'react'
import Link from 'next/link';
import logoText from '@/assets/images/logo_text.svg';
import Image from 'next/image';
import { Icons, Services } from '@/types/enums';
import ServiceTabs from '@/components/serviceTabs';
import SVGIcon from '@/components/elements/icons';
import { useRouter } from 'next/router';
import CreateAccountModal from '../modals/createAccount';
import LoginModal from '../modals/login';
import { useSession } from 'next-auth/react';

interface IProps {
  children?: React.ReactNode
  selectedServiceTab?: Services
  showCurrency?: Boolean
  showHelp?: Boolean
  hideAuthButtons?: Boolean
}

const Navbar = (props: IProps) => {
  const router = useRouter()
  const { selectedServiceTab, showCurrency, showHelp, hideAuthButtons } = props
  const [loggedIn, setLoggedIn] = useState(false)
  const { data, status } = useSession()
  const isAuthenticated = status !== 'loading' && status === 'authenticated'
  const isNotAuthenticated = status !== 'loading' && status === 'unauthenticated'

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container container--navbar">
        <Link className="navbar-brand" href="/">
          <Image src={logoText} alt="GoForUmrah" height={26} />
        </Link>

        {selectedServiceTab && (
          <div className="navbar-services">
            <ServiceTabs selected={selectedServiceTab} onChange={(selected) => router.push('/search/' + selected)} />
          </div>
        )}

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <div className="ms-auto d-flex gap-5 align-items-center">
            {isAuthenticated && (
              <>
                <div className="navbar__selected-option">
                  <div>USD</div>
                </div>
                <div className="navbar__separator"></div>
              </>
            )}

            <div className="navbar__selected-option">
              <SVGIcon src={Icons.Globe} height={24} width={24} />
              <div>En</div>
            </div>

            {(showHelp && isNotAuthenticated) && (
              <>
                <div className="navbar__separator"></div>
                <Link href={'#'} className="btn btn-sm btn-outline-success text-white">Help</Link>
              </>
            )}

            {isNotAuthenticated && (
              <>
                <div className="navbar__separator"></div>
                <button type="button" className="btn btn-sm btn-outline-success text-white" data-bs-toggle="modal" data-bs-target="#login-modal">Login</button>
                <button type="button" className="btn btn-sm btn-success" data-bs-toggle="modal" data-bs-target="#create-account-modal">Register</button>
              </>
            )}

            {isAuthenticated && (
              <>
                <div className="navbar__separator"></div>
                <div className="navbar__selected-option">
                  <SVGIcon src={Icons.Heart} height={24} width={24} />
                </div>
                <div className="navbar__selected-option">
                  <SVGIcon src={Icons.Bell} height={24} width={24} />
                </div>
                <Link href={'/user'} className="navbar__account-profile">
                  <SVGIcon src={Icons.AvatarUser} height={32} width={32} />
                </Link>
              </>
            )}

            <LoginModal />
            <CreateAccountModal />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar