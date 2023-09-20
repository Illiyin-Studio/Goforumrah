import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/router"
import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { callAPI } from '@/lib/axiosHelper'
import { useSession } from 'next-auth/react'
import { BlurPlaceholderImage } from "@/components/elements/images"
import placeholder from '@/public/images/placeholder.svg'
import { co } from "@fullcalendar/core/internal-common"


export default function PartnerHotelDetail()  {   
  const router = useRouter()
  const { id_hotel } = router.query;
  
  //Retrive Data from API
  const [hotelData, setHotelData] = useState(null);
  const [hotelLoading, setHotelLoading] = useState(true);
  const [hotelError, setHotelError] = useState(null);
  const [enableRemovePhoto, setEnableRemovePhoto] = useState<boolean>(false);

  
  const [selectedRoom, setSelectedRoom] = useState(null); // Step 1: Create state for selected room
  const inputFileRef = useRef(null); // Create a ref for the input file

  const fetchHotelData = async () => {
    try {
      const { status, data, ok, error } = await callAPI('/hotel-layout-photo/show-v2','POST',{ id_hotel: id_hotel },true);
      setHotelData(data);
      setHotelLoading(false);
    } catch (error) {
      setHotelError(error);
      setHotelLoading(false);
    }
  };
  
  useEffect(() => {
    if(!id_hotel) return;
    if (hotelData) return;
    fetchHotelData();
  }, [id_hotel]);
  
  const onActionForm = async () => {  
    fetchHotelData();
    window.scrollTo({ top: 0, behavior: 'auto' })
  };

  if (hotelLoading) {
    return <div>Loading...</div>;
  }

  if (hotelError) {
    return <div>Error Fetching Data</div>;
  } 

  const handleAddPhotosClick = (room) => { // Step 2: Update the function to accept room data
    setSelectedRoom(room); // Set the selected room data

    // Ensure that inputFileRef is set before accessing its current property
    if (inputFileRef && inputFileRef.current) {
      inputFileRef.current.click();
    }
  };
      
  console.log("hotelData", hotelData)

  return (
    <Layout>
      <AdminLayout pageTitle="Photos" enableBack={true}>
        <div className="admin-partner__detail">      
          <div className="container">    
            <div className="admin-partner__basic">   
              {Object.keys(hotelData).map((roomName) => {
                const rooms = hotelData[roomName];                                              
                return (
                  <>
                    <div key={roomName} className="admin-partner__basic-card">      
                      <h5>{roomName}</h5>
                      <div className="admin-partner__photos">
                        {rooms.map((room, index) => {        
                          // const [enableRemovePhoto, setEnableRemovePhoto] = useState<boolean>(false);
                          return(
                            <>
                              <div className="admin-partner__photos-header">
                                <p className="admin-partner__photos-header-title">
                                  {room.room_type}            
                                </p>
                                <div className="admin-partner__photos-header-buttons">                                  
                                  {!enableRemovePhoto && (
                                    <>
                                      <button type="button" className="btn btn-outline-danger" onClick={() => setEnableRemovePhoto(true)}>Remove Photos</button>
                                      <button type="button" className="btn btn-outline-success" onClick={() => handleAddPhotosClick(room)}>Add Photos</button>
                                    </>
                                  )}
                                  {enableRemovePhoto && (
                                    <>                                  
                                      <button type="button" className="btn btn-outline-success" onClick={() => setEnableRemovePhoto(false)}>Save</button>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="admin-partner__photos-list">
                                {room.hotel_layout_photo?.slice(0, 5).map((photo, photoIndex) => {

                                    return(
                                      <HotelLayoutPhotos photos={photo?.photo || ''} remove={enableRemovePhoto} key={photoIndex} />
                                    )
                                  }
                                )}
                              </div>
                            </>
                          )
                        }
                        )}
                      </div>
                    </div>    
                  </>  
                )
              })}
              <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                <Link href="/admin/partner/hotel/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
                <Link href="/admin/partner/hotel/edit" className="btn btn-lg btn-success">Save</Link>
              </div>     
            </div>
          </div>
        </div>      
      </AdminLayout>
      {selectedRoom && (
        <PartnerPhotosForm
          idHotelLayout={selectedRoom.id_hotel_layout}
          totalPhotos={selectedRoom.hotel_layout_photo.length}
          inputFileRef={inputFileRef} 
          onActionForm={onActionForm}
        />
      )}
    </Layout>
  )
}

const PartnerPhotosForm = ({idHotelLayout, totalPhotos, inputFileRef, onActionForm}) => {
  totalPhotos = totalPhotos || 0;
  console.log("idHotelLayout", idHotelLayout)
  console.log("totalPhotos", totalPhotos)

  // Initialize formData as an empty array
  const [formData, setFormData] = useState({
    id_hotel_layout: idHotelLayout || null,
    photos: []
  });

  // Use the input file ref to trigger the file input
  const handleAddPhotosClick = () => {
    if (inputFileRef && inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  const handleFileInputChange = (event) => {
    const files = event.target.files;
    const promises = [];
    
    // Calculate the maximum number of images allowed
    const maxImages = 5 - totalPhotos;
    console.log("maxImages", maxImages)
    
    for (let i = 0; i < files.length && i < maxImages; i++) {
      const file = files[i];
    
      // Use FileReader to read the selected file as base64
      const reader = new FileReader();
    
      promises.push(
        new Promise((resolve, reject) => {
          reader.onload = (e) => {
            const base64String = e.target.result;
            resolve(base64String);
          };
    
          reader.onerror = (error) => {
            reject(error);
          };
    
          reader.readAsDataURL(file);
        })
      );
    }
    
    // Once all files are processed, set the imageArray state
    Promise.all(promises)
      .then((base64Array) => {
        // Append the base64-encoded images to the photos array in formData
        setFormData((prevFormData) => ({
          ...prevFormData,
          photos: [...prevFormData.photos, ...base64Array],
        }));
      })
      .catch((error) => {
        console.error('Error reading files:', error);
      });
  };


  // Use another useEffect to trigger handleSubmit when formData.photos reaches the desired length
  useEffect(() => {
    const maxImages = 5 - totalPhotos;
    if (formData.photos.length <= maxImages) {
      handleSubmit(event);
    }
  }, [formData.photos]);

  const handleSubmit = async (event) => {
    const { status, data, ok, error } = await callAPI('/hotel-layout-photo/store', 'POST', formData, true)
    console.log(status, data, ok, error);
    if (ok) {
      console.log("success api handle submit admin partner layout photo store", status, data, ok, error);
      // Call onActionForm to refetch hotel data and scroll to the top
      onActionForm();
    } else {
      console.log("fail to handle submit post api admin partner layout photo store", status, data, ok, error);
    }
  };

  return (
    <form action="#" className="d-none">
      {/* input file multiple */}
      <div className="form-group">
        <label htmlFor="photos">Photos</label>
        {/* input only image multiple */}
        <input type="file" className="form-control" id="photos" multiple accept="image/*" onChange={handleFileInputChange} ref={inputFileRef}/>
        <button type="button" className="btn btn-outline-success" onClick={handleAddPhotosClick}>Add Photos</button>
      </div>
    </form>
  )
}


interface HotelLayoutPhotosProps {
  photos: string
  remove: boolean
}

const HotelLayoutPhotos = (props: HotelLayoutPhotosProps) => {
  const {photos, remove} = props  

  return(
    <div className="admin-partner__detail-hotel__image">
      <BlurPlaceholderImage src={photos || placeholder} className="admin-partner__detail-hotel__image-src" alt="" width={123} height={123} />
      <button className={`admin-partner__detail-hotel__image-button ${remove ? 'show':''}`} type="button">
        <SVGIcon src={Icons.Cancel} height={24} width={24} />
      </button>
    </div>
  )
}