import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { callAPI } from '@/lib/axiosHelper'
import Link from 'next/link'
import { Icons, Images } from '@/types/enums'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import { BlurPlaceholderImage } from "@/components/elements/images"
import SVGIcon from '@/components/elements/icons'
import ManageCardList from '@/components/pages/manage/manageCard'
import airlineEmiratesAirways from '@/assets/images/airline_partner_emirates.png'
import sheratonHotel from '@/assets/images/hotel_details_imagery_1.png'

type WizardStep = 'reason' | 'confirm'

interface personalAndHotelDataProps {
  personalAndHotelData: any;
}


interface IProps {
  handleNextStep: () => void
  personalAndHotelData: any;
}

export default function Home() {
  const [activeStep, setActiveStep] = useState<WizardStep>('reason')
  const { data: session, status } = useSession()
  const router = useRouter()
  const id_hotel_booking  = router.query?.id_booking;
  const id_customer = session?.user.id;
  console.log("id_hotel_booking : ", id_hotel_booking)
  console.log("id_customer : ", id_customer)
  
  //Retrive Data from API
  const [personalData, setPersonalData] = useState(null);
  const [personalLoading, setPersonalLoading] = useState(true);
  const [personalError, setPersonalError] = useState(null);
  const [hotelData, setHotelData] = useState(null);
  const [hotelLoading, setHotelLoading] = useState(true);
  const [hotelError, setHotelError] = useState(null);
  
  // Define a state to hold the merged data
  const [personalAndHotelData, setPersonalAndHotelData] = useState(null);
  
  useEffect(() => {
    if(!id_customer || !id_hotel_booking) return
    const fetchPersonalData = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/customer/personal/show','POST',{ id_customer: id_customer },true);
        setPersonalData(data);
        setPersonalLoading(false);
      } catch (error) {
        setPersonalError(error);
        setPersonalLoading(false);
      }
    };

    const fetchHotelData = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/hotel-booking/detail','POST',{ id_hotel_booking: id_hotel_booking },true);
        setHotelData(data);
        setHotelLoading(false);
      } catch (error) {
        setHotelError(error);
        setHotelLoading(false);
      }
    };

    fetchPersonalData();
    fetchHotelData();
  }, [id_customer, id_hotel_booking]);

  // Combine personalData and hotelData when both are available
  useEffect(() => {
    if (personalData && hotelData) {
      const mergedData = {
        personalData: personalData,
        hotelData: hotelData
      };
      setPersonalAndHotelData(mergedData);
    }
  }, [personalData, hotelData]);

  if (personalLoading || hotelLoading) {
    return <div>Loading...</div>;
  }

  if (personalError || hotelError) {
    return <div>Error Fetching Data</div>;
  }
  
  const handleNextStep = () => {
    const nextSteps = {
      'reason': 'confirm'
    }

    const nextStep = nextSteps[activeStep]

    if (!nextStep) return

    setActiveStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handlePreviousStep = () => {
    const previousSteps = {
      'confirm': 'reason'
    }

    const previousStep = previousSteps[activeStep]

    if (!previousStep) return

    setActiveStep(previousStep)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <>
      <Layout>
        <Navbar showCurrency={true} />
        <main className="search-hotel">
          <BookingHeader personalAndHotelData={personalAndHotelData} />
          <div className="container">
            <BreadCrumb personalAndHotelData={personalAndHotelData} activeStep={activeStep} />
            <div className="search-hotel__wrapper">
              <MenuBar personalAndHotelData={personalAndHotelData}/>
              <div className="cancelation__list">                
                {activeStep === 'reason' && <Reason personalAndHotelData={personalAndHotelData} handleNextStep={handleNextStep}/>}       
                {activeStep === 'confirm' && <Confirm personalAndHotelData={personalAndHotelData} handleNextStep={handleNextStep}/>}       
              </div>
            </div>
          </div>
        </main>
        <Footer />  
        {activeStep === 'confirm' && <ConfirmModal personalAndHotelData={personalAndHotelData} handleNextStep={handleNextStep}/>}  
      </Layout>
    </>
  )
}

const BookingHeader = (props : personalAndHotelDataProps) => {
  const personalData = props.personalAndHotelData?.personalData;
  const hotelData = props.personalAndHotelData?.hotelData;
  return (
    <div className="booking-hotel__header">
      <div className="container">
        <div className="booking-hotel__header-wrapper">
          <Link href={`/user/booking/hotel/cancellation?id_booking=${hotelData?.id_hotel_booking}`} className="booking-hotel__header-title">
            <div className="booking-hotel__header-title-button">
              <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
            </div>
            <h4>Cancel Booking</h4>
          </Link>
        </div>
      </div>
    </div>
  )
}

const BreadCrumb = (props: personalAndHotelDataProps & { activeStep: WizardStep }) => {
  const personalData = props.personalAndHotelData?.personalData;
  const hotelData = props.personalAndHotelData?.hotelData;

  return (
    <div className="cancelation__breadcrumb">
      <Link className="cancelation__breadcrumb--link" href="#">
        My Booking
      </Link>
      <p>/</p>
      <Link className="cancelation__breadcrumb--link" href="#">
        {hotelData?.hotel.property_name}
      </Link>
      <p>/</p>
      {props.activeStep === 'reason' && (
        <p className="cancelation__breadcrumb--current">Cancel booking</p>
      )}
      {props.activeStep === 'confirm' && (
        <>
          <Link className="cancelation__breadcrumb--link" href="#">
          Cancel booking
          </Link>
          <p>/</p>
          <p className="cancelation__breadcrumb--current">Confirm cancellation</p>
        </>
      )}
    </div>
  );
};


const MenuBar = (props : personalAndHotelDataProps) => {
  console.log("personalAndHotelData : ", props)
  const personalData = props.personalAndHotelData?.personalData;
  const hotelData = props.personalAndHotelData?.hotelData;
  return (
    <div className="manage__menu">
      <div className="manage__menu-profile">
        <div className="manage__menu-avatar">
          <SVGIcon src={Icons.User} width={20} height={20} />
        </div>
        <div className="manage__menu-text">
          <p className="manage__menu-text-name">{personalData?.fullname}</p>
          <p className="manage__menu-text-email">{personalData?.email}</p>
        </div>
      </div>
      <div className="manage__menu-list">
        <Link href="#" className="manage__menu-item">
          <SVGIcon src={Icons.User} width={20} height={20} />
          <p>My account</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage__menu-item active">
          <SVGIcon src={Icons.Box} width={20} height={20} />
          <p>My booking</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage__menu-item">
          <SVGIcon src={Icons.StarOutline} width={20} height={20} />
          <p>My review</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage__menu-item">
          <SVGIcon src={Icons.Setting} width={20} height={20} />
          <p>Account setting</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage__menu-item">
          <SVGIcon src={Icons.Help} width={20} height={20} />
          <p>My review</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
        <Link href="#" className="manage__menu-item">
          <SVGIcon src={Icons.Logout} width={20} height={20} />
          <p>Logout</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="manage__menu-item--arrow" />
        </Link>
      </div>
    </div>
  )
}

const Reason = ( props : IProps ) => {
  const personalData = props.personalAndHotelData?.personalData;
  const hotelData = props.personalAndHotelData?.hotelData;
  return(
    <>
      <form action="#" className="cancelation__card cancelation__reason">
        <div className="cancelation__card-header">
          <h5>Reason for cancelling</h5>
          <p className="cancelation__card-subtitle">We can find alternative solution if you need to make changes to your booking</p>
        </div>
        <div>
          <label className="cancelation__reason-option form-check" htmlFor="cancelReasonFlight">
            <p className="form-check-label">Airlines changing flight schedules</p>
            <input type="radio" name="cancelReason" id="cancelReasonFlight" className="form-check-input cancelation__reason-input" defaultChecked />
          </label>
          <label className="cancelation__reason-option form-check" htmlFor="cancelReasonVirus">
            <p className="form-check-label">Due to the Corona virus pandemic</p>
            <input type="radio" name="cancelReason" id="cancelReasonVirus" className="form-check-input cancelation__reason-input" />
          </label>
          <label className="cancelation__reason-option form-check" htmlFor="cancelReasonAccidental">
            <p className="form-check-label">Accidentally placed an order</p>
            <input type="radio" name="cancelReason" id="cancelReasonAccidental" className="form-check-input cancelation__reason-input" />
          </label>
          <label className="cancelation__reason-option form-check" htmlFor="cancelReasonDate">
            <p className="form-check-label">Wrong date</p>
            <input type="radio" name="cancelReason" id="cancelReasonDate" className="form-check-input cancelation__reason-input" />
          </label>
          <label className="cancelation__reason-option form-check" htmlFor="cancelReasonPersonal">
            <p className="form-check-label">Personal reasons</p>
            <input type="radio" name="cancelReason" id="cancelReasonPersonal" className="form-check-input cancelation__reason-input" />
          </label>
        </div>
        <div className="cancelation__card-footer">
          <Link href={`/user/booking/hotel/cancellation?id_booking=${hotelData?.id_hotel_booking}`} className="btn btn-lg btn-outline-success">Keep this booking</Link>
          <button onClick={props.handleNextStep} className="btn btn-lg btn-success">Continue</button>
        </div>
      </form>
    </>
  )
}


const Confirm = ( props : IProps ) => {
  const personalData = props.personalAndHotelData?.personalData;
  const hotelData = props.personalAndHotelData?.hotelData;
  return(
    <>
      <form action="#" className="cancelation__card cancelation__reason">
        <div className="cancelation__card-header">
          <h5>Confirm cancellation</h5>
          <p className="cancelation__card-subtitle">You are about to cancel your entire booking . Please review the details belom before cancelling</p>
        </div>
        <div className="cancelation__confirm-preview">
          <p className="cancelation__confirm-title">Hotel preview</p>
          <div className="cancelation__confirm-wrapper">
            <div className="cancelation__confirm-preview-image cancelation__confirm-preview-image--hotel">
              <BlurPlaceholderImage  src={hotelData?.hotel?.hotel_photo[0]?.photo} alt="Flight Logo" width={92} height={92} />
            </div>
            <div className="cancelation__confirm-preview-text">
              <p className="cancelation__confirm-preview-name">{hotelData?.hotel?.property_name}</p>
              <p className="cancelation__confirm-preview-detail">{hotelData?.hotel_layout?.room_type}</p>
              <div className="cancelation__confirm-preview-information">
                <div className="cancelation__confirm-preview-information">
                  <SVGIcon src={Icons.Sun} width={20} height={20} />
                  <p>{Math.ceil(Number(new Date(hotelData?.checkout)) - Number(new Date(hotelData?.checkin))) / (1000 * 60 * 60 * 24)} Day</p>
                </div>
                <div className="cancelation__confirm-preview-dot"></div>
                <div className="cancelation__confirm-preview-information">
                  <SVGIcon src={Icons.Users} width={20} height={20} />
                  <p>{hotelData?.hotel_layout?.guest_count} guest</p>
                </div>
              </div>
            </div>
            <button className="cancelation__confirm-preview-button">Free cancellation</button>            
          </div>
        </div>
        <div className="cancelation__confirm-bill cancelation__confirm-bill--text">
          <p>Your booking</p>
          <p>$ {hotelData?.hotel_layout?.price}</p>
        </div>
        <div className="cancelation__confirm-bill cancelation__confirm-bill--text">
          <p>Cancellation fee</p>
          <p>$ 0</p>
        </div>
        <div className="cancelation__confirm-bill cancelation__confirm-bill--bold">
          <p>You will be charged</p>
          <p>$ 0</p>
        </div>
        <div className="cancelation__card-footer">
          <button type='button' className="btn btn-lg btn-success" data-bs-toggle="modal" data-bs-target="#confirmationModal">Continue</button>
        </div>
      </form>
    </>
  )
}
const ConfirmModal = ( props : IProps ) => {
  const personalData = props.personalAndHotelData?.personalData;
  const hotelData = props.personalAndHotelData?.hotelData;
  return(
    <>
      <div className="modal fade" id="confirmationModal" tabIndex={-1} aria-labelledby="confirmationModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal">
          <div className="modal-content cancelation__modal-body">
            <div className="cancelation__modal-content">
              <div className="cancelation__modal-image">
                <SVGIcon src={Icons.CircleCancel} width={48} height={48} />
              </div>
              <div className="cancelation__modal-text">
                <h3>Do you want to proceed with the cancellation ?</h3>
                <p className="cancelation__modal-desc">Once a request has been submitted, you cannot change or add it again</p>
              </div>
            </div>
            <div className="cancelation__modal-footer">
              <button data-bs-dismiss="modal" className="btn btn-lg btn-outline-secondary cancelation__modal-button">Cancel</button>
              <a type='button' href={`/user/booking/hotel/cancellation/done?id_booking=${hotelData?.id_hotel_booking}`}  className="btn btn-lg btn-success cancelation__modal-button" data-bs-dismiss="modal">Request to cancel</a>
            </div>            
          </div>
        </div>
      </div>
    </>
  )
}