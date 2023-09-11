import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input'
import { CountryCode } from 'libphonenumber-js/types'
import countryLabels from 'react-phone-number-input/locale/en.json'
import PhoneInput from 'react-phone-number-input/input'
import useFetch from "@/hooks/useFetch"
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



const ContentAccount = () => {
    const [phoneCountry, setPhoneCountry] = useState<string>()
    const [phone, setPhone] = useState<string>()
    const defaultPhoneCountry = 'GB';

    const router = useRouter()

    const {data, ok, error} = useFetch(`/hotel-account-menu/account-setting/show`, 'POST', {"id_hotel_business": 2}, true)

    const [dataSubmit, setDataSubmit] = useState({
        'id_hotel_business': 2,
        'firstname': '',
        'lastname': '',
        'username': '',
        'phone':'',
        'email': ''
    })

    if (ok) {

        const handleSubmit = async (e) => {
            e.preventDefault();
            console.log(dataSubmit)
            console.log(phoneCountry)
            
            // const {ok, error} = await callAPI(`/hotel-account-menu/account-setting/update`, 'POST', dataSubmit, true)
            // if (ok) {
            //     router.push('/business/hotel/account/success')
            // }
            // if (error) {
            //     console.log(error)
            // }
        }
        return (
            <div className="admin-menu-settings__content">
                <div className="admin-account">
                    <form onSubmit={handleSubmit} className="admin-account__content-form col-xl-12 col-lg-8 col-md-8 col-sm-12">
                        <div className='goform-group row'>
                            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 admin-account__content-label'>
                                <label htmlFor="addressLine" className="form-label goform-label">First Name</label>
                                <input 
                                    type="text" 
                                    placeholder={data.firstname}
                                    className="form-control goform-input goform-input--active"
                                    id="addressLine"
                                    aria-describedby="addressLineHelp"
                                    value={dataSubmit.firstname}
                                    onChange={(e) => setDataSubmit({ ...dataSubmit, firstname: e.target.value })}
                                />
                            </div>
                            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 admin-account__content-label'>
                                <label htmlFor="city" className="form-label goform-label">Last Name</label>
                                <input 
                                    type="text" 
                                    placeholder={data.lastname}
                                    className="form-control goform-input goform-input--active" 
                                    id="city" 
                                    aria-describedby="cityHelp"
                                    value={dataSubmit.lastname}
                                    onChange={(e) => setDataSubmit({ ...dataSubmit, lastname: e.target.value })}
                                />
                            </div>
                            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 admin-account__content-label'>
                                <label htmlFor="Passcode" className="form-label goform-label">Username</label>
                                <input 
                                    type="text" 
                                    placeholder={data.username}
                                    className="form-control goform-input goform-input--active" 
                                    id="passcode" 
                                    aria-describedby="passcodeHelp"
                                    value={dataSubmit.username}
                                    onChange={(e) => setDataSubmit({ ...dataSubmit, username: e.target.value })}
                                />
                            </div>


                            <div className='col-xl-6 col-lg-6 col-md-6 col-sm-6 admin-account__content-label'>
                                <label htmlFor="Passcode" className="form-label goform-label">Phone Number</label>
                                <div className="PhoneInput form-control-wrapper">
                                    <div className={`form-control-field`}>
                                        <div className="PhoneInputCountry">
                                            <select
                                                value={phoneCountry}
                                                onChange={e => setPhoneCountry(e.target.value || null)}
                                                name="phone-code">
                                                {getCountries().map((country) => (
                                                    <option key={country} value={country}>
                                                        {countryLabels[country]} +{getCountryCallingCode(country)}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className={`PhoneInputSelectedValue ${phoneCountry ? 'HasValue' : ''}`}>+{getCountryCallingCode((phoneCountry || defaultPhoneCountry) as CountryCode)}</div>
                                        </div>
                                        <PhoneInput
                                            international={true} 
                                            country={(phoneCountry || defaultPhoneCountry) as CountryCode} 
                                            value={phone} 
                                            onChange={(value) => {
                                                setPhone(value)
                                                setDataSubmit({...dataSubmit, phone: value})
                                            }} 
                                            placeholder="(888) 888-8888" 
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className='col-xl-12 col-lg-5 col-md-5 col-sm-5'>
                                <label htmlFor="locationName" className="form-label goform-label">Email address</label>
                                <input 
                                    type="text" 
                                    placeholder={data.email}
                                    className="form-control goform-input goform-input--active" 
                                    id="locationName" 
                                    aria-describedby="locationNameHelp" 
                                    value={dataSubmit.email}
                                    onChange={(e) => setDataSubmit({ ...dataSubmit, email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="admin-change-password__content-bottom">
                            <button 
                                // href="/business/hotel/account/success" 
                                type="submit" 
                                className="btn btn-lg btn-password btn-success"
                            >
                                Save
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )
    }
}

export default function LinkedDevice() {
    return (
        <Layout>
            <InnerLayout>
                <div className="container container-menusettings">
                    <div className="admin-settings__wrapper">
                        <SidebarSettings />
                        <ContentAccount />
                    </div>
                </div>
            </InnerLayout>
        </Layout>
    )
}