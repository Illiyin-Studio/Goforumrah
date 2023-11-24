import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import { useEffect, useState } from "react";
import DropdownMenu from "@/components/elements/dropdownMenu";
import SVGIcon from "@/components/elements/icons";
import { Icons, Images } from "@/types/enums";
import Link from "next/link";
import { BlurPlaceholderImage } from "@/components/elements/images";
import iconCheck from "assets/images/icon_check_soft.svg";
import iconSuspended from "assets/images/icon_suspended_soft.svg";
import iconCancel from "assets/images/icon_cancel_soft.svg";
import { callAPI } from "@/lib/axiosHelper";
import { useRouter } from "next/router";
import moment from "moment";

export default function BookingHotelDetails() {
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [isSuspended, setIsSuspended] = useState<boolean>(false);
  const [isCanceled, setIsCanceled] = useState<boolean>(false);
  const [isSetActive, setIsActive] = useState<boolean>(false);

  const [bookingDetail, setBookingDetail] = useState<any>({
    id_hotel_booking: 0,
    id_customer: 0,
    id_hotel: 0,
    id_hotel_layout: 0,
    checkin: "",
    checkout: "",
    title: "",
    fullname: "",
    country: "",
    phone: "",
    email: "",
    guest_title: "",
    guest_fullname: "",
    price_amount: 0,
    room_number: null,
    status: 0,
    reservation_status: 0,
    note: "",
    soft_delete: 0,
    created_at: "",
    updated_at: "",
  });

  const router = useRouter();
  const id_booking = router.query.id;

  console.log("ID: ", id_booking);

  useEffect(() => {
    const getDataDetail = async () => {
      try {
        const { ok, error, data } = await callAPI(
          "/admin-hotel-booking/show",
          "POST",
          { id_hotel_booking: id_booking },
          true
        );
        if (error) {
          console.log(error);
        }
        if (ok && data) {
          console.log(data);
          setBookingDetail(data);
        }
      } catch (error) {
        console.log("Error Fetching Data");
      }
    };

    if (id_booking) {
      getDataDetail();
    }
  }, [id_booking]);

  const {
    id_hotel_booking,
    id_customer,
    id_hotel,
    id_hotel_layout,
    checkin,
    checkout,
    title,
    fullname,
    country,
    phone,
    email,
    guest_title,
    guest_fullname,
    price_amount,
    room_number,
    status,
    reservation_status,
    note,
    soft_delete,
    created_at,
    updated_at,
  } = bookingDetail;

  return (
    <Layout>
      <AdminLayout pageTitle="Booking Details" enableBack={true}>
        <div className="container admin-booking-hotel-details__container">
          {isComplete && <BannerComplete />}
          {isSuspended && <BannerSuspended />}
          {isCanceled && <BannerCanceled />}
          <div className="admin-booking-hotel-details">
            <HotelBookingDetails
              idHotelBooking={id_hotel_booking}
              checkin={checkin}
              checkout={checkout}
              country={country}
              priceAmount={price_amount}
            />
            <BookingHotelDetailsSummary
              isComplete={isComplete}
              isSuspended={isSuspended}
              isCanceled={isCanceled}
              fullname={fullname}
              email={email}
              phone={phone}
            />
          </div>
        </div>
      </AdminLayout>
      <PopupComplete
        handleComplete={() => {
          setIsComplete(true);
          setIsSuspended(false);
          setIsCanceled(false);
        }}
      />
      <PopupSuspend
        handleSuspended={() => {
          setIsSuspended(true);
          setIsComplete(false);
          setIsCanceled(false);
        }}
      />
      <PopupCancel
        handleCanceled={() => {
          setIsCanceled(true);
          setIsSuspended(false);
          setIsComplete(false);
        }}
      />
      <PopupNote note={note} />
    </Layout>
  );
}

const HotelBookingDetails = ({
  idHotelBooking,
  checkin,
  checkout,
  country,
  priceAmount,
}) => {
  const originalCheckin = checkin;
  const dateCheckinObj = moment(originalCheckin);
  const dateCheckin = dateCheckinObj.format("MMM D, YYYY");
  const timeCheckin = dateCheckinObj.format("HH:mm");

  const originalCheckout = checkout;
  const dateCheckoutObj = moment(originalCheckout);
  const dateCheckout = dateCheckoutObj.format("MMM D, YYYY");
  const timeCheckout = dateCheckoutObj.format("HH:mm");

  const duration = moment(checkout).diff(moment(checkin), "days");

  return (
    <div className="admin-booking-hotel-details__content-wrapper">
      <div className="admin-booking-hotel-details__content">
        <div className="admin-booking-hotel-details__content-top">
          <BlurPlaceholderImage
            className="admin-booking-hotel-details__content-top-image"
            src={Images.Placeholder}
            alt="Review Image"
            width={191}
            height={160}
          />
          <div className="admin-booking-hotel-details__content-top-wrapper">
            <div className="admin-booking-hotel-details__content-top-header">
              <div className="admin-booking-hotel-details__content-top-header-value">
                <p className="admin-booking-hotel-details__content-top-header-value--number">
                  #{idHotelBooking}
                </p>
                <h5 className="admin-booking-hotel-details__content-top-header-value--name">
                  <span style={{ color: "red" }}>Hotel Name</span>
                </h5>
                <p className="admin-booking-hotel-details__content-top-header-value--type">
                  <span style={{ color: "red" }}>Room Type</span>
                </p>
              </div>
              <button
                type="button"
                className="admin-booking-hotel-details__content-top-header btn btn-sm btn-outline-success"
                data-bs-toggle="modal"
                data-bs-target="#popUpNote"
              >
                View Note
              </button>
            </div>
            <div className="admin-booking-hotel-details__content-top-desc">
              <div className="admin-booking-hotel-details__content-top-desc-item">
                <p className="admin-booking-hotel-details__content-top-desc-item">
                  Duration
                </p>
                <div className="admin-booking-hotel-details__content-top-desc-info">
                  <SVGIcon src={Icons.Sun} width={20} height={20} />
                  <p className="admin-booking-hotel-details__content-top-desc-info">
                    {duration} Day
                  </p>
                </div>
              </div>
              <div className="admin-booking-hotel-details__content-top-desc-item">
                <p className="admin-booking-hotel-details__content-top-desc-item">
                  Room
                </p>
                <div className="admin-booking-hotel-details__content-top-desc-info">
                  <SVGIcon src={Icons.Calendar} width={20} height={20} />
                  <p className="admin-booking-hotel-details__content-top-desc-info">
                    <span style={{ color: "red" }}>1 Room</span>
                  </p>
                </div>
              </div>
              <div className="admin-booking-hotel-details__content-top-desc-item">
                <p className="admin-booking-hotel-details__content-top-desc-item">
                  Guest
                </p>
                <div className="admin-booking-hotel-details__content-top-desc-info">
                  <SVGIcon src={Icons.Users} width={20} height={20} />
                  <p className="admin-booking-hotel-details__content-top-desc-info">
                    <span style={{ color: "red" }}>2 Guest</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="admin-booking-hotel-details__separator"></div>
        <div className="admin-booking-hotel-details__content-date">
          <div className="admin-booking-hotel-details__content-date-item">
            <div className="admin-booking-hotel-details__content-date-icon">
              <SVGIcon src={Icons.Calendar} width={20} height={20} />
            </div>
            <div className="admin-booking-hotel-details__content-date-value">
              <p>Check-in</p>
              <div className="admin-booking-hotel-details__content-date-value-detail">
                <p className="admin-booking-hotel-details__content-date-value-detail--date">
                  {dateCheckin}
                </p>
                <p className="admin-booking-hotel-details__content-date-value-detail--time">
                  ({timeCheckin})
                </p>
              </div>
            </div>
          </div>
          <div className="admin-booking-hotel-details__content-date-item">
            <div className="admin-booking-hotel-details__content-date-icon">
              <SVGIcon src={Icons.Calendar} width={20} height={20} />
            </div>
            <div className="admin-booking-hotel-details__content-date-value">
              <p>Check-out</p>
              <div className="admin-booking-hotel-details__content-date-value-detail">
                <p className="admin-booking-hotel-details__content-date-value-detail--date">
                  {dateCheckout}
                </p>
                <p className="admin-booking-hotel-details__content-date-value-detail--time">
                  ({timeCheckout})
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="admin-booking-hotel-details__separator"></div>
        <div className="admin-booking-hotel-details__content-location">
          <p className="admin-booking-hotel-details__content-top-desc-item">
            Location
          </p>
          <div className="admin-booking-hotel-details__content-location-wrap">
            <div className="admin-booking-hotel-details__content-location-item">
              <p className="admin-booking-hotel-details__content-date-value-detail--date">
                {country}
              </p>
              <div className="admin-booking-hotel-details__content-location-desc">
                <SVGIcon src={Icons.MapPinOutline} width={20} height={20} />
                <span style={{ color: "red" }}>
                  <p>318, Federal circle, JFK Airport, USA 11432</p>
                </span>
              </div>
            </div>
            <button className="admin-booking-hotel-details__content-location-btn btn btn-sm btn-success">
              Open in Google Map
            </button>
          </div>
        </div>
        <div className="admin-booking-hotel-details__content-information">
          <span style={{ color: "red" }}>
            <p className="admin-booking-hotel-details__content-information-value">
              Additional Information
            </p>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
          </span>
        </div>
      </div>
      <div className="admin-booking-hotel-details__content-bottom">
        <h5>Detail Payment</h5>
        <div className="admin-booking-hotel-details__separator"></div>
        <div className="admin-booking-hotel-details__content-bottom-total">
          <p className="admin-booking-hotel-details__content-bottom-total-desc">
            Total Payment
          </p>
          <h5>$ {priceAmount}</h5>
        </div>
        <a className="admin-booking-hotel-details__content-bottom-link">
          Show More
        </a>
      </div>
    </div>
  );
};

const BookingHotelDetailsSummary = ({
  isComplete,
  isSuspended,
  isCanceled,
  fullname,
  email,
  phone,
}: {
  isComplete: boolean;
  isSuspended: boolean;
  isCanceled: boolean;
  fullname: string;
  email: string;
  phone: string;
}) => {
  return (
    <div className="admin-booking-hotel-details__summary">
      {!isComplete && !isSuspended && !isCanceled && (
        <div className="admin-booking-hotel-details__summary-action">
          <button
            type="button"
            className="admin-booking-hotel-details__summary-action btn btn-md btn-success"
            data-bs-toggle="modal"
            data-bs-target="#popUpComplete"
          >
            <SVGIcon src={Icons.CheckRoundedWhite} width={20} height={20} />
            Complete
          </button>
          <button
            type="button"
            className="admin-booking-hotel-details__summary-action btn btn-md btn-warning"
            data-bs-toggle="modal"
            data-bs-target="#popUpSuspend"
          >
            <SVGIcon src={Icons.Disabled} width={20} height={20} />
            Pending
          </button>
          <button
            type="button"
            className="admin-booking-hotel-details__summary-action btn btn-md btn-danger"
            data-bs-toggle="modal"
            data-bs-target="#popUpCancel"
          >
            <SVGIcon src={Icons.Cancel} width={20} height={20} />
            Cancel
          </button>
        </div>
      )}
      <div className="admin-booking-hotel-details__summary-box">
        <div className="admin-booking-hotel-details__summary-row">
          <h5>Customer</h5>
          <a className="admin-booking-hotel-details__summary-row-link">
            See details
          </a>
        </div>
        <div className="admin-booking-hotel-details__summary-content">
          <div className="admin-booking-hotel-details__summary-content-rounded"></div>
          <div className="admin-booking-hotel-details__summary-content-wrapper">
            <p className="admin-booking-hotel-details__summary-content-desc admin-booking-hotel-details__summary-content-desc--value">
              {fullname}
            </p>
            <p className="admin-booking-hotel-details__summary-content-desc">
              {email}
            </p>
            <p className="admin-booking-hotel-details__summary-content-desc">
              {phone}
            </p>
          </div>
        </div>
      </div>
      <div className="admin-booking-hotel-details__summary-box">
        <div className="admin-booking-hotel-details__summary-row">
          <h5>Business Hotel</h5>
          <a className="admin-booking-hotel-details__summary-row-link">
            See details
          </a>
        </div>
        <div className="admin-booking-hotel-details__summary-content">
          <div className="admin-booking-hotel-details__summary-content-rounded"></div>
          <div className="admin-booking-hotel-details__summary-content-wrapper">
            <p className="admin-booking-hotel-details__summary-content-desc admin-booking-hotel-details__summary-content-desc--value">
              <span style={{ color: "red" }}>Makkah Hotel</span>
            </p>
            <p className="admin-booking-hotel-details__summary-content-desc">
              Johndoe@gmail.com
            </p>
            <p className="admin-booking-hotel-details__summary-content-desc">
              +1 888 888 888
            </p>
          </div>
        </div>
      </div>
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

const PopupSuspend = ({ handleSuspended }: { handleSuspended: () => void }) => {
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
                name="#"
                id="#"
                cols={10}
                rows={4}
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
                onClick={handleSuspended}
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

const PopupNote = ({ note }) => {
  return (
    <div
      className="modal fade"
      id="popUpNote"
      tabIndex={-1}
      aria-labelledby="popUpNoteLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog cancelation__modal admin-customer__modal-block">
        <div className="modal-content admin-customer__add-modal-content admin-booking-hotel__popup-form-note__wrapper">
          <div className="admin-booking-hotel__popup-form admin-booking-hotel__popup-form-note">
            <div className="admin-booking-hotel__popup-form-note-header">
              <h5>Note</h5>
              <textarea name="#" id="#" cols={10} rows={4}>
                {note}
              </textarea>
            </div>
            <div className="admin-booking-hotel__popup-footer">
              <button
                className="btn btn-sm btn-success"
                data-bs-dismiss="modal"
              >
                Cancel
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
