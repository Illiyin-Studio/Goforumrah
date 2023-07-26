import Layout from '@/components/layout'
import React, { useRef, useEffect } from 'react';
import Navbar from '@/components/layout/navbar'
import CustomFullCalendar from '@/components/fullcalendar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useState } from "react"
import carImage from 'assets/images/car_details_image_2.png'

export default function AllAllocation() {
  return (
    <Layout>
      <Navbar showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
      <HeaderAllocation />
      <div className="add-location">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className='add-location__content-container'>
                <ContentReservation />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
};

const HeaderAllocation = () => {
  return(
    <header>
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link href={"/business/book-transfer/car-dashboard-user/"}>
            <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
          </Link>
          <h4 className='car-dashboard__content-title-heading'>Allocation</h4>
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

  return(
    <div className="allocation-car__content">
      <div className="allocation-car__content-form">
        <div className="allocation-car__content-allocation">
          <div className="allocation-car__content-date">
            <div className="allocation-car__content-label">
              <p className="allocation-car__caption--semibold">Start date</p>
              <div className="custom-dropdown">
                <div onClick={handleFilterToggle} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                  <div style={{ whiteSpace: "nowrap" }}>22 Sep 2022</div>
                  <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                </div>
                {showFilterDropdown && (
                  <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px'}}>                    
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
            </div>
            <div className="allocation-car__check form-check form-check-inline">
              <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
              <label className="form-check-label allocation-car__check-label" htmlFor="allroomCheck">Hide inactive vehicles</label>
            </div>
          </div>
          <Link href={"/business/book-transfer/discount-setting"}>
            <button type="button" className="admin-business__top-header-btn btn btn-md btn-outline-success allocation-car__btn">
              Discount setting
            </button>
          </Link>
        </div>
      </div>
      <div className="allocation-car__content-form row">
        <div className="allocation-car__content-location col-xl-3 col-lg-3 col-md-3 col-sm-12">
          <div className="custom-dropdown">
            <div onClick={handleSortToggle} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
              <div style={{ whiteSpace: "nowrap" }}>All Location</div>
              <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
            </div>
            {showSortDropdown && (
              <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px'}}>                    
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
            <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
            <label className="form-check-label allocation-car__check-label" htmlFor="allroomCheck">Hide inactive vehicles</label>
          </div>
        </div>
        <div className="allocation-car__calendar w-75">
          <div className="allocation-car__calendar-header">
            <button type='button' className="allocation-car__button-month">
              <SVGIcon src={Icons.ArrowLeft} width={20} height={20} className="dropdown-toggle-arrow" color='#1CB78D' />
              <p className="allocation-car__date-button-caption">October</p>
            </button>
            <p className="allocation-car__date-title">November 2023</p>
            <button type='button' className="allocation-car__button-month">
              <p className="allocation-car__date-button-caption">Desember</p>
              <SVGIcon src={Icons.ArrowRight} width={20} height={20} className="dropdown-toggle-arrow" color='#1CB78D' />
            </button>
          </div>
          <div id="list-container" className="scroll-container overflow-auto allocation-car__list-group" onScroll={handleScroll} ref={list1ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Thu</p>
                <div className="allocation-car__list-date">
                  <p>1</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Fri</p>
                <div className="allocation-car__list-date">
                  <p>2</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sat</p>
                <div className="allocation-car__list-date">
                  <p>3</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sun</p>
                <div className="allocation-car__list-date">
                  <p>4</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Mon</p>
                <div className="allocation-car__list-date">
                  <p>5</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Tue</p>
                <div className="allocation-car__list-date">
                  <p>6</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Wed</p>
                <div className="allocation-car__list-date">
                  <p>7</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Thu</p>
                <div className="allocation-car__list-date">
                  <p>8</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Fri</p>
                <div className="allocation-car__list-date">
                  <p>9</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sat</p>
                <div className="allocation-car__list-date">
                  <p>10</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sun</p>
                <div className="allocation-car__list-date booked">
                  <p>11</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Mon</p>
                <div className="allocation-car__list-date">
                  <p>12</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Tue</p>
                <div className="allocation-car__list-date">
                  <p>13</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Wed</p>
                <div className="allocation-car__list-date">
                  <p>14</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Thu</p>
                <div className="allocation-car__list-date">
                  <p>15</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Fri</p>
                <div className="allocation-car__list-date">
                  <p>16</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sat</p>
                <div className="allocation-car__list-date">
                  <p>17</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sun</p>
                <div className="allocation-car__list-date">
                  <p>18</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Mon</p>
                <div className="allocation-car__list-date">
                  <p>19</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Tue</p>
                <div className="allocation-car__list-date">
                  <p>20</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Wed</p>
                <div className="allocation-car__list-date">
                  <p>21</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Thu</p>
                <div className="allocation-car__list-date">
                  <p>22</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Fri</p>
                <div className="allocation-car__list-date">
                  <p>23</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sat</p>
                <div className="allocation-car__list-date">
                  <p>24</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Sun</p>
                <div className="allocation-car__list-date">
                  <p>25</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Mon</p>
                <div className="allocation-car__list-date">
                  <p>26</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Tue</p>
                <div className="allocation-car__list-date">
                  <p>27</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Wed</p>
                <div className="allocation-car__list-date">
                  <p>28</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Thu</p>
                <div className="allocation-car__list-date">
                  <p>29</p>
                </div>
              </li>
              <li className="allocation-car__list-wrapper">
                <p className="allocation-car__list-caption">Fri</p>
                <div className="allocation-car__list-date">
                  <p>30</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="allocation-car__content-form row">
        <div className="allocation-car__car-list row">
          <div className="allocation-car__car-list-wrapper col-xl-3 col-lg-3 col-md-3 col-sm-12">
            <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56}/>
            <div className="allocation-car__content-wrapper">
              <p className="allocation-car__car-caption-title">Mercedez-Benz E-Class Estate</p>
              <a href={"#sidebar"}>
                <button type='button' className='allocation-car__button-edit car-dashboard__content-button car-dashboard__content-button--green'>
                  Edit
                </button>
              </a>
            </div>
          </div>
          <div id="list-container" className="scroll-container scroll-container__hidden allocation-car__list-group w-75" onScroll={handleScroll} ref={list2ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content booked">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>  
            </ul>
          </div>
        </div>
        <div className="allocation-car__car-list row">
          <div className="allocation-car__car-list-wrapper col-xl-3 col-lg-3 col-md-3 col-sm-12">
            <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56}/>
            <div className="allocation-car__content-wrapper">
              <p className="allocation-car__car-caption-title">Mercedez-Benz E-Class Estate</p>
              <a href={"#sidebar"}>
                <button type='button' className='allocation-car__button-edit car-dashboard__content-button car-dashboard__content-button--green'>
                  Edit
                </button>
              </a>
            </div>
          </div>
          <div id="list-container" className="scroll-container scroll-container__hidden allocation-car__list-group w-75" onScroll={handleScroll} ref={list3ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content booked">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>  
            </ul>
          </div>
        </div>
        <div className="allocation-car__car-list row">
          <div className="allocation-car__car-list-wrapper col-xl-3 col-lg-3 col-md-3 col-sm-12
          ">
            <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56}/>
            <div className="allocation-car__content-wrapper">
              <p className="allocation-car__car-caption-title">Mercedez-Benz E-Class Estate</p>
              <a href={"#sidebar"}>
                <button type='button' className='allocation-car__button-edit car-dashboard__content-button car-dashboard__content-button--green'>
                  Edit
                </button>
              </a>
            </div>
          </div>
          <div id="list-container" className="scroll-container scroll-container__hidden allocation-car__list-group w-75" onScroll={handleScroll} ref={list4ContainerRef}>
            <ul id="list" className="scrollable-content allocation-car__list-group list-group list-group-horizontal position-relative">
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content booked">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>
              <li className="allocation-car__list-content">
                <p className="allocation-car__list-content-caption">5</p>
              </li>  
            </ul>
          </div>
        </div>
      </div>
      {/* Sidebar */}
        <div className="allocation-car__sidebar" id='sidebar'>
          <div className="allocation-car__sidebar-form">
            <div className="allocation-car__sidebar-header">
              <h4 className='allocation-car__title-header'>Amend your allocation</h4>
              <a href="#">
                <button type='button' className='allocation-car__close-button'><SVGIcon src={Icons.Cancel} width={24} height={24} className="dropdown-toggle-arrow" /></button>
              </a>
            </div>
            <div className="allocation-car__sidebar-content">
              <div className="allocation-car__sidebar-car">
                <div className="allocation-car__car-info">
                  <BlurPlaceholderImage className='allocation-car__image-car' alt='image' src={carImage} width={56} height={56}/>
                  <p className="allocation-car__sidebar-car-title">Mercedez-Benz E-Class Estate</p>
                </div>
                <button className='allocation-car__close-button'><SVGIcon src={Icons.Trash} width={24} height={24} color='#CA3232' /></button>
              </div>
              <div className="allocation-car__sidebar-dropdown">
                <div className="allocation-car__content-label">
                  <p className="allocation-car__caption--semibold">Start date</p>
                  <div className="custom-dropdown">
                    <div onClick={handleStartToggle} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                      <div style={{ whiteSpace: "nowrap" }}>22 Nov 2022</div>
                      <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                    </div>
                    {showDateStartDropdown && (
                      <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px'}}>                    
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
                </div>
                <div className="allocation-car__content-label">
                  <p className="allocation-car__caption--semibold">End date</p>
                  <div className="custom-dropdown">
                    <div onClick={handleEndToggle} className="custom-dropdown-toggle custom-dropdown-toggle--reservation">
                      <div style={{ whiteSpace: "nowrap" }}>20 Nov 2022</div>
                      <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                    </div>
                    {showDateEndDropdown && (
                      <div className="admin-customer__header-dropdown-menu" style={{ marginTop: 8, position: 'absolute', top: '100%', left: '0', zIndex: '1', backgroundColor: '#ffffff', padding: '0.5rem', border: '1px solid #C2C8ED', borderRadius: '12px'}}>                    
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
                </div>
              </div>
              <div className="allocation-car__sidebar-radio">
                <p className="allocation-car__sidebar-caption">Set allocation</p>
                <div className="form-check hotel-registration__amenities-radio">
                  <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="new" />
                  <label className="form-check-label" htmlFor="acRadio1">New Allocation</label>
                </div>
                <div className='goform-group allocation-car__sidebar-input'>
                  <input type="text" placeholder='0' className="form-control goform-input" id="Name" aria-describedby="NameHelp"/>
                </div>
                <div className="form-check hotel-registration__amenities-radio">
                  <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="inc" />
                  <label className="form-check-label" htmlFor="acRadio2">Increase allocation</label>
                </div>
                <div className="form-check hotel-registration__amenities-radio">
                  <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio3" defaultValue="dec" />
                  <label className="form-check-label" htmlFor="acRadio3">Decrease Allocation</label>
                </div>
              </div>
              <div className="allocation-car__sidebar-radio">
                <p className="allocation-car__sidebar-caption">Set Pricing</p>
                <div className="form-check hotel-registration__amenities-radio">
                  <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio1" defaultValue="new" />
                  <label className="form-check-label" htmlFor="acRadio1">New Price</label>
                </div>
                <div className='goform-group allocation-car__sidebar-input'>
                  <div className="input-group goform-dropdown-phone">
                    <div className="goform-dollar" aria-expanded="false">$</div>
                    <input type="text" placeholder='00.00' className="form-control" aria-label="OnlinePricePerDay" />
                  </div>
                </div>
                <div className="form-check hotel-registration__amenities-radio">
                  <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio2" defaultValue="inc" />
                  <label className="form-check-label" htmlFor="acRadio2">Increase allocation</label>
                </div>
                <div className="form-check hotel-registration__amenities-radio">
                  <input className="form-check-input" type="radio" name="acRadioOptions" id="acRadio3" defaultValue="dec" />
                  <label className="form-check-label" htmlFor="acRadio3">Decrease Allocation</label>
                </div>
              </div>
              <Link href={"#"} className='allocation-car__sidebar-button'>
                <button type='button' className='button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form'>Update</button>
              </Link>
            </div>
          </div>
        </div>
    </div>
  )
}