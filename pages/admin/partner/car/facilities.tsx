import { useState, useEffect } from "react"
import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { useRouter } from "next/router"
import { callAPI } from '@/lib/axiosHelper'
import LoadingOverlay from "@/components/loadingOverlay"

export default function PartnerHotelDetail()  {      
  const router = useRouter()
  const {id : id_car_business } = router.query;

  //Retrive Data from API
  const [carFacilitiesData, setCarFacilitiesData] = useState(null);
  const [carFacilitiesLoading, setCarFacilitiesLoading] = useState(true);
  const [carFacilitiesError, setCarFacilitiesError] = useState(null);

  const fetchCarFacilities = async () => {
    try {
      const { status, data, ok, error } = await callAPI('/admin-car-business/fleet-facilities/show', 'POST', { id_car_business: id_car_business }, true);
      setCarFacilitiesData(data);
      setCarFacilitiesLoading(false);
    } catch (error) {
      setCarFacilitiesError(error);
      setCarFacilitiesLoading(false);
    }
  };

  useEffect(() => {
    if (!id_car_business) return
    fetchCarFacilities();
  }, [id_car_business]);

  if (carFacilitiesLoading) {
    return <LoadingOverlay />;
  }

  if (carFacilitiesError) {
    return <div>Error Fetching Data</div>;
  }

  console.log("carFacilitiesData : ", carFacilitiesData)

  return (
    <Layout>
      <AdminLayout pageTitle="Facilities" enableBack={true}>
        <div className="admin-partner__detail">      
          <div className="container">    
            <div className="admin-partner__basic">    
              <div className="admin-partner__basic-card">              
                {carFacilitiesData?.map((item, index) => (
                  <div key={index} className="admin-partner__amenities">
                    <div className="admin-partner__amenities-header">
                      <p className="admin-partner__amenities-header-title">
                        {item?.car_brand} {item?.model} {item?.edition}
                      </p>
                      <button type="button" className="btn btn-outline-success" data-bs-toggle="modal" data-bs-target="#facilitesEditModal">Edit</button>
                    </div>
                    <div className="admin-partner__amenities-list">
                      {item?.car_fleet_facilities?.map((facility, index) => (
                        <CarFacilitiesItem name={`${facility?.name_facility} ${facility?.amount === null ? '' : `(${facility?.amount})`}`} available={facility?.status === 1 ? true : false} />
                      ))}                          
                    </div>
                  </div>  
                ))}                               
              </div>    
              <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                  <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
                  <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
              </div>
              <div className="modal fade" id="facilitesEditModal" tabIndex={-1} aria-labelledby="facilityLabel" aria-hidden="true">      
                <div className="modal-dialog ">
                  <div className="modal-content admin-partner__amenities-modal">
                    <div className="admin-partner__amenities-modal__body">
                      <h5 className="admin-partner__amenities-modal__header">Edit</h5>
                      <div  className="admin-partner__amenities-modal__content">
                        <label htmlFor="Seat" className="admin-partner__amenities-modal__content-item admin-partner__amenities-modal__content-item--text">      
                          <input type="number" min={0} name="hotel-facilities" id="Seat" defaultValue={null} className="form-text-input" placeholder="Number of Seat"/>
                        </label>     
                        <label htmlFor="Doors" className="admin-partner__amenities-modal__content-item admin-partner__amenities-modal__content-item--text">      
                          <input type="number" min={0} name="hotel-facilities" id="Doors" defaultValue={null} className="form-text-input" placeholder="Number of Doors"/>
                        </label>    
                        <label htmlFor="TransmissonManual" className="admin-partner__amenities-modal__content-item">      
                          <p>Manual</p>
                          <input type="radio" name="hotel-facilities" id="TransmissonManual" defaultValue={null} className="form-check-input"/>
                        </label>   
                        <label htmlFor="TransmissonAutomatic" className="admin-partner__amenities-modal__content-item">      
                          <p>Automatic</p>
                          <input type="radio" name="hotel-facilities" id="TransmissonAutomatic" defaultValue={null} className="form-check-input"/>
                        </label>   
                        <label htmlFor="AirCondition" className="admin-partner__amenities-modal__content-item">      
                          <p>Air Condition</p>
                          <input type="checkbox" name="hotel-facilities" id="AirCondition" defaultValue={null} className="form-check-input"/>
                        </label>     
                        <label htmlFor="Baggage" className="admin-partner__amenities-modal__content-item">      
                          <p>Baggage</p>
                          <input type="checkbox" name="hotel-facilities" id="Baggage" defaultValue={null} className="form-check-input"/>
                        </label>   
                        <label htmlFor="Wifi" className="admin-partner__amenities-modal__content-item">      
                          <p>Wifi</p>
                          <input type="checkbox" name="hotel-facilities" id="Wifi" defaultValue={null} className="form-check-input"/>
                        </label>  
                        <label htmlFor="BabySeat" className="admin-partner__amenities-modal__content-item">      
                          <p>Baby Seat</p>
                          <input type="checkbox" name="hotel-facilities" id="BabySeat" defaultValue={null} className="form-check-input"/>
                        </label> 
                        <label htmlFor="ChildSeat" className="admin-partner__amenities-modal__content-item">      
                          <p>Child Seat</p>
                          <input type="checkbox" name="hotel-facilities" id="ChildSeat" defaultValue={null} className="form-check-input"/>
                        </label> 
                      </div>
                    </div>
                    <div className="admin-partner__amenities-modal__footer">
                      <button type="button" data-bs-dismiss="modal" aria-label="Close" className="btn btn-lg btn-outline-success">Cancel</button>
                      <button type="button" data-bs-dismiss="modal" aria-label="Close" className="btn btn-lg btn-success">Save</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}

interface CarFacilitiesItemProps {
  name: string
  available: boolean
}

const CarFacilitiesItem = (props: CarFacilitiesItemProps) => {
  const {name, available} = props
  return(
    <label htmlFor={""} className="admin-partner__amenities-item">
      {props.available &&
        <SVGIcon src={Icons.Check} width={20} height={20} className="admin-partner__amenities-item--available" />      
      }
      {!props.available &&
        <SVGIcon src={Icons.Cancel} width={20} height={20} className="admin-partner__amenities-item--unavailable" />      
      }
      <p>{name}</p>      
    </label>
  )
}