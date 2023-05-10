import React from 'react'
import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import { useRouter } from 'next/router'

const Header = () => {
  const router = useRouter()

  return (
    <div className="user-layout-header">
      <div className="container">
        <div onClick={() => router.back()} className="user-layout-header__content" style={{ cursor: 'pointer' }}>
          <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
          <h4>Back</h4>
        </div>
      </div>
    </div>
  )
}

export default Header