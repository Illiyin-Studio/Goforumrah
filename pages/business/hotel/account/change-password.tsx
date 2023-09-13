import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { callAPI } from "@/lib/axiosHelper"


const SidebarMenus = [
  {
    id: 1,
    URL:
      "/business/hotel/account",
    name: "Account Setting",
    icon: Icons.User,
  },
  {
    id: 2,
    URL:
      "/business/hotel/account/business",
    name: "Business Setting",
    icon: Icons.Store,
  },
  {
    id: 3,
    name: "Change Password",
    URL:
      "/business/hotel/account/change-password",
    icon: Icons.Lock,
  },
  {
    id: 4,
    name: "Linked Device",
    URL:
      "/business/hotel/account/linked-device",
    icon: Icons.MonitorOutline,
  },
];

const SidebarMenu = (settings) => {
  const { pathname } = useRouter()
  return (
    <div className="admin-business-settings__menu-list">
      <Link href={`${settings.URL}`} className={`admin-business-settings__menu-item ${pathname === settings.URL ? 'active' : ''}`}>
        <SVGIcon className="admin-business-settings__menu-item--icon" src={`${settings.icon}`} width={20} height={20} />
        <p className="admin-business-settings__menu-desc">{settings.name}</p>
        <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
      </Link>
    </div>
  )
}

const SidebarSettings = () => {
  const { pathname } = useRouter()
  return (
    <div className="admin-business-settings__menu">
      <div className="admin-business-settings__menu-list">
        {SidebarMenus.map(SidebarMenu)}
        <a type="button" onClick={() => signOut({ redirect: true, callbackUrl: '/business/hotel/login' })} className="admin-business-settings__menu-item">
          <SVGIcon className="admin-business-settings__menu-item--icon" src={Icons.Logout} width={20} height={20} />
          <p className="admin-business-settings__menu-desc">Logout</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-business-settings__menu-item--arrow" />
        </a>
      </div>
    </div>
  )
}


const ContentChangePassword = () => {

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [validationErrors, setValidationErrors] = useState({
    isLengthValid: false,
    upperCase: false,
    lowerCase: false,
    // number: false
  })

  const resetValidation = () => {
    setValidationErrors({
      isLengthValid: false,
      upperCase: false,
      lowerCase: false,
    });
  };

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value);
    resetValidation();
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(newPassword, confirmPassword)

    if (newPassword.length >= 8) {
      setValidationErrors((prevState) => ({
        ...prevState,
        isLengthValid: true,
      }));
    }
    if (/[A-Z]/.test(newPassword)) {
      setValidationErrors((prevState) => ({
        ...prevState,
        upperCase: true,
      }));
    }
    if (
      /[a-z]/.test(newPassword) &&
      newPassword.split('').filter((char) => /[a-z]/.test(char)).length >= 8
    ) {
      setValidationErrors((prevState) => ({
        ...prevState,
        lowerCase: true,
      }));
    }
    if (newPassword !== confirmPassword) {
      alert("New password confirmation does not match")
      return
    }

    // const {ok, error} = await callAPI(`/hotel-account-menu/account-setting/update`, 'POST', {"id_hotel_business": 2,'password': newPassword}, true)
    // if (ok) {
    //   alert("Success")
    // }
    // if (error) {
    //   console.log(error)
    // }
    
  }

  return (
    <form onSubmit={handleSubmit} className="admin-menu-settings__content">
      <div className="admin-change-password__content-top">
        <div className="admin-change-password__content-require">
          <p className="admin-change-password__content-require-desc">Password must contain:</p>
          <div className="admin-change-password__content-require-wrapper">
            <div className="admin-change-password__content-require-item">
              {validationErrors.isLengthValid ? (
                <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              ) : (
                <SVGIcon src={Icons.Cancel} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              )}
              
              <p>At least 8 character</p>
            </div>
            <div className="admin-change-password__content-require-item">
              {validationErrors.upperCase ? (
                <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              ):(
                <SVGIcon src={Icons.Cancel} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              )}
              <p>At least 1 Uppercase Letter</p>
            </div>
            <div className="admin-change-password__content-require-item">
              {validationErrors.lowerCase ? (
                <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              ):(
                <SVGIcon src={Icons.Cancel} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              )}
              <p>At least 8 Lowercase Letter</p>
            </div>
            <div className="admin-change-password__content-require-item">
              <SVGIcon src={Icons.Check} width={20} height={20} className="admin-change-password__content-require-item--icon" />
              <p>At least 1 Number</p>
            </div>
          </div>
        </div>
        <div className="booking-tour__contact w-100">     
          <div className="booking-tour__contact-block w-100">
            <label htmlFor="contact-name">New Password</label>
            <input
              type="password" 
              name="contact-name" 
              id="contact-name" 
              placeholder="Enter your current password" 
              value={newPassword}
              onChange={handleNewPasswordChange}
            />
          </div>
          <div className="booking-tour__contact-block w-100">
            <label htmlFor="contact-name">Confirm new password</label>
            <input 
              type="password" 
              name="contact-name" 
              id="contact-name" 
              placeholder="Confirm new password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="admin-change-password__content-bottom">
        {/* <Link href="/business/hotel/account/success" type="button" className="btn btn-lg btn-password btn-success">Save</Link> */}
        <button type="submit" className="btn btn-lg btn-password btn-success">Save</button>
      </div>
    </form >
  )
}

export default function ChangePassword() {
  return (
    <Layout>
      <InnerLayout>
        <div className="container-menusettings container">
          <div className="admin-settings__wrapper">
            <SidebarSettings />
            <ContentChangePassword />
          </div>
        </div>
      </InnerLayout>
    </Layout>
  )
}
