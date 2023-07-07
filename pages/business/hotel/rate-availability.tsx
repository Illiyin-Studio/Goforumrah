import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business"
import { useState } from "react"
import OpenAndCloseRoomCalendar from "@/components/fullcalendar/openAndCloseRoom"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"

export default function GuestReviewBusiness() {
    return (
        <Layout>
            <AdminLayout>
                <div className="container my-5">
                    <div className="row">
                        <div className="col">
                            <OpenAndCloseRoomCalendar />
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    )
}