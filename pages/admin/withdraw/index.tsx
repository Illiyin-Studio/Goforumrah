import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/layout";
import DropdownMenu from "@/components/elements/dropdownMenu";
import SVGIcon from "@/components/elements/icons";
import Link from "next/link";
import { callAPI } from "@/lib/axiosHelper";
import useFetch from "@/hooks/useFetch";
import { BlurPlaceholderImage } from "@/components/elements/images";
import { Icons, Images } from "@/types/enums";
import LoadingOverlay from "@/components/loadingOverlay";

export default function Withdraw() {
    const [search, setSearch] = useState<string>("");
    const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
    const [displayFilter, setDisplayFilter] = useState("This Year");
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState(4);

    // // Pagination Settings
    // const itemsPerPage = 10;
    // const [currentPage, setCurrentPage] = useState<number>(1);
    // const [totalPages, setTotalPages] = useState<number>(1);

    // const startIndex = (currentPage - 1) * itemsPerPage;
    // // const endIndex = Math.min(startIndex + itemsPerPage, filteredCustomer.length);

    const [withdrawData, setWithdrawData] = useState<any>([
        {
            propertyName: "Swishotel The Stamford",
            username: "Khidir Karawita",
            status: 0,
            value: 500,
            date: "2024-12-10"
        },
        {
            propertyName: "Sheraton Makkah Jabal Al Kaaba Hotel",
            username: "Abdlu somad",
            status: 1,
            value: 500,
            date: "2024-10-10"
        },
        {
            propertyName: "SC Company",
            username: "Solikin Silikon",
            status: 0,
            value: 500,
            date: "2024-10-10"
        },
        {
            propertyName: "Chalep Motor",
            username: "Mashrafi Bin Mortaza",
            status: 1,
            value: 500,
            date: "2024-10-10"
        },
        {
            propertyName: "Chalep Motor",
            username: "Mashrafi Bin Mortaza",
            status: 1,
            value: 500,
            date: "2024-10-10"
        },
    ]);

    const validateInputCheck = (index: number) => {
        const updatedWithdrawData = [...withdrawData];
        updatedWithdrawData[index].status = updatedWithdrawData[index].status === 1 ? 0 : 1;
        setWithdrawData(updatedWithdrawData);
    }

    return (
        <Layout>
            <AdminLayout pageTitle="Withdraw Request">
                <div className="container">
                    <div className="admin-customer pt-0">
                        <div className="admin-customer__wrapper">
                            <div className="admin-customer__content">
                                <div className="">
                                    <table className="admin-customer__table">
                                        <thead>
                                            <tr className="admin-customer__table-list">
                                                <th>No.</th>
                                                <th>Date</th>
                                                <th>Property Name</th>
                                                <th>Username</th>
                                                <th>Value</th>
                                                <th className="admin-customer__table-header-center">Status</th>
                                                <th className="admin-customer__table-header-center">Validate</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {/* {loading && (
                                                <tr>
                                                    <td>
                                                        <LoadingOverlay />
                                                    </td>
                                                </tr>
                                            )} */}
                                            {withdrawData?.length ? (
                                                withdrawData?.map((withdraw, index) => (
                                                    <>
                                                        <tr className="admin-customer__table-list">
                                                            <td>{index + 1}</td>
                                                            <td className="admin-customer__table-list--icon">
                                                                <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                                                {withdraw.date}
                                                            </td>
                                                            <td>{withdraw.propertyName}</td>
                                                            <td>{withdraw.username}</td>
                                                            <td>$ {withdraw.value}</td>
                                                            <td>
                                                                {withdraw.status === 0 && (
                                                                    <div className="admin-partner__table-status admin-partner__table-status--waiting justify-content-center">
                                                                        Not transferred
                                                                    </div>
                                                                )}
                                                                {withdraw.status === 1 && (
                                                                    <div className="admin-partner__table-status admin-partner__table-status--paid justify-content-center">
                                                                        Transferred
                                                                    </div>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <div className="position-relative d-flex justify-content-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={withdraw.status === 1}
                                                                        className="form-check-input"
                                                                        onChange={() => validateInputCheck(index)}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </>
                                                ))
                                            ) : (
                                                <tr className="admin-customer__table-list">
                                                    <td colSpan={9} className="text-center">
                                                        No data found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                {/* <div className="hotel-details__guest-pagination">
                                    <div className="pagination">
                                        <button
                                            type="button"
                                            className={`pagination__button pagination__button--arrow${currentPage > 1 ? "" : "disabled"
                                                }`}
                                            onClick={() => {
                                                setCurrentPage(currentPage - 1);
                                                setLoading(true);
                                            }}
                                            disabled={currentPage === 1}
                                        >
                                            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
                                        </button>

                                        {Array.from(
                                            { length: totalPages || 1 },
                                            (_, i) => i + 1
                                        ).map((number) => {
                                            const isCloseToCurrent =
                                                number >= currentPage - 2 && number <= currentPage + 2;
                                            const hasMoreOnLeft =
                                                number !== 1 && number === currentPage - 3;
                                            const hasMoreOnRight =
                                                number !== totalPages && number === currentPage + 3;
                                            const isFirst = number === 1;
                                            const isLast = number === totalPages;

                                            const isVisible =
                                                isCloseToCurrent ||
                                                hasMoreOnLeft ||
                                                hasMoreOnRight ||
                                                isFirst ||
                                                isLast;

                                            return (
                                                isVisible && (
                                                    <button
                                                        key={number}
                                                        onClick={() =>
                                                            !(hasMoreOnLeft || hasMoreOnRight) &&
                                                            (setLoading(true), setCurrentPage(number))
                                                        }
                                                        type="button"
                                                        className={`pagination__button ${number === currentPage ? "active" : ""
                                                            }`}
                                                        style={{
                                                            cursor:
                                                                hasMoreOnLeft || hasMoreOnRight
                                                                    ? "default"
                                                                    : "pointer",
                                                        }}
                                                    >
                                                        {hasMoreOnLeft || hasMoreOnRight ? "..." : number}
                                                    </button>
                                                )
                                            );
                                        })}

                                        <button
                                            type="button"
                                            className={`pagination__button pagination__button--arrow${currentPage === totalPages ? "disabled" : ""
                                                }`}
                                            onClick={() => {
                                                setCurrentPage(currentPage + 1);
                                                setLoading(true);
                                            }}
                                            disabled={currentPage === totalPages}
                                        >
                                            <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                                        </button>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    );
}