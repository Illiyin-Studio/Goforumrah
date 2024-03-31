import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import AgentNavbar from "@/components/layout/agentNavbar"
import Link from "next/link"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons, Images } from "@/types/enums"
import { BlurPlaceholderImage } from "@/components/elements/images"
import hotelMapLocation from '@/assets/images/sidemenu_maps.png'
import iconCheck from "assets/images/icon_check_soft.svg";
import iconSuspended from "assets/images/icon_suspended_soft.svg";
import iconCancel from "assets/images/icon_cancel_soft.svg";
import { callAPI } from "@/lib/axiosHelper"
import LoadingOverlay from "@/components/loadingOverlay"
import moment from "moment"


const AgentCarDetail = (props) => {
    const [isComplete, setIsComplete] = useState<boolean>(false);
    const [isSuspended, setIsSuspended] = useState<boolean>(false);
    const [isCanceled, setIsCanceled] = useState<boolean>(false);

    const [bookingDetailData, setBookingDetailData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);

    console.log('bookingDetailData:', bookingDetailData);

    const router = useRouter()
    const idCarBooking = router.query?.id

    useEffect(() => {
        const getBookingDetail = async () => {
            try {
                const bookingDetailsResponse = await callAPI(
                    '/agent-report/detail',
                    'POST',
                    { id_booking: idCarBooking, booking_type: 3 },
                    true
                )

                if (bookingDetailsResponse.ok && bookingDetailsResponse.data) {
                    setBookingDetailData(bookingDetailsResponse.data)
                    const data = bookingDetailsResponse.data

                    if (data.status === 6) {
                        setIsComplete(true);
                    } else if (data.status === 5) {
                        setIsSuspended(true);
                    } else if (data.status === 4) {
                        setIsCanceled(true);
                    }
                }
            } catch (error) {
                console.error('Error fetching booking details:', error)
            } finally {
                setLoading(false)
            }
        }

        if (idCarBooking) {
            getBookingDetail()
        }

    }, [idCarBooking])

    if (loading) {
        return <LoadingOverlay />
    }

    return (
        <Layout>
            <AgentNavbar />
            <div className="agent-booking">
                <div className="container">
                    <Breadcrumb />
                    <BookingHeader headerData={bookingDetailData} />
                    {isComplete && <BannerComplete />}
                    {isSuspended && <BannerSuspended />}
                    {isCanceled && <BannerCanceled />}
                    <BookingContent
                        contentData={bookingDetailData}
                        isCompleted={isComplete}
                        isCancelled={isCanceled}
                    />
                </div>
            </div>
            <BookingOffCanvas />
            <ConfirmModal />
            <PopupCancel
                handleCanceled={() => {
                    setIsCanceled(true);
                    setIsSuspended(false);
                    setIsComplete(false);
                }}
            />
        </Layout>
    )
}

interface BookingCancelledProps {
    isStatusCancelled?: boolean,
    isStatusCompleted?: boolean
}

const Breadcrumb = () => {
    return (
        <div className="hotel-details__header-breadcrumb">
            <Link className="hotel-details__header-breadcrumb--link" href="/agent/report">Report</Link>
            <p>/</p>
            <p className="hotel-details__header-breadcrumb--current">Car Booking Detail</p>
        </div>
    )
}

const BookingHeader = ({ headerData }) => {
    return (
        <div className="agent-booking__summary">
            <div className="agent-booking__summary-header">
                <h4>Customer</h4>
            </div>
            <div className="agent-booking__summary-list">
                <div className="admin-booking-car-details__summary-content-rounded me-5">
                    <BlurPlaceholderImage className="img" src={headerData?.customer?.profile_photo || Images.Placeholder} alt="Profile Photo" width={64} height={64} />
                </div>
                <div className="agent-booking__summary-list-item">
                    <p className="agent-booking__summary-list-label">Guest name</p>
                    <p className="agent-booking__summary-list-text">{headerData?.customer?.fullname}</p>
                </div>
                <div className="agent-booking__summary-list-item">
                    <p className="agent-booking__summary-list-label">Email</p>
                    <p className="agent-booking__summary-list-text">{headerData?.customer?.email}</p>
                </div>
                <div className="agent-booking__summary-list-item">
                    <p className="agent-booking__summary-list-label">Phone Number</p>
                    <p className="agent-booking__summary-list-text">{headerData?.customer?.phone}</p>
                </div>
            </div>
            <div className="admin-booking-car-details__separator"></div>
            <div className="agent-booking__summary-header">
                <h4>Business Car</h4>
            </div>
            <div className="agent-booking__summary-list">
                <div className="admin-booking-car-details__summary-content-rounded me-5">
                    <BlurPlaceholderImage className="img" src={headerData?.car_business?.profile_icon || Images.Placeholder} alt="business profile" width={64} height={64} />
                </div>
                <div className="agent-booking__summary-list-item">
                    <p className="agent-booking__summary-list-label">Company Name</p>
                    <p className="agent-booking__summary-list-text">{headerData?.car_business?.company_name}</p>
                </div>
                <div className="agent-booking__summary-list-item">
                    <p className="agent-booking__summary-list-label">Email</p>
                    <p className="agent-booking__summary-list-text">{headerData?.car_business?.email}</p>
                </div>
                <div className="agent-booking__summary-list-item">
                    <p className="agent-booking__summary-list-label">Phone Number</p>
                    <p className="agent-booking__summary-list-text">{headerData?.car_business?.phone}</p>
                </div>
            </div>
        </div>
    )
}
const BookingContent = ({ contentData, isCompleted, isCancelled }) => {

    const router = useRouter()

    const handleCancel = () => {
        router.push(`/agent/report/car/cancellation/${contentData?.id_car_booking}`)
    }

    return (
        <div className="agent-booking__content">
            <div className="agent-booking__wrapper">
                <div className="admin-booking-car-details__content">
                    <div className="admin-booking-car-details__content-top">
                        <img className="admin-booking-car-details__content-top-image" src={contentData?.photo || Images.Placeholder} alt="Review Image" width={191} height={160} />
                        <div className="admin-booking-car-details__content-top-wrapper">
                            <div className="admin-booking-car-details__content-top-header">
                                <div className="admin-booking-car-details__content-top-header-value">
                                    <p className="admin-booking-car-details__content-top-header-value--number">#{contentData?.id_car_booking}</p>
                                    <h5 className="admin-booking-car-details__content-top-header-value--name">{contentData?.car_brand} {contentData?.model} {contentData?.edition}</h5>
                                    <p className="admin-booking-car-details__content-top-header-value--type">{contentData?.car_brand}</p>
                                </div>
                            </div>
                            <div className="admin-booking-car-details__content-top-desc">
                                <div className="admin-booking-car-details__content-top-desc-item">
                                    <p className="admin-booking-car-details__content-top-desc-item">Duration</p>
                                    <div className="admin-booking-car-details__content-top-desc-info">
                                        <SVGIcon src={Icons.CircleTime} width={20} height={20} />
                                        <p className="admin-booking-car-details__content-top-desc-info">{contentData?.total_day_for_rent} day</p>
                                    </div>
                                </div>
                                <div className="admin-booking-car-details__content-top-desc-item">
                                    <p className="admin-booking-car-details__content-top-desc-item">Car Specs</p>
                                    <div className="admin-booking-car-details__content-top-desc-info">
                                        <SVGIcon src={Icons.Users} width={20} height={20} />
                                        <p className="admin-booking-car-details__content-top-desc-info">{contentData?.quantity} Passenger</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="admin-booking-car-details__separator"></div>
                    <div className="admin-booking-car-details__content-date">
                        <div className="admin-booking-car-details__content-date-item">
                            <div className="admin-booking-car-details__content-date-icon">
                                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                            </div>
                            <div className="admin-booking-car-details__content-date-value">
                                <p>Pickup</p>
                                <div className="admin-booking-car-details__content-date-value-wrapper">
                                    <div className="admin-booking-car-details__content-date-value-detail">
                                        <p className="admin-booking-car-details__content-date-value-detail--date">
                                            {new Date(contentData?.pickup_date_time).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                                        </p>
                                        <p className="admin-booking-car-details__content-date-value-detail--time">
                                            ({moment(contentData?.pickup_date_time).format('hh:mm')})
                                        </p>
                                    </div>
                                    <p className="admin-booking-car-details__content-date-value-detail--location">{contentData?.pickup}</p>
                                </div>
                            </div>
                        </div>
                        <div className="admin-booking-car-details__content-date-item">
                            <div className="admin-booking-car-details__content-date-icon">
                                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                            </div>
                            <div className="admin-booking-car-details__content-date-value">
                                <p>Dropoff</p>
                                <div className="admin-booking-car-details__content-date-value-detail">
                                    <p className="admin-booking-car-details__content-date-value-detail--date"> {new Date(contentData?.dropoff_date_time).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                    <p className="admin-booking-car-details__content-date-value-detail--time">
                                        ({moment(contentData?.dropoff_date_time).format('hh:mm')})
                                    </p>
                                </div>
                                <p className="admin-booking-car-details__content-date-value-detail--location">{contentData?.dropoff}</p>
                            </div>
                        </div>
                    </div>
                    <div className="admin-booking-car-details__separator"></div>
                    <div className="admin-booking-car-details__content-location">
                        <p className="admin-booking-car-details__content-top-desc-item">Location</p>
                        <div className="admin-booking-car-details__content-location-wrap">
                            <div className="admin-booking-car-details__content-location-item">
                                <p className="admin-booking-car-details__content-date-value-detail--date">{contentData?.location_name}</p>
                                <div className="admin-booking-car-details__content-location-desc">
                                    <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
                                    <p>{contentData?.address_line}</p>
                                </div>
                            </div>
                            <a href={`https://maps.google.com/?q=${contentData?.address_line}`} className="admin-booking-car-details__content-location-action-btn btn btn-sm btn-outline-success" target="_blank" rel="noreferrer">
                                <SVGIcon src={Icons.MapPin} width={18} height={18} />
                                Show Map
                            </a>
                        </div>
                    </div>
                    <div className="admin-booking-car-details__content-information">
                        <p className="admin-booking-car-details__content-information-value">Additional Information</p>
                        <p>{contentData?.note || 'No additional information'}</p>
                    </div>
                </div>
                <div className="admin-booking-hotel-details__content-bottom" style={{ border: '0.0625rem solid #f1f3f5' }}>
                    <h5>Detail Payment</h5>
                    <div className="admin-booking-hotel-details__separator"></div>
                    <div className="admin-booking-hotel-details__content-bottom-total">
                        <p className="admin-booking-hotel-details__content-bottom-total-desc">
                            Total Payment
                        </p>
                        <h5>$ {contentData?.total_price}</h5>
                    </div>
                </div>
            </div>
            {!isCompleted && !isCancelled && (
                <div className="agent-booking__manage">
                    <p className="agent-booking__manage-title">Manage your Booking</p>
                    <div>
                        <div
                            className="agent-booking__manage-list agent-booking__manage-list--cancel"
                            onClick={handleCancel}
                        >
                            <SVGIcon src={Icons.Cancel} width={24} height={24} />
                            <p>Cancel booking</p>
                            <SVGIcon src={Icons.ArrowRight} className="agent-booking__manage-list-arrow" width={24} height={24} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

const BookingOffCanvas = (props: BookingCancelledProps) => {
    return (
        <div className="offcanvas offcanvas-end" tabIndex={-1} id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
            <div className="offcanvas-header agent-booking__offcanvas-header">
                <h4 id="offcanvasRightLabel">Cancel Booking</h4>
                <button type="button" className="agent-booking__offcanvas-button" data-bs-dismiss="offcanvas" aria-label="Close">
                    <SVGIcon src={Icons.Cancel} width={24} height={24} />
                </button>
            </div>
            <div className="offcanvas-body agent-booking__offcanvas-body">
                <p>We can find alternative solution if you need to make changes to your booking</p>
                <div className="agent-booking__offcanvas-group">
                    <label htmlFor="contact-country">Reason</label>
                    <select name="contact-title" id="contact-title" placeholder="Select your country">
                        <option value="request">Guest Request</option>
                        <option value="wrong">Wrong Data</option>
                        <option value="owner">Owner Rquest</option>
                    </select>
                </div>
                <div>
                    <label className="agent-booking__offcanvas-options form-check" htmlFor="cancelReasonPremises">
                        <p className="form-check-label">Want to change hotel premises</p>
                        <input type="radio" name="cancelReason" id="cancelReasonPremises" className="form-check-input cancelation__reason-input" defaultChecked />
                    </label>
                    <label className="agent-booking__offcanvas-options form-check" htmlFor="cancelReasonDate">
                        <p className="form-check-label">Wrong date</p>
                        <input type="radio" name="cancelReason" id="cancelReasonDate" className="form-check-input cancelation__reason-input" />
                    </label>
                    <label className="agent-booking__offcanvas-options form-check" htmlFor="cancelReasonAccident">
                        <p className="form-check-label">Accidentally placed an order</p>
                        <input type="radio" name="cancelReason" id="cancelReasonAccident" className="form-check-input cancelation__reason-input" />
                    </label>
                    <label className="agent-booking__offcanvas-options form-check" htmlFor="cancelReasonPlan">
                        <p className="form-check-label">I want to change my plan</p>
                        <input type="radio" name="cancelReason" id="cancelReasonPlan" className="form-check-input cancelation__reason-input" />
                    </label>
                    <label className="agent-booking__offcanvas-options form-check" htmlFor="cancelReasonPersonal">
                        <p className="form-check-label">Personal reasons</p>
                        <input type="radio" name="cancelReason" id="cancelReasonPersonal" className="form-check-input cancelation__reason-input" />
                    </label>
                    <label className="agent-booking__offcanvas-options form-check" htmlFor="cancelReasonRequirement">
                        <p className="form-check-label">Room Requirements Changed</p>
                        <input type="radio" name="cancelReason" id="cancelReasonRequirement" className="form-check-input cancelation__reason-input" />
                    </label>
                </div>

            </div>
            <div className="agent-booking__offcanvas-body">
                <button type="button" className="btn btn-lg btn-success" data-bs-dismiss="offcanvas" data-bs-toggle="modal" data-bs-target="#confirmationModal">Continue</button>
            </div>
        </div>
    )
}

const ConfirmModal = () => {
    const router = useRouter()

    return (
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
                            <a type='button' onClick={() => router.push('/agent/report/details?status=4')} className="btn btn-lg btn-success cancelation__modal-button" data-bs-dismiss="modal">Request to cancel</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

const BannerComplete = () => {
    return (
        <div className="admin-booking-hotel__content-banner admin-booking-hotel__content-banner--complete">
            <div className="admin-booking-hotel__content-banner-icon admin-booking-hotel__content-banner-icon--complete">
                <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
            </div>
            <p className="admin-booking-hotel__content-banner-desc">
                The booking has been completed
            </p>
        </div>
    );
};

const BannerCanceled = () => {
    return (
        <div className="admin-booking-hotel__content-banner admin-booking-hotel__content-banner--canceled">
            <div className="admin-booking-hotel__content-banner-icon admin-booking-hotel__content-banner-icon--canceled">
                <SVGIcon src={Icons.CircleCancelWhite} width={24} height={24} />
            </div>
            <p className="admin-booking-hotel__content-banner-desc">
                The booking has been cancelled
            </p>
        </div>
    );
};

const BannerSuspended = () => {
    return (
        <div className="admin-booking-hotel__content-banner admin-booking-hotel__content-banner--suspended">
            <div className="admin-booking-hotel__content-banner-icon admin-booking-hotel__content-banner-icon--suspended">
                <SVGIcon src={Icons.Disabled} width={24} height={24} />
            </div>
            <div className="admin-booking-hotel__content-banner-wrapper">
                <p className="admin-booking-hotel__content-banner-desc">
                    Booking has been suspended
                </p>
                <p className="admin-booking-hotel__content-banner-subdesc">
                    You can reactivate it by pressing the “set active” button
                </p>
            </div>
            <button
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#popUpNote"
                className="admin-booking-hotel__content-banner-action btn btn-md btn-outline-success"
            >
                View Note
            </button>
            <button
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#popUpComplete"
                className="admin-booking-hotel__content-banner-action btn btn-md btn-success"
            >
                <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
                Set Active
            </button>
        </div>
    );
};

const PopupComplete = ({ handleComplete }: { handleComplete: () => void }) => {
    return (
        <>
            <div
                className="modal fade"
                id="popUpComplete"
                tabIndex={-1}
                aria-labelledby="popUpCompleteLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                    <div className="modal-content admin-customer__add-modal-content">
                        <div className="admin-booking-hotel__popup-form">
                            <div className="admin-booking-hotel__popup-form-content">
                                <BlurPlaceholderImage
                                    className=""
                                    alt="image"
                                    src={iconCheck}
                                    width={72}
                                    height={72}
                                />
                                <div className="admin-booking-hotel__popup-contents">
                                    <h3 className="admin-booking-hotel__content-title-heading admin-booking-hotel__content-title-heading--popup">
                                        Complete this Booking ?
                                    </h3>
                                    <p className="admin-booking-hotel__content-caption--popup">
                                        You want to mark this booking that the customer has
                                        checked-in
                                    </p>
                                </div>
                            </div>
                            <div className="admin-booking-hotel__popup-footer">
                                <button
                                    type="button"
                                    className="button goform-button goform-button--outline-grey goform-button--large-text admin-booking-hotel__button-list-item"
                                    data-bs-dismiss="modal"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleComplete}
                                    className="btn btn-md btn-success"
                                    data-bs-dismiss="modal"
                                >
                                    Yes, Complete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

const PopupSuspend = ({
    handleSuspended,
}: {
    handleSuspended: (note: string) => void;
}) => {
    const [note, setNote] = useState("");

    const handleNoteChange = (e) => {
        const noteValue = e.target.value;
        setNote(noteValue);
    };

    return (
        <div
            className="modal fade"
            id="popUpSuspend"
            tabIndex={-1}
            aria-labelledby="popUpSuspendLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                <div className="modal-content admin-customer__add-modal-content">
                    <div className="admin-booking-hotel__popup-form">
                        <div className="admin-booking-hotel__popup-form-content">
                            <BlurPlaceholderImage
                                className=""
                                alt="image"
                                src={iconSuspended}
                                width={72}
                                height={72}
                            />
                            <div className="admin-booking-hotel__popup-contents">
                                <h3 className="admin-booking-hotel__content-title-heading admin-booking-hotel__content-title-heading--popup">
                                    Suspend this Booking ?
                                </h3>
                                <p className="admin-booking-hotel__content-caption--popup">
                                    Please give a reason before to continue suspend this booking
                                </p>
                            </div>
                            <textarea
                                name="note"
                                id="note"
                                cols={10}
                                rows={4}
                                // value={note}
                                onChange={(e) => handleNoteChange(e)}
                                placeholder="Give me a reason"
                            ></textarea>
                        </div>
                        <div className="admin-booking-hotel__popup-footer">
                            <button
                                type="button"
                                className="button goform-button goform-button--outline-grey goform-button--large-text admin-booking-hotel__button-list-item"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSuspended(note)}
                                className="btn btn-md btn-success"
                                data-bs-dismiss="modal"
                            >
                                Yes, Suspend
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PopupCancel = ({ handleCanceled }: { handleCanceled: () => void }) => {
    return (
        <div
            className="modal fade"
            id="popUpCancel"
            tabIndex={-1}
            aria-labelledby="popUpCancelLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog cancelation__modal admin-customer__modal-block">
                <div className="modal-content admin-customer__add-modal-content">
                    <div className="admin-booking-hotel__popup-form">
                        <div className="admin-booking-hotel__popup-form-content">
                            <BlurPlaceholderImage
                                className=""
                                alt="image"
                                src={iconCancel}
                                width={72}
                                height={72}
                            />
                            <div className="admin-booking-hotel__popup-contents">
                                <h3 className="admin-booking-hotel__content-title-heading admin-booking-hotel__content-title-heading--popup">
                                    Cancel this Booking ?
                                </h3>
                                <p className="admin-booking-hotel__content-caption--popup">
                                    Booking that have been cancelled cannot be returned again
                                </p>
                            </div>
                        </div>
                        <div className="admin-booking-hotel__popup-footer">
                            <button
                                type="button"
                                className="button goform-button goform-button--outline-grey goform-button--large-text admin-booking-hotel__button-list-item"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCanceled}
                                type="button"
                                className="btn btn-md btn-success"
                                data-bs-dismiss="modal"
                            >
                                Yes, Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export async function getStaticPaths() {
    return {
        paths: [],
        fallback: true,
    }
}

export async function getStaticProps(context) {
    return {
        props: {
            id: context.params.id
        },
    }
}

export default AgentCarDetail