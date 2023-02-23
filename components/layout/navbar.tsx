import React from 'react'
import Link from 'next/link';
import logoWithText from '@/assets/images/logo_with_text.svg';
import bellIcon from '@/assets/images/icons/bell_icon.svg';
import Image from 'next/image';
import { ReactSVG } from 'react-svg';
import { Icons } from '@/types/enums';

interface IProps {
  children?: React.ReactNode
}

const Navbar = (props: IProps) => {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container container--navbar">
        <Link className="navbar-brand" href="/">
          <Image src={logoWithText} alt="GoForUmrah" />
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <div className="ms-auto d-flex gap-5 align-items-center">
            <div className="navbar__selected-option">
              <div>IDR</div>
            </div>
            <div className="navbar__separator"></div>
            <div className="navbar__selected-option">
              <ReactSVG src={Icons.Globe} style={{ height: 24, width: 24 }} />
              <div>En</div>
            </div>
            <div className="navbar__separator"></div>
            <Link href={'/signin'} className="btn btn-sm btn-outline-success text-white">Login</Link>
            <Link href={'/signup'} className="btn btn-sm btn-success">Register</Link>
          </div>
        </div>

      </div>
    </nav>

  )
}

export default Navbar