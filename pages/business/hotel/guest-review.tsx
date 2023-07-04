import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"

export default function GuestReviewBusiness() {
    const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
    const [showTimeSpanDropdown, setShowTimeSpanDropdown] = useState<boolean>(false)
    return (
        <Layout>
            <AdminLayout>
                <div className="container container-guestreview">
                    <div className="admin-guestreview-business__top-header">
                        <div className="admin-guestreview-business__top-header-wrapper">
                            <h4 className="admin-latest-business__top-header-title">Guest Review</h4>
                        </div>
                    </div>
                    <div className="admin-guestreview-business__summary">
                        <div className="admin-guestreview-business__top-content">
                            <div className="admin-guestreview-business__average-rating--wrapper">
                                <div className="admin-guestreview-business__average-rating--header">
                                    <p className="admin-guestreview-business__average-rating--header">Average Rating</p>
                                    <div className="admin-guestreview-business__average-rating--overall">
                                        <div className="admin-guestreview-business__average-rating--review">
                                            <h5 className="admin-guestreview-business__average-rating--review">4.0</h5>
                                            <div className="admin-guestreview-business__average-rating--star">
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                            </div>
                                        </div>
                                        <p className="admin-guestreview-business__average-rating--desc">Based on 32 Reviews</p>
                                    </div>
                                </div>
                                <div className="admin-guestreview-business__average-rating-chart">
                                    <div className="admin-guestreview-business__average-rating-rate">
                                        <div className="admin-guestreview-business__average-rating-rate--number">
                                            <p className="admin-guestreview-business__average-rating-rate--rating">5</p>
                                            <SVGIcon className="admin-guestreview-business__average-rating-rate--number" src={Icons.Star} width={12} height={12} />
                                        </div>
                                        <div className="admin-guestreview-business__average-rating-rate--bar">
                                            <div className="admin-guestreview-business__average-rating-rate--level"></div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__average-rating-rate">
                                        <div className="admin-guestreview-business__average-rating-rate--number">
                                            <p className="admin-guestreview-business__average-rating-rate--rating">4</p>
                                            <SVGIcon className="admin-guestreview-business__average-rating-rate--number" src={Icons.Star} width={12} height={12} />
                                        </div>
                                        <div className="admin-guestreview-business__average-rating-rate--bar">
                                            <div className="admin-guestreview-business__average-rating-rate--level"></div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__average-rating-rate">
                                        <div className="admin-guestreview-business__average-rating-rate--number">
                                            <p className="admin-guestreview-business__average-rating-rate--rating">3</p>
                                            <SVGIcon className="admin-guestreview-business__average-rating-rate--number" src={Icons.Star} width={12} height={12} />
                                        </div>
                                        <div className="admin-guestreview-business__average-rating-rate--bar">
                                            <div className="admin-guestreview-business__average-rating-rate--level"></div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__average-rating-rate">
                                        <div className="admin-guestreview-business__average-rating-rate--number">
                                            <p className="admin-guestreview-business__average-rating-rate--rating">2</p>
                                            <SVGIcon className="admin-guestreview-business__average-rating-rate--number" src={Icons.Star} width={12} height={12} />
                                        </div>
                                        <div className="admin-guestreview-business__average-rating-rate--bar">
                                            <div className="admin-guestreview-business__average-rating-rate--level"></div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__average-rating-rate">
                                        <div className="admin-guestreview-business__average-rating-rate--number">
                                            <p className="admin-guestreview-business__average-rating-rate--rating">1</p>
                                            <SVGIcon className="admin-guestreview-business__average-rating-rate--number" src={Icons.Star} width={12} height={12} />
                                        </div>
                                        <div className="admin-guestreview-business__average-rating-rate--bar">
                                            <div className="admin-guestreview-business__average-rating-rate--level"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-guestreview-business__top-content-separator"></div>
                            <div className="admin-guestreview-business__overall-category">
                                <div className="admin-guestreview-business__overall-category--header">
                                    <p className="admin-guestreview-business__overall-category--header">Overall Category :</p>
                                    <div className="admin-guestreview-business__overall-category--desc">
                                        it is the most common aspect of any guest experience. They are rated by your guests and are independent of your overall review score
                                    </div>
                                </div>

                                <div className="admin-guestreview-business__overall-category-split--wrapper">
                                    <div className="admin-guestreview-business__overall-category-split">
                                        <div className="admin-guestreview-business__overall-category-chart">
                                            <div className="admin-guestreview-business__overall-category-chart--wrapper">
                                                <p className="admin-guestreview-business__overall-category-chart--desc">Location</p>
                                                <div className="admin-guestreview-business__overall-category-bar--wrapper">
                                                    <div className="admin-guestreview-business__overall-category-rate">
                                                        <div className="admin-guestreview-business__overall-category-rate-bar">
                                                            <div className="admin-guestreview-business__overall-category-rate-level admin-guestreview-business__overall-category-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__overall-category-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__overall-category-chart">
                                            <div className="admin-guestreview-business__overall-category-chart--wrapper">
                                                <p className="admin-guestreview-business__overall-category-chart--desc">Staff</p>
                                                <div className="admin-guestreview-business__overall-category-bar--wrapper">
                                                    <div className="admin-guestreview-business__overall-category-rate">
                                                        <div className="admin-guestreview-business__overall-category-rate-bar">
                                                            <div className="admin-guestreview-business__overall-category-rate-level admin-guestreview-business__overall-category-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__overall-category-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__overall-category-chart">
                                            <div className="admin-guestreview-business__overall-category-chart--wrapper">
                                                <p className="admin-guestreview-business__overall-category-chart--desc">Cleanliness</p>
                                                <div className="admin-guestreview-business__overall-category-bar--wrapper">
                                                    <div className="admin-guestreview-business__overall-category-rate">
                                                        <div className="admin-guestreview-business__overall-category-rate-bar">
                                                            <div className="admin-guestreview-business__overall-category-rate-level admin-guestreview-business__overall-category-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__overall-category-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__overall-category-split">
                                        <div className="admin-guestreview-business__overall-category-chart">
                                            <div className="admin-guestreview-business__overall-category-chart--wrapper">
                                                <p className="admin-guestreview-business__overall-category-chart--desc">Comfort</p>
                                                <div className="admin-guestreview-business__overall-category-bar--wrapper">
                                                    <div className="admin-guestreview-business__overall-category-rate">
                                                        <div className="admin-guestreview-business__overall-category-rate-bar">
                                                            <div className="admin-guestreview-business__overall-category-rate-level admin-guestreview-business__overall-category-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__overall-category-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__overall-category-chart">
                                            <div className="admin-guestreview-business__overall-category-chart--wrapper">
                                                <p className="admin-guestreview-business__overall-category-chart--desc">Value for money</p>
                                                <div className="admin-guestreview-business__overall-category-bar--wrapper">
                                                    <div className="admin-guestreview-business__overall-category-rate">
                                                        <div className="admin-guestreview-business__overall-category-rate-bar">
                                                            <div className="admin-guestreview-business__overall-category-rate-level admin-guestreview-business__overall-category-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__overall-category-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__overall-category-chart">
                                            <div className="admin-guestreview-business__overall-category-chart--wrapper">
                                                <p className="admin-guestreview-business__overall-category-chart--desc">Facilities</p>
                                                <div className="admin-guestreview-business__overall-category-bar--wrapper">
                                                    <div className="admin-guestreview-business__overall-category-rate">
                                                        <div className="admin-guestreview-business__overall-category-rate-bar">
                                                            <div className="admin-guestreview-business__overall-category-rate-level admin-guestreview-business__overall-category-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__overall-category-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="admin-guestreview-business__banner-wrapper">
                            <div className="homepage__banner" >
                                <div className="col-auto">
                                    <div className="icon">
                                        <SVGIcon src={Icons.Lamp} width={24} height={24} />
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="details">
                                        <div className="fs-lg">Get deeper insights on the guest experience page to learn how to improve your review score</div>
                                    </div>
                                </div>
                                <div className="col-auto">
                                    <Link href="#" className="link-green-01 fs-lg">See Tips</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="admin-guestreview-business__guest-rating">
                        <div className="admin-guestreview-business__sidemenu-filter">
                            <div className="admin-guestreview-business__sidemenu-filter-block">
                                <a className="admin-guestreview-business__sidemenu-filter-head" data-bs-toggle="collapse" href="#popularFilterCollapse" role="button" aria-expanded="true" aria-controls="popularFilterCollapse">
                                    <div className="admin-guestreview-business__sidemenu-filter-head--title">Stars</div>
                                    <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                                </a>
                                <div id="popularFilterCollapse" className="collapse show admin-guestreview-business__sidemenu-filter-block">
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInputAll" className="form-check-input" />
                                        <label htmlFor="filterInputAll" className="form-check-label">
                                            <div className="admin-guestreview-business__sidemenu-rating-star">
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                            </div>
                                        </label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInputAll" className="form-check-input" />
                                        <label htmlFor="filterInputAll" className="form-check-label">
                                            <div className="admin-guestreview-business__sidemenu-rating-star">
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                            </div>
                                        </label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInputAll" className="form-check-input" />
                                        <label htmlFor="filterInputAll" className="form-check-label">
                                            <div className="admin-guestreview-business__sidemenu-rating-star">
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                            </div>
                                        </label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInputAll" className="form-check-input" />
                                        <label htmlFor="filterInputAll" className="form-check-label">
                                            <div className="admin-guestreview-business__sidemenu-rating-star">
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                            </div>
                                        </label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInputAll" className="form-check-input" />
                                        <label htmlFor="filterInputAll" className="form-check-label">
                                            <div className="admin-guestreview-business__sidemenu-rating-star">
                                                <SVGIcon src={Icons.Star} width={20} height={20} />
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-guestreview-business__sidemenu-separator"></div>
                            <div className="admin-guestreview-business__sidemenu-filter-block">
                                <a className="admin-guestreview-business__sidemenu-filter-head" data-bs-toggle="collapse" href="#popularFilterCollapse" role="button" aria-expanded="true" aria-controls="popularFilterCollapse">
                                    <div className="admin-guestreview-business__sidemenu-filter-head--title">Type Of Tourist</div>
                                    <SVGIcon src={Icons.ArrowDown} width={24} height={24} />
                                </a>
                                <div id="popularFilterCollapse" className="collapse show admin-guestreview-business__sidemenu-filter-block">
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInputAll" className="form-check-input" defaultChecked />
                                        <label htmlFor="filterInputAll" className="form-check-label">All</label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInput1" className="form-check-input" />
                                        <label htmlFor="filterInput1" className="form-check-label">Business travelers</label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInput2" className="form-check-input" />
                                        <label htmlFor="filterInput2" className="form-check-label">Solo travelers</label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInput2" className="form-check-input" />
                                        <label htmlFor="filterInput2" className="form-check-label">Family</label>
                                    </div>
                                    <div className="admin-guestreview-business__sidemenu-filter-item form-check">
                                        <input type="checkbox" id="filterInput2" className="form-check-input" />
                                        <label htmlFor="filterInput2" className="form-check-label">Group</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="admin-guestreview-business__guest-rating-inner">
                            <div className="admin-guestreview-business__guest-rating-inner-info">
                                <div className="custom-dropdown">
                                    <div onClick={() => setShowReviewDropdown(true)} className="custom-dropdown-toggle">
                                        <div style={{ whiteSpace: "nowrap" }}>All Review</div>
                                        <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                                    </div>
                                    <DropdownMenu show={showReviewDropdown} setShow={setShowReviewDropdown} className="admin-guestreview-business__dropdown-menu-option" style={{ marginTop: 8, width: 194 }}>
                                        <div className="admin-guestreview-business__guest-rating-dropdown custom-dropdown-menu__options">
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                All Review
                                                <SVGIcon src={Icons.Check} width={16} height={16} className="admin-guestreview-business__dropdown dropdown-toggle-arrow" />
                                            </Link>
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                With Comment
                                            </Link>
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                No Reply
                                            </Link>
                                        </div>
                                    </DropdownMenu>
                                </div>
                                <div className="custom-dropdown">
                                    <div onClick={() => setShowTimeSpanDropdown(true)} className="custom-dropdown-toggle">
                                        <div style={{ whiteSpace: "nowrap" }}>Newest To Oldest</div>
                                        <SVGIcon src={Icons.ArrowDown} width={16} height={16} className="dropdown-toggle-arrow" />
                                    </div>
                                    <DropdownMenu show={showTimeSpanDropdown} setShow={setShowTimeSpanDropdown} className="guest-rating-inner__header-dropdown-menu" style={{ marginTop: 8, width: 194 }}>
                                        <div className="custom-dropdown-menu__options">
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                Newest To Oldest
                                                <SVGIcon src={Icons.Check} width={16} height={16} className="admin-guestreview-business__dropdown dropdown-toggle-arrow" />
                                            </Link>
                                            <Link href="#" className="admin-guestreview-business__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">
                                                Oldest To Newest
                                            </Link>
                                        </div>
                                    </DropdownMenu>
                                </div>
                            </div>
                            <div className="admin-guestreview-business__guest-summary">
                                <div className="admin-guestreview-business__guest-summary-header">
                                    <div className="admin-guestreview-business__guest-summary-rating">
                                        <h5 className="admin-guestreview-business__guest-summary-rating--value">4.0</h5>
                                        <SVGIcon src={Icons.Star} width={20} height={20} />
                                    </div>
                                    <div className="admin-guestreview-business__guest-summary-header-separator"></div>
                                    <div className="admin-guestreview-business__guest-summary-desc--wrapper">
                                        <div className="admin-guestreview-business__guest-summary-desc">
                                            <p className="admin-guestreview-business__guest-summary-desc--customer">James John</p>
                                            <p className="admin-guestreview-business__guest-summary-desc--id">Reservation ID : 321321321321</p>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-desc--date">
                                            28 Sept 2023
                                        </div>
                                    </div>
                                </div>
                                <div className="admin-guestreview-business__sidemenu-separator"></div>
                                <div className="admin-guestreview-business__guest-summary-split--wrapper">
                                    <div className="admin-guestreview-business__guest-summary-split">
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Location</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Staff</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Cleanliness</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__guest-summary-split">
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Comfort</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Value for money</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Facilities</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="admin-guestreview-business__guest-summary-comment">
                                    <p className="admin-guestreview-business__guest-summary-comment--value"> I like the swimming pool because the water is clean and fresh, there is a jogging track too. Highly recommended!!</p>
                                </div>
                            </div>
                            <div className="admin-guestreview-business__guest-summary">
                                <div className="admin-guestreview-business__guest-summary-header">
                                    <div className="admin-guestreview-business__guest-summary-rating">
                                        <h5 className="admin-guestreview-business__guest-summary-rating--value">4.0</h5>
                                        <SVGIcon src={Icons.Star} width={20} height={20} />
                                    </div>
                                    <div className="admin-guestreview-business__guest-summary-header-separator"></div>
                                    <div className="admin-guestreview-business__guest-summary-desc--wrapper">
                                        <div className="admin-guestreview-business__guest-summary-desc">
                                            <p className="admin-guestreview-business__guest-summary-desc--customer">James John</p>
                                            <p className="admin-guestreview-business__guest-summary-desc--id">Reservation ID : 321321321321</p>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-desc--date">
                                            28 Sept 2023
                                        </div>
                                    </div>
                                </div>
                                <div className="admin-guestreview-business__sidemenu-separator"></div>
                                <div className="admin-guestreview-business__guest-summary-split--wrapper">
                                    <div className="admin-guestreview-business__guest-summary-split">
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Location</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Staff</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Cleanliness</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="admin-guestreview-business__guest-summary-split">
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Comfort</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Value for money</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="admin-guestreview-business__guest-summary-chart">
                                            <div className="admin-guestreview-business__guest-summary-chart--wrapper">
                                                <p className="admin-guestreview-business__guest-summary-chart--desc">Facilities</p>
                                                <div className="admin-guestreview-business__guest-summary-bar--wrapper">
                                                    <div className="admin-guestreview-business__guest-summary-rate">
                                                        <div className="admin-guestreview-business__guest-summary-rate-bar">
                                                            <div className="admin-guestreview-business__guest-summary-rate-level admin-guestreview-business__guest-summary-rate-level--1"></div>
                                                        </div>
                                                    </div>
                                                    <p className="admin-guestreview-business__guest-summary-rate--value">4,8</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    )
}