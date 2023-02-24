import ServiceTabs from '@/components/serviceTabs'
import { Services } from '@/types/enums'
import React from 'react'

interface IProps {
  title: string,
  description?: string,
  coverImage: React.ReactNode  // StaticImageData | string
  service: Services,
  onServiceChange: (selected: Services) => void
}

const Header = (props: IProps) => {
  const { title, description, coverImage, service, onServiceChange } = props

  return (
    <div className="homepage__header" >
      <div className="homepage__header-bg">
        {coverImage}  {/* <Image src={cover} alt={title} width={1440} placeholder="blur" blurDataURL={Images.Placeholder} /> */}
        <div className="homepage__header-bg-overlay" />
        <div className="homepage__header-bg-overlay-shadow" />
      </div>
      <div className="container">
        <div className="homepage__header-content">
          <div className="tabs">
            <ServiceTabs selected={service} onChange={onServiceChange} />
          </div>
          <h1 className="heading">{title}</h1>
          {description && <p className="subheading">{description}</p>}
        </div>
      </div>
    </div>
  )
}

export default Header