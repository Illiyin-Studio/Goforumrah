import Head from 'next/head'
import React from 'react'
import Navbar from '../modules/Navbar'
import Footer from '../modules/Footer'
import Script from 'next/script'

const Default = (props) => {
  let { children, footer, title, description, thumbnail } = props

  title = title || 'GoForUmrah - Your Umrah Partner'
  description = description || 'Your Umrah Partner'
  thumbnail = thumbnail || ''

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />

        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={thumbnail} />
        <meta property="og:type" content="website" />

        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={description} />
        <meta property="twitter:image" content={thumbnail} />
        <meta property="twitter:card" content="summary_large_image" />

        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      {children}

      {footer !== false && <Footer />}

      <Script src='' />
    </>
  )
}

export default Default