import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/layout";
import SVGIcon from "@/components/elements/icons";
import { callAPI } from "@/lib/axiosHelper";
import { Icons, Images } from "@/types/enums";
import LoadingOverlay from "@/components/loadingOverlay";
import moment from "moment";

export default function Withdraw() {
    const [search, setSearch] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [withdrawData, setWithdrawData] = useState<any>([]);

    // Pagination Settings
    const itemsPerPage = 10;
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);

    const startIndex = (currentPage - 1) * itemsPerPage;

    // get withdraw data from API
    const getDataWithdraw = async () => {
        setLoading(true)
        try {
            const { data, error, ok } = await callAPI('/withdraw/show', 'POST', {}, true)

            if (ok && data) {
                setWithdrawData(data)

                const totalCount = data.length;
                const totalPagesAll = Math.ceil(totalCount / itemsPerPage);
                setTotalPages(totalPagesAll);
            }

            // console.log('data withdraw', data);

            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

    useEffect(() => {
        getDataWithdraw()
    }, [])

    const validateInputCheck = async (index: number) => {
        // get id_withdraw from selected withdraw index to change status
        const id_withdraw = withdrawData[index].id_withdraw

        try {
            setLoading(true)
            const { data, error, ok } = await callAPI(
                '/withdraw/update-status',
                'POST',
                {
                    id_withdraw: id_withdraw,
                    status: withdrawData[index].status === 1 ? 2 : 1
                },
                true
            )

            if (ok && data) {
                getDataWithdraw()
            }

        } catch (error) {
            console.log(error)
            setLoading(false)
        }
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
                                            {loading && (
                                                <tr>
                                                    <td>
                                                        <LoadingOverlay />
                                                    </td>
                                                </tr>
                                            )}
                                            {withdrawData
                                                ?.slice(startIndex, startIndex + itemsPerPage)
                                                .map((withdraw, index) => (
                                                    <tr key={index} className="admin-customer__table-list">
                                                        <td>{startIndex + index + 1}</td>
                                                        <td className="admin-customer__table-list--icon">
                                                            <SVGIcon src={Icons.Calendar} width={20} height={20} />
                                                            {moment(withdraw.created_at).format("DD MMM YYYY")}
                                                        </td>
                                                        <td>
                                                            {withdraw?.business_type === 1
                                                                ? withdraw?.business?.company_detail?.company_name
                                                                : withdraw?.business?.firstname + ` ${withdraw?.business?.lastname}`
                                                            }
                                                        </td>
                                                        <td>
                                                            {withdraw?.business_type === 1
                                                                ? withdraw?.business?.firstname + ` ${withdraw?.business?.lastname}`
                                                                : withdraw?.business?.username
                                                            }
                                                        </td>
                                                        <td>$ {withdraw.total_value}</td>
                                                        <td>
                                                            {withdraw.status === 1 && (
                                                                <div className="admin-partner__table-status admin-partner__table-status--waiting justify-content-center">
                                                                    Not transferred
                                                                </div>
                                                            )}
                                                            {withdraw.status === 2 && (
                                                                <div className="admin-partner__table-status admin-partner__table-status--paid justify-content-center">
                                                                    Transferred
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <div className="position-relative d-flex justify-content-center">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={withdraw.status === 2}
                                                                    className="form-check-input"
                                                                    style={{ cursor: "pointer" }}
                                                                    onChange={() => validateInputCheck(startIndex + index)}
                                                                />
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="hotel-details__guest-pagination">
                                    <div className="pagination">
                                        <button
                                            type="button"
                                            className={`pagination__button pagination__button--arrow${currentPage > 1 ? "" : "disabled"
                                                }`}
                                            onClick={() => {
                                                setCurrentPage(currentPage - 1);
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
                                                            setCurrentPage(number)
                                                        }
                                                        type="button"
                                                        className={`pagination__button ${number === currentPage ? "active" : ""
                                                            }`}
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
                                            }}
                                            disabled={currentPage === totalPages}
                                        >
                                            <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    );
}