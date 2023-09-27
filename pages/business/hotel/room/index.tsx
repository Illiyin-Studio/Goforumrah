import Layout from "@/components/layout"
import InnerLayout from "@/components/business/hotel/layout"
import { useEffect, useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { BlurPlaceholderImage } from '@/components/elements/images'
import { Icons, Images } from "@/types/enums"
import Link from "next/link"
import useFetch from "@/hooks/useFetch"
import { callAPI } from "@/lib/axiosHelper"
import { useSession } from "next-auth/react"

export default function Property() {
  const [hotelData, setHotelData] = useState({})

  const id_hotel = 1

  useEffect(() => {
    if (!id_hotel) {
      return
    }

    const getDataHotel = async() => {
      const {ok, error, data} = await callAPI(`/hotel-layout/show-v2`, 'POST', {"id_hotel": id_hotel}, true)
      if (ok) {
        setHotelData(data)
      }
    }

    getDataHotel()
  }, [id_hotel, ])
  
  console.log(hotelData);
  
  return (
    <Layout>
      <InnerLayout>

        <div className="container container-property">

          <div className="admin-latest-business__top-header">
            <div className="admin-latest-business__top-header-wrapper">
              <h4 className="admin-latest-business__top-header-title">Room</h4>
            </div>
            <button type="button" className="admin-latest-business__top-header-btn btn btn-md btn-outline-success">
              <SVGIcon src={Icons.Plus} width={20} height={20} />
              Add new room
            </button>
          </div>
          <div className="admin-property-business__wrapper">
              {Object.keys(hotelData).map((roomType, index) => (
              <div className="admin-property-business__card" key={index}>
                <div className="admin-property-business__card-header">
                  <h5>{roomType}</h5>
                  <button type="button" className="btn btn-outline-success">Edit</button>
                </div>

                {hotelData[roomType].map((room, roomIndex) => (
                  <div className="admin-property-business__card-item" key={roomIndex}>
                  <BlurPlaceholderImage alt="Hotel Image" src={room.hotel_layout_photo[0]?.photo || Images.Placeholder} width={64} height={64} className="admin-property-business__card-item__image" />
                  <div className="admin-property-business__card-item__content">
                    <p className="admin-property-business__card-item__content-name">{room.room_type}</p>
                    <p className="admin-property-business__card-item__content-status">2 Ongoing Reservation</p>
                  </div>
                  <div className="admin-property-business__card-item__action">
                    <Link href={`/business/hotel/room/edit?id_hotel_layout=${room.id_hotel_layout}`}>Edit Room</Link>
                  </div>
                </div>
                ))}
              </div>
              ))}
           
            
          </div>
          
        </div>
      </InnerLayout>
    </Layout>
  )
}