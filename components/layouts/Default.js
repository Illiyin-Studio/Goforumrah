import Head from 'next/head'
import React from 'react'
import HeadTags from '../modules/HeadTags'
import Navbar from '../modules/Navbar'
import Footer from '../modules/Footer'

const Default = (props) => {
  let { children, footer } = props

  return (
    <>
      <Head>
        <HeadTags {...props} />
      </Head>
      <Navbar />
      {children}
      {footer !== false && <Footer />}
    </>
  )
}

export default Default