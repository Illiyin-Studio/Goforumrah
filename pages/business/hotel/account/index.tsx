import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import Navbar from "@/components/layout/navbar"
import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import { getSession, signOut } from "next-auth/react"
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


// HERE
const ContentAccount = () => {
    const [phoneCountry, setPhoneCountry] = useState<string>()
    const [phone, setPhone] = useState<string>()
    const defaultPhoneCountry = 'GB';

    const router = useRouter()
    
    const {data, ok, error} = useFetch(`/hotel-account-menu/account-setting/show`, 'POST', {"id_hotel_business": 2}, true)

    // Ambil data id_hotel_business
    const AdminSession = async() => {
        const adminn = await getSession()
        adminn && console.log(adminn)
    }
    AdminSession()

    const [dataSubmit, setDataSubmit] = useState({
        'id_hotel_business': 2,
        'firstname': '',
        'lastname': '',
        'username': '',
        'phone':'',
        'email': ''
    })

    const [validationErrors, setValidationErrors] = useState({
        firstname: '',
        lastname: '',
        username: '',
        email: ''
    });

    if (error) {
        <h1>Error: {error}</h1>
    }
    
    if (ok) {

        const handleSubmit = async (e) => {
            e.preventDefault();
            
            // Validasi firstname
            if (dataSubmit.firstname.trim() !== '') {
                if (!/^[A-Za-z\s]+$/.test(dataSubmit.firstname)) {
                    setValidationErrors((prevState) => ({
                    ...prevState,
                    firstname: 'Firstname should contain only letters and spaces.',
                    }));
                    return;
                }
                if (dataSubmit.firstname.length < 2 || dataSubmit.firstname.length > 25) {
                    setValidationErrors((prevState) => ({
                      ...prevState,
                      firstname: 'Firstname should be between 2 to 25 characters.',
                    }));
                    return;
                }
            }

            // Validasi lastname
            if (dataSubmit.firstname.trim() !== '') {

                if (!/^[A-Za-z\s]+$/.test(dataSubmit.lastname)) {
                    setValidationErrors((prevState) => ({
                    ...prevState,
                    lastname: 'Lastname should contain only letters and spaces.',
                    }));
                    return;
                }
                if (dataSubmit.lastname.length < 2 || dataSubmit.lastname.length > 25) {
                    setValidationErrors((prevState) => ({
                      ...prevState,
                      lastname: 'Lastname should be between 2 to 25 characters.',
                    }));
                    return;
                }
            }



            console.log(dataSubmit)
            
            
            const {ok, error} = await callAPI(`/hotel-account-menu/account-setting/update`, 'POST', dataSubmit, true)
            if (ok) {
                router.push('/business/hotel/account/success')
            }
            if (error == "Username is already used.") {
                setValidationErrors((prevState) => ({
                    ...prevState,
                    username: error,
                }));
            } 
            if (error == "Email is already used.") {
                setValidationErrors((prevState) => ({
                    ...prevState,
                    email: error,
                }));
            }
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
                                    // onChange={(e) => setDataSubmit({ ...dataSubmit, firstname: e.target.value })}
                                    onChange={(e) => {
                                        setDataSubmit({...dataSubmit, firstname: e.target.value})
                                        setValidationErrors((prevState) => ({...prevState, firstname: ''}))
                                    }}
                                />

                                {validationErrors.firstname && <p className="text-danger mt-1">{validationErrors.firstname}</p>}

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
                                    onChange={(e) => {
                                        setDataSubmit({...dataSubmit, lastname: e.target.value})
                                        setValidationErrors((prevState) => ({...prevState, lastname: ''}))
                                    }}
                                />

                                {validationErrors.lastname && <p className="text-danger mt-1">{validationErrors.lastname}</p>}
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
                                    // onChange={(e) => setDataSubmit({ ...dataSubmit, username: e.target.value })}
                                    onChange={(e) => {
                                        setDataSubmit({ ...dataSubmit, username: e.target.value });
                                        setValidationErrors((prevState) => ({ ...prevState, username: '' }));
                                    }}
                                />
                                {validationErrors.username && <p className="text-danger mt-1">{validationErrors.username}</p>}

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
                                    // onChange={(e) => setDataSubmit({ ...dataSubmit, email: e.target.value })}
                                    onChange={(e) => {
                                        setDataSubmit({ ...dataSubmit, email: e.target.value });
                                        setValidationErrors((prevState) => ({ ...prevState, email: '' }));
                                    }}
                                />
                                {validationErrors.email && <p className="text-danger mt-1">{validationErrors.email}</p>}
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

const LinkedDevice = () => {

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

export default LinkedDevice