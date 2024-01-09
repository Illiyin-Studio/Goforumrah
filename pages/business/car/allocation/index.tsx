import Layout from '@/components/layout'
import React, { useRef, useEffect } from 'react';
import Navbar from '@/components/business/car/navbar'
import CustomFullCalendar from '@/components/fullcalendar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useState } from "react"
import carImage from 'assets/images/car_details_image_2.png'
import DropdownMenu from "@/components/elements/dropdownMenu"
import { DateRange, Calendar, Range } from 'react-date-range';
import moment from 'moment';
import { current } from '@reduxjs/toolkit';


export default function AllAllocation() {
  return (
    <Layout>
      <Navbar showHelp={true} lightMode={true} showNotification={true} loggedIn={true} />
      <HeaderAllocation />
      <div className="add-location">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='add-location__content-container'>
                <ContentReservation />
                <SidebarOffcanvas />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
};

const HeaderAllocation = () => {
  return (
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
            <h4 className='car-dashboard__content-title-heading'>Allocation</h4>
          </Link>
        </div>
      </div>
    </header>
  )
}

const ContentReservation = () => {

  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showDateStartDropdown, setShowDateStartDropdown] = useState(false);
  const [showDateEndDropdown, setShowDateEndDropdown] = useState(false);

  const handleFilterToggle = () => {
    setShowFilterDropdown(!showFilterDropdown);
    setShowSortDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
    setShowDateStartDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
    setShowDateEndDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
  };

  const handleSortToggle = () => {
    setShowSortDropdown(!showSortDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowDateStartDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowDateEndDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
  };

  const handleStartToggle = () => {
    setShowDateStartDropdown(!showDateStartDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowSortDropdown(false);
    setShowDateEndDropdown(false);
  };

  const handleEndToggle = () => {
    setShowDateEndDropdown(!showDateEndDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowSortDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowDateStartDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
  };

  // calendar

  const list1ContainerRef = useRef(null);
  const list2ContainerRef = useRef(null);
  const list3ContainerRef = useRef(null);
  const list4ContainerRef = useRef(null);

  const handleScroll = (e) => {
    const scrollLeft = e.target.scrollLeft;
    list1ContainerRef.current.scrollLeft = scrollLeft;
    list2ContainerRef.current.scrollLeft = scrollLeft;
    list3ContainerRef.current.scrollLeft = scrollLeft;
    list4ContainerRef.current.scrollLeft = scrollLeft;
  };

  // Sidebar
  const [isOpen, setIsOpen] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  const toggleSidebar = () => {
    if (isClosed) {
      setIsClosed(false);
    } else {
      setIsOpen(!isOpen);
    }
  };

  const closeSidebar = () => {
    setIsClosed(true);
  };

  const carAvailabilities = [
    { id: '1', carName: 'Mercedes A-Class', availability: '5' },
    { id: '2', carName: 'BMW 3 Series', availability: '3' },
    { id: '3', carName: 'Audi Q5', availability: '7' },
    { id: '4', carName: 'Toyota Camry', availability: '6' },
    { id: '5', carName: 'Ford Explorer', availability: '2' },
    { id: '6', carName: 'Honda Civic', availability: '4' },
    { id: '7', carName: 'Nissan Altima', availability: '8' },
    { id: '8', carName: 'Chevrolet Malibu', availability: '3' },
    { id: '9', carName: 'Volkswagen Passat', availability: '5' },
    { id: '10', carName: 'Hyundai Elantra', availability: '2' },
    { id: '11', carName: 'Kia Forte', availability: '6' },
    { id: '12', carName: 'Subaru Outback', availability: '4' },
    { id: '13', carName: 'Mazda CX-5', availability: '7' },
    { id: '14', carName: 'Jeep Cherokee', availability: '3' },
    { id: '15', carName: 'Volvo XC60', availability: '5' },
    { id: '16', carName: 'Lexus ES', availability: '4' },
    { id: '17', carName: 'Mercedes E-Class', availability: '2' },
    { id: '18', carName: 'Audi A4', availability: '6' },
    { id: '19', carName: 'Toyota Corolla', availability: '3' },
    { id: '20', carName: 'Ford Escape', availability: '5' },
    { id: '21', carName: 'Honda Accord', availability: '7' },
    { id: '22', carName: 'Nissan Rogue', availability: '2' },
    { id: '23', carName: 'Chevrolet Equinox', availability: '4' },
    { id: '24', carName: 'Volkswagen Jetta', availability: '8' },
    { id: '25', carName: 'Hyundai Tucson', availability: '5' },
    { id: '26', carName: 'Kia Seltos', availability: '3' },
    { id: '27', carName: 'Subaru Crosstrek', availability: '7' },
    { id: '28', carName: 'Mazda3', availability: '6' },
    { id: '29', carName: 'Jeep Wrangler', availability: '4' },
    { id: '30', carName: 'Toyota RAV4', availability: '2' },
  ];

  // Dropdown date

  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    // endDate: moment().add(1, 'day').toDate(),
    key: 'selection',
  })
  const [showDateDropdown, setShowDateDropdown] = useState<boolean>(false)
  const isDateRangeHasChanged = dateRange.startDate.getTime() !== dateRange.endDate.getTime()
  const [departureOnly, setDepartureOnly] = useState<Date>(null)



  // Handle date, month change
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const shortenedMoths = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]


  // Current day in a month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const day = currentDate.getDay();
  const date = currentDate.getDate();
  const formatedDay = days[day] + ', ' + shortenedMoths[month] + ' ' + date;

  const daysInMonth = getDaysInMonth(year, month);

  // Handle month change
  let newMonthBefore = month - 1;
  let newMonthAfter = month + 1;

  if (newMonthAfter > 11) {
    newMonthAfter = 0;
  } else if (newMonthBefore < 0) {
    newMonthBefore = 11;
  }

  const handleNextMonth = () => {
    {/* For handling next month */ }
    console.log('Next month')

  }
  const handlePreviousMonth = () => {
    {/* For handling previous month */ }
    console.log('Previous month')
  };

  const [isBooked, setIsBooked] = useState(false);

  return (
    <div className="allocation-car__content">
      <div className="allocation-car__content-form">
        <div className="allocation-car__content-allocation">
          <div className="allocation-car__content-date">
            <div className="allocation-car__content-label">
              <p className="allocation-car__caption--semibold">Start date</p>
              <div className="custom-dropdown">
                <div onClick={() => setShowDateDropdown(true)} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                  <div style={{ whiteSpace: 'nowrap' }}>{departureOnly ? moment(departureOnly).format('ddd, MMM DD') : formatedDay}</div>
                  <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                </div>
                <DropdownMenu show={showDateDropdown} setShow={setShowDateDropdown} style={{ marginTop: 16, overflow: 'hidden' }}>
                  <Calendar
                    months={1}
                    direction="horizontal"
                    date={departureOnly}
                    onChange={date => setDepartureOnly(date)}
                  />
                </DropdownMenu>
              </div>
            </div>
            <div className="allocation-car__check form-check form-check-inline">
              <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
              <label className="form-check-label allocation-car__check-label" htmlFor="allroomCheck">Hide inactive vehicles</label>
            </div>
          </div>
          {/* <Link href={"/business/book-transfer/discount-setting"}>
            <button type="button" className="btn btn-sm btn-outline-success allocation-car__btn">
              Discount setting
            </button>
          </Link> */}
        </div>
      </div>
      <div className="allocation-car__content-form allocation-car__content-form--top">
        <div className="allocation-car__content-location ">
          <div className="custom-dropdown">
            <div onClick={handleSortToggle} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
              <div style={{ whiteSpace: "nowrap" }}>All Location</div>
              <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
            </div>
            {showSortDropdown && (
              <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px' }}>
                <div className="custom-dropdown-menu__options">
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                    Today
                  </Link>
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                    This Week
                  </Link>
                  <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                    This Month
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div className="allocation-car__check form-check form-check-inline">
            <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck2" />
            <label className="form-check-label allocation-car__check-label" htmlFor="allroomCheck2">Hide inactive vehicles</label>
          </div>
        </div>
        <div className="allocation-car__calendar w-75">
          <div className="allocation-car__calendar-header">
            <button type='button' className="allocation-car__button-month">
              <SVGIcon src={Icons.ArrowLeft} width={20} height={20} className="dropdown-toggle-arrow" color='#1CB78D' />
              <p className="allocation-car__date-button-caption">{months[newMonthBefore]}</p>
            </button>
            <p className="allocation-car__date-title">{months[month]} {year}</p>
            <button type='button' className="allocation-car__button-month">
              <p className="allocation-car__date-button-caption">{months[newMonthAfter]}</p>
              <SVGIcon src={Icons.ArrowRight} width={20} height={20} className="dropdown-toggle-arrow" color='#1CB78D' />
            </button>
          </div>
          <div id="list-container" className="scroll-container overflow-auto allocation-car__list-group" onScroll={handleScroll} ref={list1ContainerRef}>
            {/* This is still dummy data, change to dynamic when ready to fetch data*/}
            {Array.from({ length: daysInMonth }, (_, index) => {
              const dayOfMonth = index + 1;
              const dayIndex = (index + new Date(year, month, 1).getDay()) % 7;
              // console.log(dayIndex)
              // console.log(length)
              return (
                <li key={index} className="allocation-car__list-wrapper">
                  <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
                    <li className="allocation-car__list-wrapper">
                      <p className="allocation-car__list-caption">{days[dayIndex]}</p>
                      <div className={`allocation-car__list-date${isBooked ? ' booked' : ''}`}>
                        <p>{dayOfMonth}</p>
                      </div>
                    </li>
                  </ul>
                </li>
              );
            })}
          </div>
        </div>
      </div>
      <div className="allocation-car__content-form allocation-car__content-form--car">
        <div className="allocation-car__car-list">
          <div className="allocation-car__car-list-wrapper col-xl-3 col-lg-3 col-md-3 col-sm-12">
            <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56} />
            <div className="allocation-car__content-wrapper">
              <p className="allocation-car__car-caption-title">Mercedez-Benz E-Class Estate</p>
              <a data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" >
                <button type='button' className='allocation-car__button-edit car-dashboard__content-button car-dashboard__content-button--green' data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">
                  Edit
                </button>
              </a>
            </div>
          </div>
          <div id="list-container" className="scroll-container scroll-container__hidden allocation-car__list-group w-75" onScroll={handleScroll} ref={list2ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              {Array.from({ length: daysInMonth }, (_, index) => (
                // Booked UI Styles Example
                <li key={index} className="allocation-car__list-content booked">
                  <p className="allocation-car__list-content-caption">5</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="allocation-car__car-list">
          <div className="allocation-car__car-list-wrapper col-xl-3 col-lg-3 col-md-3 col-sm-12">
            <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56} />
            <div className="allocation-car__content-wrapper">
              <p className="allocation-car__car-caption-title">Mercedez-Benz E-Class Estate</p>
              <a data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" >
                <button type='button' className='allocation-car__button-edit car-dashboard__content-button car-dashboard__content-button--green' data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">
                  Edit
                </button>
              </a>
            </div>
          </div>
          <div id="list-container" className="scroll-container scroll-container__hidden allocation-car__list-group w-75" onScroll={handleScroll} ref={list3ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              {Array.from({ length: daysInMonth }, (_, index) => (
                <li key={index} className="allocation-car__list-content">
                  <p className="allocation-car__list-content-caption">5</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="allocation-car__car-list">
          <div className="allocation-car__car-list-wrapper col-xl-3 col-lg-3 col-md-3 col-sm-12
          ">
            <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56} />
            <div className="allocation-car__content-wrapper">
              <p className="allocation-car__car-caption-title">Mercedez-Benz E-Class Estate</p>
              <a data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" >
                <button type='button' className='allocation-car__button-edit car-dashboard__content-button car-dashboard__content-button--green' data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">
                  Edit
                </button>
              </a>
            </div>
          </div>
          <div id="list-container" className="scroll-container scroll-container__hidden allocation-car__list-group w-75" onScroll={handleScroll} ref={list4ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              {Array.from({ length: daysInMonth }, (_, index) => (
                <li key={index} className="allocation-car__list-content">
                  <p className="allocation-car__list-content-caption">5</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>
  )

}

const SidebarOffcanvas = () => {
  const [showDateDropdown, setShowDateDropdown] = useState<boolean>(false)
  const [showEndDateDropdown, setShowEndDateDropdown] = useState<boolean>(false)

  const [departureOnly, setDepartureOnly] = useState<Date>(null)
  const [departureEndOnly, setDepartureEndOnly] = useState<Date>(null)



  // Handle date, month change
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const shortenedMoths = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]


  // Current day in a month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const day = currentDate.getDay();
  const date = currentDate.getDate();
  const formatedDay = days[day] + ', ' + shortenedMoths[month] + ' ' + date;

  const daysInMonth = getDaysInMonth(year, month);

  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showDateStartDropdown, setShowDateStartDropdown] = useState(false);
  const [showDateEndDropdown, setShowDateEndDropdown] = useState(false);

  const handleFilterToggle = () => {
    setShowFilterDropdown(!showFilterDropdown);
    setShowSortDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
    setShowDateStartDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
    setShowDateEndDropdown(false); // Menutup dropdown sort saat dropdown filter diklik
  };

  const handleSortToggle = () => {
    setShowSortDropdown(!showSortDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowDateStartDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowDateEndDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
  };

  const handleStartToggle = () => {
    setShowDateStartDropdown(!showDateStartDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowSortDropdown(false);
    setShowDateEndDropdown(false);
  };

  const handleEndToggle = () => {
    setShowDateEndDropdown(!showDateEndDropdown);
    setShowFilterDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowSortDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
    setShowDateStartDropdown(false); // Menutup dropdown filter saat dropdown sort diklik
  };
  return (
    <>
      {/* <button className="btn btn-primary" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">Toggle right offcanvas</button> */}

      <div className="allocation-car__offcanvas offcanvas offcanvas-end" tabIndex={-1} id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
        <div className="allocation-car__offcanvas offcanvas-header">
          <h4 id="offcanvasRightLabel">Amend your allocation</h4>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="allocation-car__offcanvas offcanvas-body">
          <div className="allocation-car__sidebar-content">
            <div className="allocation-car__sidebar-car">
              <div className="allocation-car__car-info">
                <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56} />
                <p className="allocation-car__sidebar-car-title">Mercedez-Benz E-Class Estate</p>
              </div>
              <button className='allocation-car__close-button'><SVGIcon src={Icons.Trash} width={24} height={24} color='#CA3232' /></button>
            </div>
            <div className="allocation-car__sidebar-dropdown">
              <div className="allocation-car__content-label">
                <p className="allocation-car__caption--semibold">Start date</p>
                <div className="custom-dropdown">
                  <div onClick={() => setShowDateDropdown(true)} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                    <div style={{ whiteSpace: 'nowrap' }}>{departureOnly ? moment(departureOnly).format('ddd, MMM DD') : formatedDay}</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  <DropdownMenu show={showDateDropdown} setShow={setShowDateDropdown} style={{ marginTop: 16, overflow: 'hidden' }}>
                    <Calendar
                      months={1}
                      direction="horizontal"
                      date={departureOnly}
                      onChange={date => setDepartureOnly(date)}
                    />
                  </DropdownMenu>
                </div>
              </div>
              <div className="allocation-car__content-label">
                <p className="allocation-car__caption--semibold">End date</p>
                <div className="custom-dropdown">
                  <div onClick={() => setShowEndDateDropdown(true)} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                    <div style={{ whiteSpace: 'nowrap' }}>{departureEndOnly ? moment(departureEndOnly).format('ddd, MMM DD') : formatedDay}</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  <DropdownMenu show={showEndDateDropdown} setShow={setShowEndDateDropdown} style={{ marginTop: 16, marginRight: 64, overflow: 'hidden' }}>
                    <Calendar
                      months={1}
                      direction="horizontal"
                      date={departureEndOnly}
                      onChange={date => setDepartureEndOnly(date)}
                    />
                  </DropdownMenu>
                </div>
                {/* <div className="custom-dropdown">
                  <div onClick={handleEndToggle} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                    <div style={{ whiteSpace: "nowrap" }}>20 Nov 2022</div>
                    <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                  </div>
                  
                  {showDateEndDropdown && (
                    <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px' }}>
                      <div className="custom-dropdown-menu__options">
                        <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                          24 Nov 2022
                        </Link>
                        <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                          25 Nov 2022
                        </Link>
                        <Link href="#" className="admin-customer__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                          26 Nov 2022
                        </Link>
                      </div>
                    </div>
                  )}
                </div> */}
              </div>
            </div>
            <div className="allocation-car__sidebar-radio">
              <p className="allocation-car__sidebar-caption">Set allocation</p>
              <input type="number" placeholder='0' className="form-control goform-input" id="Name" aria-describedby="NameHelp" />

              {/* <div className="form-check hotel-registration__amenities-radio">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="new" />
                <label className="form-check-label" htmlFor="acRadio1">New Allocation</label>
              </div>
              <div className='goform-group allocation-car__sidebar-input'>
                <input type="text" placeholder='0' className="form-control goform-input" id="Name" aria-describedby="NameHelp" />
              </div>
              <div className="form-check hotel-registration__amenities-radio">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="inc" />
                <label className="form-check-label" htmlFor="acRadio2">Increase allocation</label>
              </div>
              <div className="form-check hotel-registration__amenities-radio">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio3" defaultValue="dec" />
                <label className="form-check-label" htmlFor="acRadio3">Decrease Allocation</label>
              </div> */}
            </div>
            <div className="allocation-car__sidebar-radio">
              <p className="allocation-car__sidebar-caption">Set Pricing</p>
              {/* <div className="form-check hotel-registration__amenities-radio">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio4" defaultValue="new" />
                <label className="form-check-label" htmlFor="acRadio4">New Price</label>
              </div> */}
              <div className='goform-group allocation-car__sidebar-input'>
                <div className="input-group goform-dropdown-phone">
                  <div className="goform-dollar" aria-expanded="false">$</div>
                  <input type="text" placeholder='00.00' className="form-control" aria-label="OnlinePricePerDay" />
                </div>
              </div>
              {/* <div className="form-check hotel-registration__amenities-radio">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio5" defaultValue="inc" />
                <label className="form-check-label" htmlFor="acRadio5">Increase allocation</label>
              </div>
              <div className="form-check hotel-registration__amenities-radio">
                <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio6" defaultValue="dec" />
                <label className="form-check-label" htmlFor="acRadio6">Decrease Allocation</label>
              </div> */}
            </div>
            <Link href={"#"} className='allocation-car__sidebar-button'>
              <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Update</button>
            </Link>
          </div>
        </div>
      </div>
    </>

  )
}