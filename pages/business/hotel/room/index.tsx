import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import { useEffect, useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import { getSession } from "next-auth/react"
import { callAPI } from "@/lib/axiosHelper"

export default function Property({ propertyHotel }) {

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

  return (
    <Layout>
      <InnerLayout propertyHotel={propertyHotelData}>

        <div className="container container-property">

          <div className="admin-latest-business__top-header">
            <div className="admin-latest-business__top-header-wrapper">
              <h4 className="admin-latest-business__top-header-title">Room</h4>
            </div>
            <button type="button" className="btn btn-sm btn-outline-success">
              <SVGIcon src={Icons.Plus} width={20} height={20} />
              Add new room
            </button>
          </div>
          <div className="admin-property-business__wrapper">
            <div className="admin-property-business__card">
              <div className="admin-property-business__card-header">
                <h5>Standart Room</h5>
                <button type="button" className="btn btn-outline-success">Edit</button>
              </div>
              <div className="admin-property-business__card-item">
                <BlurPlaceholderImage alt="Hotel Image" src={Images.Placeholder} width={64} height={64} className="admin-property-business__card-item__image" />
                <div className="admin-property-business__card-item__content">
                  <p className="admin-property-business__card-item__content-name">Double or Twin Room</p>
                  <p className="admin-property-business__card-item__content-status">2 Ongoing Reservation</p>
                </div>
                <div className="admin-property-business__card-item__action">
                  <Link href={"/business/hotel/room/edit"}>Edit Room</Link>
                  <button className="btn btn-sm btn-outline-success">See Details</button>
                </div>
              </div>
              <div className="admin-property-business__card-item">
                <BlurPlaceholderImage alt="Hotel Image" src={Images.Placeholder} width={64} height={64} className="admin-property-business__card-item__image" />
                <div className="admin-property-business__card-item__content">
                  <p className="admin-property-business__card-item__content-name">Double or Twin Room</p>
                  <p className="admin-property-business__card-item__content-status">2 Ongoing Reservation</p>
                </div>
                <div className="admin-property-business__card-item__action">
                  <Link href={"/business/hotel/room/edit"}>Edit Room</Link>
                  <button className="btn btn-sm btn-outline-success">See Details</button>
                </div>
              </div>
            </div>
            <div className="admin-property-business__card">
              <div className="admin-property-business__card-header">
                <h5>Standart Room</h5>
                <button type="button" className="btn btn-outline-success">Edit</button>
              </div>
              <div className="admin-property-business__card-item">
                <BlurPlaceholderImage alt="Hotel Image" src={Images.Placeholder} width={64} height={64} className="admin-property-business__card-item__image" />
                <div className="admin-property-business__card-item__content">
                  <p className="admin-property-business__card-item__content-name">Double or Twin Room</p>
                  <p className="admin-property-business__card-item__content-status">2 Ongoing Reservation</p>
                </div>
                <div className="admin-property-business__card-item__action">
                  <Link href={"/business/hotel/room/edit"}>Edit Room</Link>
                  <button className="btn btn-sm btn-outline-success">See Details</button>
                </div>
              </div>
              <div className="admin-property-business__card-item">
                <BlurPlaceholderImage alt="Hotel Image" src={Images.Placeholder} width={64} height={64} className="admin-property-business__card-item__image" />
                <div className="admin-property-business__card-item__content">
                  <p className="admin-property-business__card-item__content-name">Double or Twin Room</p>
                  <p className="admin-property-business__card-item__content-status">2 Ongoing Reservation</p>
                </div>
                <div className="admin-property-business__card-item__action">
                  <Link href={"/business/hotel/room/edit"}>Edit Room</Link>
                  <button className="btn btn-sm btn-outline-success">See Details</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </InnerLayout>
    </Layout>
  )
}

export const getServerSideProps = async (ctx) => {
  const session = await getSession(ctx)

  const { ok, data } = await callAPI('/hotel/list-property', 'POST', { id_hotel_business: session?.user?.id }, true)

  if (ok && data?.length) {
    return {
      props: {
        propertyHotel: data
      }
    }
  } else {
    return {
      redirect: {
        permanent: false,
        destination: '/business/hotel/empty',
      },
    }
  }
}