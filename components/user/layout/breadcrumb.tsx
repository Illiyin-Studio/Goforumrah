import SVGIcon from '@/components/elements/icons'
import { Icons } from '@/types/enums'
import Link from 'next/link'
import React, { Fragment } from 'react'

interface IProps {
  breadcrumb: { text: string, url?: string }[]
}

const Breadcrumb = ({ breadcrumb }: IProps) => {

  return (
    <div className="container">
      <div className="user-layout-breadcrumb" style={{ marginBottom: 0 }}>
        {breadcrumb.map(({ text, url }, index) => (
          <Fragment key={`breadcrumb-${index}`}>
            {index !== 0 && (
              <div className="active">/</div>
            )}
            {url ? (
              <Link href={url} className="active">{text}</Link>
            ) : (
              <div>{text}</div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}

export default Breadcrumb