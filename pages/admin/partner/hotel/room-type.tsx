import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { BlurPlaceholderImage } from '@/components/elements/images'
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { callAPI } from '@/lib/axiosHelper'
import { useSession } from 'next-auth/react'


export default function PartnerHotel() {
  const router = useRouter()
  const { id_hotel } = router.query;
  
  //Retrive Data from API
  const [hotelData, setHotelData] = useState(null);
  const [hotelLoading, setHotelLoading] = useState(true);
  const [hotelError, setHotelError] = useState(null);

  
  useEffect(() => {
    if(!id_hotel) return
  
    // Check if personalData or hotelData is already available
    if (hotelData) return;

    const fetchHotelData = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/hotel-layout/show','POST',{ id_hotel: id_hotel },true);
        setHotelData(data);
        setHotelLoading(false);
      } catch (error) {
        setHotelError(error);
        setHotelLoading(false);
      }
    };

    fetchHotelData();
  }, [id_hotel]);
  

  if (hotelLoading) {
    return <div>Loading...</div>;
  }

  if (hotelError) {
    return <div>Error Fetching Data</div>;
  }
  
  console.log("data : ", hotelData)
  return (
    <Layout>
      <AdminLayout pageTitle="Room Type" enableBack={true}>
        <div className="container admin-partner__container-room">
          <div className="admin-partner">
            <div className="admin-partner__content-room">
              {hotelData?.map((hotel_layout, index) => (
                <>
                <div className="admin-partner__wrapper admin-partner__wrapper-room">
                  <div className="admin-partner__property-room-title">
                    <h5>{hotel_layout?.room_name}</h5>
                    <div className="admin-partner__property-room-button">
                      <button type="button" className="admin-partner__room-btn btn btn-md btn-outline-danger" data-bs-toggle="modal" data-bs-target="#cancelationModal">
                        Delete
                      </button>
                      <button type="button" className="admin-partner__room-btn btn btn-md btn-outline-success" data-bs-toggle="modal" data-bs-target="#editModal">
                        Edit
                      </button>
                    </div>
                  </div>
                  {hotel_layout?.hotel_bed?.map((hotel_bed, index) => (
                    <>
                    <div className="admin-partner__property-room-content">
                      <p className="admin-partner__property-content-title">{hotel_layout?.room_type}</p>
                      <div className="admin-partner__property-content-detail">
                        <div className="admin-partner__property-detail-list">
                          <SVGIcon src={Icons.Bed} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                          <p>{hotel_bed?.amount} {hotel_bed?.bed_type}</p>
                        </div>
                        <div className="admin-partner__property-detail-list">
                          <SVGIcon src={Icons.Users} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                          <p>{hotel_layout?.guest_count} guests</p>
                        </div>
                        <div className="admin-partner__property-detail-list">
                          <SVGIcon src={Icons.Money} width={20} height={20} className="admin-partner__summary-header-icon" color="#616161" />
                          <p>Extra low price! (non-refundable)</p>
                        </div>
                      </div>
                    </div>
                    </>
                  ))}
                </div>                
                </>
              ))}
              <button type="button" className="admin-partner__btn-room-add btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#addModal">
                <SVGIcon src={Icons.Plus} width={24} height={24} className="admin-partner__summary-header-icon" color="#616161" />
                <p className="admin-partner__property-content-title--md">Add New</p>
              </button>
              <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                  <Link href={`/admin/partner/hotel/edit?id_hotel=${id_hotel}`} className="btn btn-lg btn-outline-success">Cancel</Link>
                  <Link href={`/admin/partner/hotel/edit?id_hotel=${id_hotel}`} className="btn btn-lg btn-success">Save</Link>
              </div>
            </div>
          </div>
          <CancelModal />
          <PopupEdit />
          <PopupAdd />
        </div>
      </AdminLayout>
    </Layout>
  )
}

const PopupEdit = () => {
  return(
    <>
      <div  className="modal fade" id="editModal" tabIndex={-1} aria-labelledby="editModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal admin-partner__add-modal">
          <div className="modal-content admin-partner__add-modal-content">
            <div className="admin-partner__popup-edit">
              <div className="admin-partner__popup-edit-content">
                <h5>Add New</h5>
                <div className="admin-partner__popup-edit-label">
                  <label className="admin-partner__popup-edit-caption">Category Name</label>
                  <input type="text" placeholder='Standard Room' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                </div>
                <div className="admin-partner__popup-edit-wrapper">
                  <div className="admin-partner__popup-edit-title">
                    <p className="admin-partner__property-content-title--md">Room 1</p>
                    <button type="button" className="admin-partner__popup-btn-delete">Delete</button>
                  </div>
                  <div className="admin-partner__popup-edit-label">
                    <label className="admin-partner__popup-edit-caption">Room Name</label>
                    <input type="text" placeholder='Double or Twin Room' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                  </div>
                  <div className="admin-partner__popup-edit-separator"></div>
                  <div className="admin-partner__popup-edit-label--wrapper">
                    <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                      <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Bed type</label>
                      <select className="form-select goform-select admin-partner__popup-edit-dropdown" aria-label="star rating select">
                        <option value={"Single Bed"}>Single Bed</option>
                        <option value={"Double Bed"}>Double Bed</option>
                        <option value={"Queen Bed"}>Queen Bed</option>
                        <option value={"King Bed"}>King Bed</option>
                      </select>
                    </div>
                    <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
                      <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Number of bed</label>
                      <select className="form-select goform-select" aria-label="star rating select">
                        {Array.from({ length: 10 }, (_, index) => (
                          <option key={index + 1} value={index + 1}>
                            {index + 1}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button type="button" className="admin-partner__popup-add-btn">
                    <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                    <p className="admin-partner__popup-add-btn-text">Add bed</p>
                  </button>
                  <div className="admin-partner__popup-edit-separator"></div>
                  <div className="admin-partner__popup-edit-label">
                    <label htmlFor="propertyName" className="admin-partner__popup-edit-caption">Guest Number</label>
                    <select className="form-select goform-select" aria-label="star rating select">
                      {Array.from({ length: 10 }, (_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="admin-partner__popup-edit-separator"></div>
                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                    <label className="form-check-label" htmlFor="allroomCheck">Set as Refundable</label>
                  </div>
                </div>
                <button type="button" className="admin-partner__popup-add-btn admin-partner__popup-add-btn--center">
                  <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                  <p className="admin-partner__popup-add-btn-text">Add new room </p>
                </button>
              </div>
              <div className="admin-partner__popup-button-bar">
                <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                  Cancel
                </button>
                <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const PopupAdd = () => {
  const router = useRouter()
  const { id_hotel } = router.query;

  //Forms
  const [formData, setFormData] = useState([
    {
      id_hotel_layout: null,
      id_hotel: id_hotel,
      room_name: '',
      room_type: '',
      number_of_room: '',
      smoking_policy: '-',
      guest_count: 1,
      room_size: '',
      price: '',
      hotel_bed: [{
        bed_type: '',
        amount: 1
      }]
    }
  ]);
  

  // State to track the rooms and their corresponding bed counts
  const [rooms, setRooms] = useState([{ id: 1, bedCount: 1 }]);

  // Function to add a new room
  const addNewRoom = () => {
    const newRoomId = rooms.length + 1;
    setRooms([...rooms, { id: newRoomId, bedCount: 1 }]);
  };

  // Function to remove a room (except the first room)
  const removeRoom = (roomId) => {
    if (roomId === 1) {
      // Prevent removing the first room
      return;
    }
    const updatedRooms = rooms.filter((room) => room.id !== roomId);
    setRooms(updatedRooms);
  };

  // Function to add a bed section for a specific room
  const addBedSection = (roomId) => {
    const updatedRooms = rooms.map((room) => {
      if (room.id === roomId) {
        return { ...room, bedCount: room.bedCount + 1 };
      }
      return room;
    });
    setRooms(updatedRooms);
  };

  // Function to render bed sections for a specific room
  const renderBedSections = (roomId) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return null;

    const bedSections = [];

    // Always render at least one bed section
    bedSections.push(
      <div className="admin-partner__popup-edit-label--wrapper" key={`bed_1`}>
        <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
          <label htmlFor={`room_type_${room.id}_bed_type_1`} className="admin-partner__popup-edit-caption">Bed type</label>
          <select
            id={`room_type_${room.id}_bed_type_1`}
            name={`room_type_${room.id}_bed_type_1`}
            className="form-select goform-select admin-partner__popup-edit-dropdown"
            aria-label={`Bed type for Room ${room.id}`}
          >
            <option value={"Single"}>Single</option>
            <option value={"Double"}>Double</option>
            <option value={"Twin"}>Twin</option>
            <option value={"Twin/Double"}>Twin/Double</option>
            <option value={"Triple"}>Triple</option>
            <option value={"Quad"}>Quad</option>
            <option value={"Family"}>Family</option>
            <option value={"Suite"}>Suite</option>
          </select>
        </div>
        <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
          <label htmlFor={`room_type_${room.id}_amount_1`} className="admin-partner__popup-edit-caption">Number of bed</label>
          <select id={`room_type_${room.id}_amount_1`} name={`room_type_${room.id}_amount_1`} className="form-select goform-select" aria-label="star rating select">
            {Array.from({ length: 10 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                {index + 1}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  

    for (let i = 2; i <= room.bedCount; i++) {
      bedSections.push(
        <div className="admin-partner__popup-edit-label--wrapper" key={`bed_${i}`}>
          <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
            <label htmlFor={`room_type_${room.id}_bed_type_${i}`} className="admin-partner__popup-edit-caption">Bed type</label>
            <select
              id={`room_type_${room.id}_bed_type_${i}`}
              name={`room_type_${room.id}_bed_type_${i}`}
              className="form-select goform-select admin-partner__popup-edit-dropdown"
              aria-label={`Bed type for Room ${room.id}`}
            >
              <option value={"Single"}>Single</option>
              <option value={"Double"}>Double</option>
              <option value={"Twin"}>Twin</option>
              <option value={"Twin/Double"}>Twin/Double</option>
              <option value={"Triple"}>Triple</option>
              <option value={"Quad"}>Quad</option>
              <option value={"Family"}>Family</option>
              <option value={"Suite"}>Suite</option>
            </select>
          </div>
          <div className="admin-partner__popup-edit-label admin-partner__popup-edit-label--dropdown">
            <label htmlFor={`room_type_${room.id}_amount_${i}`} className="admin-partner__popup-edit-caption">Number of bed</label>
            <select id={`room_type_${room.id}_amount_${i}`} name={`room_type_${room.id}_amount_${i}`} className="form-select goform-select" aria-label="star rating select">
              {Array.from({ length: 10 }, (_, index) => (
                <option key={index + 1} value={index + 1}>
                  {index + 1}
                </option>
              ))}
            </select>
          </div>
        </div>
      );
    }

    return bedSections;
  };

  return (
    <>
      <div className="modal fade" id="addModal" tabIndex={-1} aria-labelledby="addModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal admin-partner__add-modal">
          <div className="modal-content admin-partner__add-modal-content">
            <div className="admin-partner__popup-edit">
              <div className="admin-partner__popup-edit-content">
                <h5>Add New</h5>
                <div className="admin-partner__popup-add-label">
                  <label htmlFor="room_name" className="admin-partner__popup-edit-caption">Category Name</label>
                  <input name="room_name" type="text" placeholder='Standard Room' className="form-control goform-input admin-partner__popup-edit-input" id="room_name"/>
                </div>
                {rooms.map((room) => (
                  <div className="admin-partner__popup-edit-wrapper" key={`room_${room.id}`}>
                    <div className="admin-partner__popup-edit-title">
                      <p className="admin-partner__property-content-title--md">Room {room.id}</p>
                      {room.id !== 1 && ( // Allow removal of rooms except the first one
                        <button
                          type="button"
                          className="admin-partner__popup-btn-delete"
                          onClick={() => removeRoom(room.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                    <div className="admin-partner__popup-add-label">
                      <label htmlFor={`room_type_${room.id}`} className="admin-partner__popup-edit-caption">Room Name</label>
                      <input type="text" placeholder='Double or Twin Room' className="form-control goform-input admin-partner__popup-edit-input" id={`room_type_${room.id}`} name={`room_type_${room.id}`}/>
                    </div>
                    <div className="admin-partner__popup-edit-separator"></div>
                    <div className="admin-partner__popup-add-label">
                      <label htmlFor={`room_type_${room.id}_total`} className="admin-partner__popup-edit-caption">Number of Room</label>
                      <input type="number" min={0} placeholder='15' className="form-control goform-input admin-partner__popup-edit-input" id={`room_type_${room.id}_total`} name={`room_type_${room.id}_total`}/>
                    </div>
                    <div className="admin-partner__popup-edit-separator"></div>
                    <div className="admin-partner__popup-add-label">
                      <label htmlFor={`room_type_${room.id}_size`} className="admin-partner__popup-edit-caption">Room Size</label>
                      <input type="text" min={0} placeholder='20 meters' className="form-control goform-input admin-partner__popup-edit-input" id={`room_type_${room.id}_size`} name={`room_type_${room.id}_size`}/>
                    </div>
                    <div className="admin-partner__popup-edit-separator"></div>
                    <div className="admin-partner__popup-add-label">
                      <label htmlFor={`room_type_${room.id}_price`} className="admin-partner__popup-edit-caption">Price</label>
                      <input type="number" min={0} placeholder='200' className="form-control goform-input admin-partner__popup-edit-input" id={`room_type_${room.id}_price`} name={`room_type_${room.id}_price`}/>
                    </div>
                    <div className="admin-partner__popup-edit-separator"></div>
                    {/* Render the bed sections for this room */}
                    {renderBedSections(room.id)}
                    {/* Button to add a new bed section for this room */}
                    <button type="button" className="admin-partner__popup-add-btn" onClick={() => addBedSection(room.id)} >
                      <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                      <p className="admin-partner__popup-add-btn-text">Add bed</p>
                    </button>
                    <div className="admin-partner__popup-edit-separator"></div>
                    <div className="admin-partner__popup-edit-label">
                      <label htmlFor={`room_type_${room.id}_guest_count`} className="admin-partner__popup-edit-caption">Guest Number</label>
                      <select id={`room_type_${room.id}_guest_count`} name={`room_type_${room.id}_guest_count`} className="form-select goform-select" aria-label="star rating select">
                        {Array.from({ length: 10 }, (_, index) => (
                          <option key={index + 1} value={index + 1}>
                            {index + 1}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="admin-partner__popup-edit-separator"></div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="checkbox" name="allroomCheckOptions" id="allroomCheck" />
                      <label className="form-check-label" htmlFor="allroomCheck">Set as Refundable</label>
                    </div>
                  </div>
                ))}
                {/* Button to add a new room */}
                <button type="button" className="admin-partner__popup-add-btn admin-partner__popup-add-btn--center" onClick={addNewRoom} >
                  <SVGIcon src={Icons.Plus} width={16} height={16} className="admin-partner__summary-header-icon" color="#1CB78D" />
                  <p className="admin-partner__popup-add-btn-text">Add new room</p>
                </button>
              </div>
              <div className="admin-partner__popup-button-bar">
                <button data-bs-dismiss="modal" type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--outline-green">
                  Cancel
                </button>
                <button type="button" className="admin-partner__room-btn--popup btn btn-md goform-button--fill-green">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const CancelModal = () => {
  const router = useRouter()

  return(
    <>
      <div className="modal fade" id="cancelationModal" tabIndex={-1} aria-labelledby="cancelationModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal">
          <div className="modal-content cancelation__modal-body">
            <div className="cancelation__modal-content">
              <div className="cancelation__modal-image">
                <SVGIcon src={Icons.CircleCancel} width={48} height={48} />
              </div>
              <div className="cancelation__modal-text">
                <h3>Delete Room</h3>
                <p className="cancelation__modal-desc">Deleted rooms cannot be returned, do you really want to delete it ?</p>
              </div>
            </div>
            <div className="cancelation__modal-footer">
              <button data-bs-dismiss="modal" className="btn btn-lg btn-outline-secondary cancelation__modal-button">Cancel</button>
              <button data-bs-dismiss="modal" className="btn btn-lg goform-button--fill-red cancelation__modal-button">Yes, Cancel</button>
            </div>            
          </div>
        </div>
      </div>
    </>
  )
}