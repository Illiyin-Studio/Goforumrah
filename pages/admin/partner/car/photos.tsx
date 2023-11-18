import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"


export default function PartnerCarPhotos()  {    
  return (
    <Layout>
      <AdminLayout pageTitle="Photos" enableBack={true}>
        <div className="admin-partner__detail">      
          <div className="container">    
            <PartnerCarPhotosContent />
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}

const PartnerCarPhotosContent = () => {
  return (
    <form action="#" className="admin-partner__basic">      
      <PartnerCarPhotosName />      
      <PartnerCarEditButtons />      
    </form>
  )
}


const PartnerCarPhotosName = () => {
  return (
    <>
      <div className="admin-partner__basic-card">      
        <h5>Standard Room</h5>
        <div className="admin-partner__photos">
          <div className="admin-partner__photos-header">
            <p className="admin-partner__photos-header-title">
              Double or Twin Room            
            </p>
            <div className="admin-partner__photos-header-buttons">
              <button type="button" className="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Remove Photos</button>
              <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Add Photos</button>
            </div>
          </div>
          <div className="admin-partner__photos-list">
            
          </div>
        </div>
      </div>                 
    </>
  )
}

const PartnerCarEditButtons = () => {
  return(
    <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
        <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
        <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
    </div>
  )
}

interface HotelAmenitiesItemProps {
  photos: string
  remove: boolean
}

const HotelAmenitiesItem = (props: HotelAmenitiesItemProps) => {
  const {photos, remove} = props
  return(
    <p>{photos}</p>
  )
}