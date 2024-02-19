import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import { useEffect, useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import { GetServerSideProps, InferGetServerSidePropsType } from "next"
import { callAPI } from "@/lib/axiosHelper"
import { authOptions } from "@/pages/api/auth/[...nextauth]"
import { getServerSession } from "next-auth"
import useFetch from "@/hooks/useFetch"
import { getSession } from "next-auth/react"
import Property from "../room"

export const getServerSideProps: GetServerSideProps<{
    id_hotel: number
    propertyHotel: any[]
}> = async (context) => {
    const session = await getServerSession(context.req, context.res, authOptions)

    if (!session?.user) return { notFound: true }

    const { ok, data, status, error } = await callAPI('/hotel/list-property', 'POST', { id_hotel_business: session?.user.id }, true, session.user.accessToken)

    if (ok && data?.length) {
        const id_hotel = data[0]?.id_hotel
        if (id_hotel) {
            return {
                props: {
                    id_hotel,
                    propertyHotel: data
                }
            }
        }
    }

    return { notFound: true }
}


export default function Withdraw({
    id_hotel,
    propertyHotel
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
    const { ok, data: groupedLayouts, error } = useFetch('/hotel-layout/show-v2', 'POST', { id_hotel, propertyHotel }, true)
    const [propertyHotelData, setPropertyHotelData] = useState(null);

    useEffect(() => {
        if (propertyHotel) {
            // Assuming propertyHotel is an array
            const lastIndex = propertyHotel.length - 1;
            console.log(lastIndex)
            if (lastIndex >= 0) {
                setPropertyHotelData(propertyHotel[lastIndex]);
                // sethotelBusinessID(propertyHotel[lastIndex]?.id_hotel)
            }
        }
    }, [propertyHotel]);

    const withdrawData = [
        {
            date: '10/12/24',
            withdrawValue: 300,
            status: 1
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 0
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 0
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 1
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 0
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 0
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 1
        },
        {
            date: '10/12/24',
            withdrawValue: 100,
            status: 0
        },
    ]

    return (
        <Layout>
            <InnerLayout propertyHotel={propertyHotelData}>
                <div className="container">
                    <div className="admin-latest-business__top-header">
                        <div className="admin-latest-business__top-header-wrapper">
                            <h4 className="admin-latest-business__top-header-title">
                                Withdraw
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
                                        {withdrawData.map((withdraw, index) => (
                                            <tr key={index} className="admin-booking__table-list">
                                                <td className="admin-booking__table-list--center">{index + 1}</td>
                                                <td className="admin-booking__table-list--icon justify-content-center">
                                                    <SVGIcon
                                                        src={Icons.Calendar}
                                                        width={20}
                                                        height={20}
                                                        className=""
                                                    />
                                                    {withdraw.date}
                                                </td>
                                                <td className="admin-booking__table-list--center">
                                                    $ {withdraw.withdrawValue}
                                                </td>
                                                <td className="admin-booking__table-list--center">
                                                    {withdraw.status.toString() === "0" && (
                                                        <div className="admin-booking__table-status admin-booking__table-status--waiting">
                                                            Not Transferred
                                                        </div>
                                                    )}
                                                    {withdraw.status.toString() === "1" && (
                                                        <div className="admin-booking__table-status admin-booking__table-status--paid">
                                                            Transferred
                                                        </div>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </Layout>
    )
}