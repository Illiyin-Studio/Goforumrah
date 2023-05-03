import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image';
import { Icons, Images } from '@/types/enums'
import logoText from '@/assets/images/logo_text_dark.svg';
import SVGIcon from '@/components/elements/icons'


export default function Home() {
  return (
    <div className="coming">
      <ComingSoonHeader />
      <div className="container">
        <ComingSoon />
      </div>
      <ComingSoonFooter />
    </div>
  )
}

const ComingSoonHeader = () => {
  return (
    <div className="coming__header">
      <Image src={logoText} alt="GoForUmrah" height={26} />
    </div>
  )
}

const ComingSoon = () => {
  const [email, setEmail] = useState<string>('')
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    e.stopPropagation()

    if (!email) return
    if (isLoading || isSuccess) return

    try {
      setIsLoading(true)

      const response = await fetch('http://45.77.247.110:2207/api/email-subscriptions/store', {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email
        })
      })

    } catch (error) {
      // Catch the error here
      console.error(error);
    } finally {
      setEmail('')
      setIsLoading(false)
      setIsSuccess(true)
    }
  }

  useEffect(() => {
    if (isSuccess) {
      setTimeout(() => {
        setIsSuccess(!isSuccess)
      }, 2000);
    }
  }, [isSuccess])


  return (
    <div className="coming__content">
      <div className="coming__top">
        <div className="coming__top-icon">
          <SVGIcon src={Icons.SandClock} height={60} width={60} />
        </div>
        <h1>We’re Launching Soon</h1>
        <p className="coming__top-subtitle">Streamlining the Umrah industry through a Tech Platform, revolutionizing a $350B sector.</p>
      </div>
      <form className="coming__form" onSubmit={handleFormSubmit}>
        <div className="coming__form-group">
          <label htmlFor="emailAddress">Email Address</label>
          <input value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.currentTarget.value)} className="coming__form-input" type="email" name="emailAddress" id="emailAddress" placeholder="Enter your email address" />
        </div>
        <button className="btn btn-success">{!isLoading ? 'Subscribe' : 'Please Wait...'}</button>
      </form>
      {isSuccess && (
        <div className="badge text-bg-success py-2 fs-base">Thank you for subscribing! We have received your email.</div>
      )}
    </div>
  )
}

const ComingSoonFooter = () => {
  return (
    <div className="coming__footer">
      <p>© 2023 Goforumrah LLC All rights reserved.</p>
    </div>
  )
}