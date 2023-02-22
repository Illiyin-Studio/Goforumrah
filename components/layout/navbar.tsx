import React from 'react'
import Link from 'next/link';
import logoWithText from '@/assets/images/logo_with_text.svg';
import bellIcon from '@/assets/images/icons/bell_icon.svg';
import Image from 'next/image';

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
      </div>
    </nav>

  )
}

export default Navbar