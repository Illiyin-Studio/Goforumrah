import React, { useState } from 'react'
import { Icons, Images } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import SVGIcon from '@/components/elements/icons'
import BookingSummary from '@/components/pages/booking/book-transfer/summary'
import BannerInfo from '@/components/pages/home/bannerInfo'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { callAPI } from '@/lib/axiosHelper'

interface IProps {
  handleNextStep: () => void
  data?: any
  onDataSubmit: (formData: any) => void // Add this prop for the callback function
}
interface statusProps{
  status: string
}
interface formProps {
  formData: {
    id_customer: number
    id_car_business_fleet: number
    pickup_date_time: any
    dropoff_date_time: any
    title: string
    fullname: string
    country: string
    phone: string
    email: string
    passenger_title: string
    passenger_firstname: string
    passenger_lastname: string
    passenger_nationality: string
    passenger_datebirth: string
    passenger_passport: string
    passenger_issued_date: string
    passenger_issueing_country: string
    passenger_expiry_date: string
    insurance: number
    smoking: number
    personal_request: string
  }
}
interface handleInputChangeProps {
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
interface handleTextareaChangeProps {
  handleTextareaChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void
}
interface handleCheckboxChangeProps {
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
interface handleSpecialRequestChangeProps {
  handleSpecialRequestChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
interface handleSelectChangeProps {
  handleSelectChange: (event: React.ChangeEvent<HTMLSelectElement>) => void
}
interface handlePhoneCodeChangeProps {
  handlePhoneCodeChange: (event: React.ChangeEvent<HTMLSelectElement>) => void
}
interface handlePhoneSelectAndInputProps {
  handlePhoneSelectAndInput: (event: React.ChangeEvent<HTMLInputElement>) => void
}
interface handleCheckboxGuestIdentityChangeProps {
  handleCheckboxGuestIdentityChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
interface AggreementSectionProps {
  agreementChecked: boolean
  handleAgreementChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
interface AggreementCheckedProps {
  agreementChecked: boolean
}
interface handleSubmitProps {
  handleSubmit: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
}
interface selectedPhoneCodeProps {
  selectedPhoneCode: string
}


const BookingDetails = (props: IProps) => {
  const router = useRouter();
  const { data } = props
  const { data: session, status } = useSession()

  const { id : id_car_business_fleet, checkin, checkout} = router.query;
  const queryParams = `id=${id_car_business_fleet}&checkin=${checkin}&checkout=${checkout}`;
  // console.log(queryParams)
  
  const id_customer = (status === 'authenticated' || session) ? Number(session.user.id) : null;
  // console.log(status)

  //Forms
  const [formData, setFormData] = useState({
    id_customer: id_customer,
    id_car_business_fleet: id_car_business_fleet ? Number(id_car_business_fleet) : null,
    pickup_date_time: checkin,
    dropoff_date_time: checkout,
    title: "",
    fullname: "",
    country: "",
    phone: "",
    email: "",
    passenger_title: "",
    passenger_firstname: "",
    passenger_lastname: "",
    passenger_nationality: "",
    passenger_datebirth: "",
    passenger_passport: "",
    passenger_issued_date: "",
    passenger_issueing_country: "",
    passenger_expiry_date: "",
    insurance: 0,
    smoking: 0,
    personal_request: "",
  });

  console.log('Detail Booking', formData);
  
  const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.preventDefault();

    const { status, data, ok, error } = await callAPI('/hotel-booking/store', 'POST', formData, true)
    console.log(status, data, ok, error);
    if (ok) {
      console.log("success api handle submit detail booking store   ", status, data, ok, error);
      // Call the callback function with the formData when the API call is successful
      props.onDataSubmit(data);
    } else {
      console.log("fail to handle submit post api detail booking store   ", status, data, ok, error);
      if (status === 400) {
        // Redirect back to the booking details page with the query parameters
        router.push(`/hotel/detail?${queryParams}`);
      }
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

    console.log('Detail Booking', formData);
  };

  const handleTextareaChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

    console.log('Detail Booking', formData);
  };

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

    console.log('Detail Booking', formData);
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: checked,
    }));

    console.log('Detail Booking', formData);
  };


  // Add a new state for the selected phone code
  const [selectedPhoneCode, setSelectedPhoneCode] = useState<string>('ID');

  // Add a new state for the merged phone number
  const [mergedPhoneNumber, setMergedPhoneNumber] = useState<string>('');

  // Handler for the phone code select
  const handlePhoneCodeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPhoneCode(event.target.value);
  };

  const handlePhoneSelectAndInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    // Update the phone number and country code in formData
    setFormData((prevFormData) => {
      const phone = `${selectedPhoneCode} ${value}`.trim();
      return {
        ...prevFormData,
        phone: phone,
      };
    });
  };
  
  // Add a state for the checkbox
  const [agreementChecked, setAgreementChecked] = useState(false);

  // Handle the checkbox change event
  const handleAgreementChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAgreementChecked(event.target.checked);
  };

  return (
    <div className="container">
      <div className="booking-hotel__wrapper">
        <form action="#" className="booking-hotel__inner">
          <BannerSection />
          <ContactSection status={status} 
            handleInputChange={handleInputChange}
            handleSelectChange={handleSelectChange}
            formData={formData}
            handlePhoneCodeChange={handlePhoneCodeChange} // Pass the handler to the ContactSection
            handlePhoneSelectAndInput={handlePhoneSelectAndInput} // Pass the handler to the ContactSection
            selectedPhoneCode={selectedPhoneCode}
            />
          <PassengerSection />
          <SpecialRequestSection />
          <AggreementSection agreementChecked={agreementChecked} handleAgreementChange={handleAgreementChange} />
          <FooterSection agreementChecked={agreementChecked} handleSubmit={handleSubmit} {...props} />
        </form>
        <BookingSummary data={data} />
      </div>
    </div>
  )
}

const BannerSection = () => {
  const bannerInfo =
  {
    title: '',
    description: 'In response to Coronavirus (COVID-19), additional safety and sanitation measures are in effect at this property.',
    icon: Icons.FaceMask,
    linkText: 'Learn More',
    linkURL: '#'
  }

  return (
    <div className="">
      <BannerInfo {...bannerInfo} />
    </div>
  )
}

const ContactSection = (props : statusProps & formProps & handleInputChangeProps & handleSelectChangeProps & handlePhoneCodeChangeProps & handlePhoneSelectAndInputProps & selectedPhoneCodeProps) => {
  return (
    <div className="booking-hotel__card">
      <p className="booking-hotel__card-title">Contact Details</p>
      <div className="booking-hotel__contact ">
        <div className="booking-hotel__contact-row">
          <div className="booking-hotel__contact-block">
            <label htmlFor="contact-title">Title</label>
            <select name="title" id="contact-title" placeholder="Your title" onChange={props.handleSelectChange}>
              <option value="mr">Mr</option>
              <option value="mrs">Mrs</option>
              <option value="-">-</option>
            </select>
          </div>
          <div className="booking-hotel__contact-block w-100">
            <label htmlFor="contact-name">Full name</label>
            <input type="text" name="contact-name" id="contact-name" placeholder="Enter your full name" />
          </div>
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-country">Country/Region</label>
          <select name="contact-title" id="contact-title" placeholder="Select your country">
            <option value="asia">Asia</option>
            <option value="europe">Europe</option>
            <option value="rusia">Rusia</option>
          </select>
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-phone">Phone Number</label>
          <div className="booking-hotel__contact-combobox">
            <select name="contact-title" id="contact-title" placeholder="Select your country" defaultValue="us">
              <option value="id">+62</option>
              <option value="us">+1</option>
              <option value="arab">+966</option>
            </select>
            <div className="booking-hotel__contact-combobox-separator"></div>
            <input type="number" name="contact-phone" id="contact-phone" placeholder="(888) 888-8888" />
          </div>
        </div>
        <div className="booking-hotel__contact-block">
          <label htmlFor="contact-email">Email Address</label>
          <input type="email" name="contact-email" id="contact-email" placeholder="Enter your email address" />
        </div>
        
        {props?.status === 'unauthenticated' && (
          <div className="booking-hotel__contact-banner">
            <div className="booking-hotel__contact-banner-icon">
              <SVGIcon src={Icons.Lamp} width={20} height={20} />
            </div>
            <p className="booking-hotel__contact-banner-text">Enjoy special discounts & other benefits! <a href="#" className="booking-hotel__contact-banner-link">Log in</a> or <a href="#" className="booking-hotel__contact-banner-link">register</a> now.</p>
          </div>
        )}
      </div>
    </div>
  )
}

const PassengerSection = () => {
  return (
    <div className="booking-hotel__card">
      <p className="booking-hotel__card-title">Passenger Details</p>
      <div className="booking-hotel__guest">
        <div className="booking-hotel__guest-toggle">
          <input type="checkbox" name="same-contact" id="same-contact" />
          <p>Same as contact details</p>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block">
            <label htmlFor="passenger-title">Title</label>
            <select name="passenger-title" id="passenger-title" placeholder="Your title">
              <option value="owner">Owner</option>
              <option value="manager">Manager</option>
              <option value="member">Member</option>
            </select>
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-first-name">First name</label>
            <input type="text" name="passenger-first-name" id="passenger-first-name" placeholder="Enter your first name" />
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-last-name">Last name</label>
            <input type="text" name="passenger-last-name" id="passenger-last-name" placeholder="Enter your last name" />
          </div>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-nationality">Nationality</label>
            <select name="passenger-nationality" id="passenger-nationality" placeholder="Your title">
              <option value="Afghanistan">Afghanistan</option>
              <option value="Albania">Albania</option>
              <option value="Algeria">Algeria</option>
            </select>
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-birth">Date of birth</label>
            <input type="text" name="passenger-birth" id="passenger-birth" placeholder="MM / DD / YYYY" />
          </div>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-passport">Passport No.</label>
            <input type="text" name="passenger-passport" id="passenger-passport" placeholder="Enter your passport number" />
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-passport-date">Issued date</label>
            <input type="text" name="passenger-passport-date" id="passenger-passport-date" placeholder="MM / DD / YYYY" />
          </div>
        </div>
        <div className="booking-hotel__guest-row">
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-country">Issueing Country</label>
            <select name="passenger-country" id="passenger-country" placeholder="Your title">
              <option value="Afghanistan">Afghanistan</option>
              <option value="Albania">Albania</option>
              <option value="Algeria">Algeria</option>
            </select>
          </div>
          <div className="booking-hotel__guest-block w-100">
            <label htmlFor="passenger-expiry-date">Expiry date</label>
            <input type="text" name="passenger-expiry-date" id="passenger-expiry-date" placeholder="MM / DD / YYYY" />
          </div>
        </div>
      </div>
    </div>
  )
}

const SpecialRequestSection = () => {
  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__card-header">
        <a className="booking-hotel__card-header-toggle" data-bs-toggle="collapse" href="#SepecialRequestSection" role="button" aria-expanded="false" aria-controls="SepecialRequestSection">
          <p>Special Request <span className="booking-hotel__card-header-toggle--optional">(optional)</span></p>
          <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
        </a>
        <div className="booking-hotel__card-header-desc">Have any requests to make your stay more comfortable? Ask here! The requests are subject to availability and might cause additional charges.</div>
      </div>
      <div className="booking-hotel__special collapse" id="SepecialRequestSection">
        <div className="booking-hotel__special-question">
          <p className="booking-hotel__special-question-title">Are you sure you don't want Full Protection Insurance for $40? </p>
          <div className="booking-hotel__special-question-row">
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="protection-insurance" id="with-protection-insurance" className="form-check-input" defaultChecked />
              <label htmlFor="with-protection-insurance">Yes</label>
            </div>
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="protection-insurance" id="without-protection-insurance" className="form-check-input" />
              <label htmlFor="without-protection-insurance">No</label>
            </div>
          </div>
        </div>
        <div className="booking-hotel__special-question">
          <p className="booking-hotel__special-question-title">Do you have a smoking preference?</p>
          <div className="booking-hotel__special-question-row">
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="special-smoking" id="special-nosmoking" className="form-check-input" defaultChecked />
              <label htmlFor="special-nosmoking">Non-smoking</label>
            </div>
            <div className="booking-hotel__special-question-block form-check">
              <input type="radio" name="special-smoking" id="special-smoking" className="form-check-input" />
              <label htmlFor="special-smoking">Smoking</label>
            </div>
          </div>
        </div>
        <div className="booking-hotel__special-separator"></div>
        <a className="booking-hotel__special-toggle" data-bs-toggle="collapse" href="#MoreRequestSection" role="button" aria-expanded="false" aria-controls="MoreRequestSection">
          Hide more requests
          <SVGIcon src={Icons.ArrowDown} width={20} height={20} />
        </a>
        <div className="booking-hotel__special-inner collapse" id="MoreRequestSection">          
          <div className="booking-hotel__special-question">
            <p className="booking-hotel__special-question-title">Any personal requests? Let us know in English or Arabic</p>
            <textarea name="text-request" id="text-request" className="form-control" rows={5} placeholder="Write your request here.."></textarea>
          </div>
        </div>
      </div>
    </div>
  )
}

const AggreementSection = (props: AggreementSectionProps) => {
  return (
    <div className="booking-hotel__aggreement form-check">
    <input type="checkbox" name="privacy-policy-tos" className="form-check-input" checked={props.agreementChecked} onChange={props.handleAgreementChange}
    />
      <p>By clicking the button below, you have agreed to our <a href="#" className="booking-hotel__aggreement-link">Privacy Policy</a> and <a href="#" className="booking-hotel__aggreement-link">Terms & Conditions.</a></p>
    </div>
  )
}

const FooterSection = (props: IProps & AggreementCheckedProps & handleSubmitProps) => {
  const {data : dataCarBooking} = props
  const { data, status } = useSession()

  const isAuthenticated = status !== 'loading' && status === 'authenticated' && data.user.role === 'customer'
  const isNotAuthenticated = status !== 'loading' && !(status === 'authenticated' && data.user.role === 'customer')

  return (
    <div className="booking-hotel__card">
      <div className="booking-hotel__footer">
        <div className="booking-hotel__footer-total">
          <p>Total :</p>
          <div className="booking-hotel__footer-price">
            <h5>$ {dataCarBooking?.book_details?.total_price}</h5>
            <a href="#" className="booking-hotel__footer-details">See pricing details</a>
          </div>
        </div>
        {isAuthenticated && (
          <button
            onClick={(event) => {
              // Call the handleSubmit function from props
              props.handleSubmit(event);
            }} type="button" className={`btn btn-lg btn-success ${!props.agreementChecked ? 'disabled' : ''}`}
            disabled={!props.agreementChecked}>Continue to Payment</button>
        )}
        {isNotAuthenticated && (
          <button type="button" className={`btn btn-lg btn-success ${!props.agreementChecked ? 'disabled' : ''}`}
            disabled={!props.agreementChecked} data-bs-toggle="modal" data-bs-target="#auth-modal">Continue to Payment</button>
        )}
      </div>
    </div>
  )
}

export default BookingDetails