import Layout from '@/components/layout'
import React, { useRef, useEffect } from 'react';
import Navbar from '@/components/business/car/navbar'
import { BlurPlaceholderImage } from '@/components/elements/images'
import arrowLeft from 'assets/images/arrow_left_green.svg'
import Link from 'next/link';
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import { useSession } from 'next-auth/react';
import { callAPI } from '@/lib/axiosHelper';
import LoadingOverlay from '@/components/loadingOverlay';
import moment from 'moment';
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
    ScriptableContext,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

export const options = {
    maintainAspectRatio: true,
    elements: {
        bar: {
            borderRadius: 3,
            borderSkipped: false,
            barPercentage: 0.1,
        },
    },
    responsive: true,
    scales: {
        x: {
            grid: {
                display: false,
            },
        },
        y: {
            ticks: {
                stepSize: 100,
            },
        },
    },
    plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: { enabled: false },
    },
};

const getDataOverview = (labels, data) => {
    return {
        labels: labels,
        datasets: [
            {
                label: "Revenue",
                data: data,
                backgroundColor: "#1CB78D",
                barThickness: 20,
            },
        ],
    };
};

export default function Withdraw() {
    const [loading, setLoading] = useState<boolean>(false)
    const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
    const [filter, setFilter] = useState(4);
    const [displayFilter, setDisplayFilter] = useState("This Year");
    const [bookingBarOverview, setBookingBarOverview] = useState(null);
    const [bookingSummary, setBookingSummary] = useState(null);
    const [withdrawAmount, setWithdrawAmount] = useState(0);
    const [withdrawTableData, setWithdrawTableData] = useState<any>([])

    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === 'authenticated' && session?.user?.id) {
            localStorage.setItem('id_business', session.user.id);
        }
    }, [session, status]);

    {/** withdraw func */ }

    useEffect(() => {
        const fetchDataBookingOverview = async () => {
            if (typeof window !== 'undefined') {
                const id_business_local = localStorage.getItem('id_business');
                const id_business = parseInt(id_business_local);

                const { data, error, ok } = await callAPI(
                    "/admin-withdraw/overview",
                    "POST",
                    { filter: filter, type: 3, id_business: id_business },
                    true
                );
                if (error) {
                    console.log(error);
                }
                if (ok && data) {
                    setBookingSummary(data);
                    setBookingBarOverview(data);

                    // console.log('data', data);

                    // for booking overview bar
                    const bookingBarChart = data.earning_overview
                    let labelOverview
                    let dataBarChart
                    if (filter === 4) {
                        labelOverview = Object.keys(bookingBarChart)
                        dataBarChart = Object.values(bookingBarChart)
                    }
                    if (filter === 3 || filter === 2) {
                        labelOverview = bookingBarChart.map(item => Object.keys(item)[0]);
                        dataBarChart = bookingBarChart.map(item => Object.values(item)[0]);
                    }

                    const barDataOverview = getDataOverview(labelOverview, dataBarChart);
                    setBookingBarOverview(barDataOverview)
                }
            }
        };

        fetchDataBookingOverview();
    }, [filter]);

    const onActionForm = async () => {
        getWithdrawData();
    };


    // funtion to handle submit withdraw request
    const handleSubmitWithdraw = async () => {
        if (typeof window !== 'undefined') {
            const id_business_local = localStorage.getItem('id_business');
            const id_business = parseInt(id_business_local);

            setLoading(true);
            const { data, error, ok } = await callAPI(
                "/withdraw/store",
                "POST",
                {
                    total_value: withdrawAmount,
                    business_type: 1,
                    id_business: id_business,
                    status: 1
                },
                true
            );
            if (error) {
                setLoading(false);
                console.log(error);
            }
            if (ok && data) {
                setWithdrawAmount(0);
                setLoading(false);
                onActionForm();
            }
        }
    }

    //function to get data for withdraw history
    const getWithdrawData = async () => {
        if (typeof window !== 'undefined') {
            const id_business_local = localStorage.getItem('id_business');
            const id_business = parseInt(id_business_local);

            setLoading(true);
            const { data, error, ok } = await callAPI(
                "/withdraw/show",
                "POST",
                {
                    business_type: 1,
                    id_business: id_business
                },
                true
            );
            if (error) {
                setLoading(false);
                console.log(error);
            }
            if (ok && data) {
                setWithdrawTableData(data);
                setLoading(false);
            }
        }
    }

    useEffect(() => {
        getWithdrawData();
    }, []);

    const handleFilter = (value) => {
        if (value !== filter) {
            setFilter(value);

            if (value === 1) setDisplayFilter("Today");
            if (value === 2) setDisplayFilter("This Week");
            if (value === 3) setDisplayFilter("This Month");
            if (value === 4) setDisplayFilter("This Year");
        }

        setShowFilterDropdown(false);
    };

    {/** end withdraw func */ }

    if (loading) {
        return <LoadingOverlay />
    }

    return (
        <Layout>
            <Navbar showHelp={true} lightMode={true} showNotification={true} loggedIn={true} />
            <HeaderWithdraw />
            <div className="container container-dashboard mb-8">
                <div className="admin-business__top-header">
                    <div className="admin-business__top-header-wrapper">
                        <h4 className="admin-business__top-header-title" style={{ maxWidth: '15.25rem' }}>Revenue Statistic</h4>
                        <div className="admin-business__top-header-toggle">
                            <div className="custom-dropdown">
                                <div
                                    onClick={() => setShowFilterDropdown(true)}
                                    className="custom-dropdown-toggle"
                                >
                                    <SVGIcon src={Icons.Filter} width={20} height={20} />
                                    <div style={{ whiteSpace: "nowrap" }}>{displayFilter}</div>
                                    <SVGIcon
                                        src={Icons.ArrowDown}
                                        width={16}
                                        height={16}
                                        className="dropdown-toggle-arrow"
                                    />
                                </div>
                                <DropdownMenu
                                    show={showFilterDropdown}
                                    setShow={setShowFilterDropdown}
                                    className="admin-booking-car__header-dropdown-menu"
                                    style={{ marginTop: 8, width: 180 }}
                                >
                                    <div className="custom-dropdown-menu__options">
                                        <Link
                                            href={"#"}
                                            onClick={() => handleFilter(2)}
                                            className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                                        >
                                            This Week
                                        </Link>
                                        <Link
                                            href={"#"}
                                            onClick={() => handleFilter(3)}
                                            className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                                        >
                                            This Month
                                        </Link>
                                        <Link
                                            href={"#"}
                                            onClick={() => handleFilter(4)}
                                            className="admin-booking-car__dropdown-menu-option custom-dropdown-menu__option custom-dropdown-menu__option--readonly"
                                        >
                                            This Year
                                        </Link>
                                    </div>
                                </DropdownMenu>
                            </div>
                            <button className="btn btn-md btn-outline-success" data-bs-toggle="modal" data-bs-target="#withdrawModal">
                                Withdraw
                            </button>
                        </div>
                    </div>
                </div>

                <div className="dashboard__summary">
                    <div className="dashboard__summary-box">
                        <div className="dashboard__summary-box-content">
                            <p className="dashboard__summary-box-title">Total Revenue</p>
                            <SVGIcon
                                className="dashboard__summary-box-icon"
                                src={Icons.Money}
                                width={20}
                                height={20}
                            />
                        </div>
                        <div className="dashboard__summary-box-content">
                            <p className="dashboard__summary-box-data">
                                $ {bookingSummary?.earning_summary}
                            </p>
                        </div>
                    </div>
                    <div className="dashboard__summary-box">
                        <div className="dashboard__summary-box-content">
                            <p className="dashboard__summary-box-title">Total Customer</p>
                            <SVGIcon
                                className="dashboard__summary-box-icon"
                                src={Icons.Group}
                                width={20}
                                height={20}
                            />
                        </div>
                        <div className="dashboard__summary-box-content">
                            <p className="dashboard__summary-box-data">
                                {bookingSummary?.total_customer}
                            </p>
                        </div>
                    </div>

                    <div className="dashboard__summary-box">
                        <div className="dashboard__summary-box-content">
                            <p className="dashboard__summary-box-title">Total Booking</p>
                            <SVGIcon
                                className="dashboard__summary-box-icon"
                                src={Icons.Book}
                                width={20}
                                height={20}
                            />
                        </div>
                        <div className="dashboard__summary-box-content">
                            <p className="dashboard__summary-box-data">
                                {bookingSummary?.total_booking}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="dashboard__overview mb-5">
                    <div className="dashboard__overview-inner">
                        {bookingBarOverview && <Bar options={options} data={bookingBarOverview} />}
                    </div>
                </div>

                {/* Modal Withdraw */}
                <div className="modal fade" id="withdrawModal" tabIndex={-1} aria-labelledby="withdrawModalLabel" aria-hidden="true">
                    <div className="modal-dialog cancelation__modal">
                        <div className="modal-content cancelation__modal-body">
                            <div className="cancelation__modal-content">
                                <div className="cancelation__modal-image--green">
                                    <SVGIcon src={Icons.Money} width={48} height={48} color="#1CB78D" />
                                </div>
                                <div className="cancelation__modal-text">
                                    <h3>Request withdraw</h3>
                                    <p className="cancelation__modal-desc">
                                        Please enter the amount you want to withdraw
                                    </p>
                                </div>
                                <div className='goform-group allocation-car__sidebar-input' style={{ width: '100%' }}>
                                    <div className="input-group goform-dropdown-phone">
                                        <div className="goform-dollar" aria-expanded="false">$</div>
                                        <input
                                            type="number"
                                            placeholder='00.00'
                                            className="form-control"
                                            aria-label="withdrawAmount"
                                            value={withdrawAmount}
                                            onChange={(e) => setWithdrawAmount(parseFloat(e.target.value))}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="cancelation__modal-footer">
                                <button
                                    data-bs-dismiss="modal"
                                    className="btn btn-lg btn-outline-secondary cancelation__modal-button"
                                    onClick={() => setWithdrawAmount(0)}
                                >
                                    Cancel
                                </button>
                                <button
                                    data-bs-dismiss="modal"
                                    className="btn btn-lg goform-button--fill-green cancelation__modal-button"
                                    onClick={handleSubmitWithdraw}
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                {/* End Modal Withdraw */}
            </div>

            <TableWithdraw withdrawData={withdrawTableData} />
        </Layout>
    )
};

const HeaderWithdraw = () => {
    return (
        <header className='mb-7'>
            <div className="my-fleet__header">
                <div className="container my-fleet__content-header">
                    <Link href={"/business/car"} className='car-dashboard__content-header car-dashboard__content-header--link'>
                        <BlurPlaceholderImage className='' alt='image' src={arrowLeft} width={24} height={24} />
                        <h4 className='my-fleet__content-title-heading'>Withdraw</h4>
                    </Link>
                    <div>
                    </div>
                </div>
            </div>
        </header>
    )
}

interface TableWithdrawProps {
    withdrawData: any
}

const TableWithdraw = (props: TableWithdrawProps) => {

    const { withdrawData } = props;

    return (
        <div className="container">
            <div className="admin-latest-business__top-header">
                <div className="admin-latest-business__top-header-wrapper">
                    <h4 className="admin-latest-business__top-header-title">
                        Withdraw history
                    </h4>
                </div>
            </div>

            <div className="admin-booking">
                <div className="admin-booking__content">
                    <div className="table-responsive">
                        <table className="admin-booking__table admin-booking__table--reservation">
                            <thead>
                                <tr className="admin-booking__table-list">
                                    <th className="admin-booking__table-list--center">No.</th>
                                    <th className="admin-booking__table-list--center">Date</th>
                                    <th className="admin-booking__table-list--center">Withdraw Value</th>
                                    <th className="admin-booking__table-list--center">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {withdrawData?.length > 0 ? (
                                    withdrawData.map((withdraw, index) => (
                                        <tr key={index} className="admin-booking__table-list">
                                            <td className="admin-booking__table-list--center">{index + 1}</td>
                                            <td className="admin-booking__table-list--icon justify-content-center">
                                                <SVGIcon
                                                    src={Icons.Calendar}
                                                    width={20}
                                                    height={20}
                                                    className=""
                                                />
                                                {moment(withdraw.created_at).format('DD MMM YYYY')}
                                            </td>
                                            <td className="admin-booking__table-list--center">
                                                $ {withdraw.total_value}
                                            </td>
                                            <td className="admin-booking__table-list--center">
                                                {withdraw.status.toString() === "1" && (
                                                    <div className="admin-booking__table-status admin-booking__table-status--waiting">
                                                        Not Transferred
                                                    </div>
                                                )}
                                                {withdraw.status.toString() === "2" && (
                                                    <div className="admin-booking__table-status admin-booking__table-status--paid">
                                                        Transferred
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr className="admin-booking__table-list">
                                        <td colSpan={4} className="admin-booking__table-list--center">
                                            No withdraw data found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}