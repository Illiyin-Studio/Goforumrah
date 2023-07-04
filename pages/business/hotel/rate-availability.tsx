import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout_business"
import { useState } from "react"
import CustomFullCalendar from '@/components/fullcalendar'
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
                <div className="container my-5">
                    <div className="row">
                        <div className="col">
                            <CustomFullCalendar />
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    )
}