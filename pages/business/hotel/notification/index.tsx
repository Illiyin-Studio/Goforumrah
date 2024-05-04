import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import { use, useEffect, useState } from "react"
import SVGIcon from "@/components/elements/icons"
import { Icons, Images } from "@/types/enums"
import { GetServerSideProps, InferGetServerSidePropsType } from "next"
import { callAPI } from "@/lib/axiosHelper"
import { authOptions } from "@/pages/api/auth/[...nextauth]"
import { getServerSession } from "next-auth"
import { getSession } from "next-auth/react"
import LoadingOverlay from "@/components/loadingOverlay"
import moment from "moment"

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
    const [propertyHotelData, setPropertyHotelData] = useState(null);
    const [withdrawData, setWithdrawData] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (propertyHotel) {
            // Assuming propertyHotel is an array
            const lastIndex = propertyHotel.length - 1;
            console.log(lastIndex)
            if (lastIndex >= 0) {
                setPropertyHotelData(propertyHotel[lastIndex]);
            }
        }
    }, [propertyHotel]);

    useEffect(() => {
        const fetchData = async () => {
            const session = await getSession()
            const { ok, data, status, error } = await callAPI('/withdraw/show', 'POST', { business_type: 2, id_business: session?.user?.id }, true)
            if (ok) {
                setWithdrawData(data)
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    if (loading) {
        return <LoadingOverlay />
    }

    return (
        <Layout>
            <InnerLayout propertyHotel={propertyHotelData}>
                <div className="container">
                    <div className="admin-latest-business__top-header">
                        <div className="admin-latest-business__top-header-wrapper">
                            <h4 className="admin-latest-business__top-header-title">
                                Notification List
                            </h4>
                        </div>
                    </div>

                    <div className="admin-latest-business__notification">
                        <div className="admin-latest-business__notification-item">
                            <div className="admin-latest-business__notification-content">
                                <p className="admin-latest-business__notification-title">Customer Order #GF321224</p>
                                <p className="admin-latest-business__notification-desc">Customer Has Successfully Booked a Hotel</p>
                                <span className="admin-latest-business__notification-date">2 Hour ago</span>
                            </div>
                            <div>
                                <span className="admin-latest-business__notification-dot"></span>
                            </div>
                        </div>
                        <div className="admin-latest-business__notification-item">
                            <div className="admin-latest-business__notification-content">
                                <p className="admin-latest-business__notification-title">Customer Order #GF321224</p>
                                <p className="admin-latest-business__notification-desc">Customer Has Successfully Booked a Hotel</p>
                                <span className="admin-latest-business__notification-date">2 Hour ago</span>
                            </div>
                            <div>
                                <span className="admin-latest-business__notification-dot"></span>
                            </div>
                        </div>
                        <div className="admin-latest-business__notification-item">
                            <div className="admin-latest-business__notification-content">
                                <p className="admin-latest-business__notification-title">Customer Order #GF321224</p>
                                <p className="admin-latest-business__notification-desc">Customer Has Successfully Booked a Hotel</p>
                                <span className="admin-latest-business__notification-date">2 Hour ago</span>
                            </div>
                            <div>
                                <span className="admin-latest-business__notification-dot"></span>
                            </div>
                        </div>
                        <div className="admin-latest-business__notification-item">
                            <div className="admin-latest-business__notification-content">
                                <p className="admin-latest-business__notification-title">Customer Order #GF321224</p>
                                <p className="admin-latest-business__notification-desc">Customer Has Successfully Booked a Hotel</p>
                                <span className="admin-latest-business__notification-date">2 Hour ago</span>
                            </div>
                            <div>
                                <span className="admin-latest-business__notification-dot"></span>
                            </div>
                        </div>
                        <div className="admin-latest-business__notification-item">
                            <div className="admin-latest-business__notification-content">
                                <p className="admin-latest-business__notification-title">Customer Order #GF321224</p>
                                <p className="admin-latest-business__notification-desc">Customer Has Successfully Booked a Hotel</p>
                                <span className="admin-latest-business__notification-date">2 Hour ago</span>
                            </div>
                            <div>
                                <span className="admin-latest-business__notification-dot"></span>
                            </div>
                        </div>
                        <div className="admin-latest-business__notification-item">
                            <div className="admin-latest-business__notification-content">
                                <p className="admin-latest-business__notification-title">Customer Order #GF321224</p>
                                <p className="admin-latest-business__notification-desc">Customer Has Successfully Booked a Hotel</p>
                                <span className="admin-latest-business__notification-date">2 Hour ago</span>
                            </div>
                            <div>
                                <span className="admin-latest-business__notification-dot"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </Layout>
    )
}