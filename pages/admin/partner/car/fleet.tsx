import { useState, useEffect } from "react"
import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { useRouter } from "next/router"
import { callAPI } from '@/lib/axiosHelper'
import LoadingOverlay from "@/components/loadingOverlay"

export default function PartnerCarFleet()  {    
  const router = useRouter()
  const {id : id_car_business } = router.query;

  //Retrive Data from API
  const [carFleetData, setCarFleetData] = useState(null);
  const [carFleetLoading, setCarFleetLoading] = useState(true);
  const [carFleetError, setCarFleetError] = useState(null);


  useEffect(() => {
    if (!id_car_business) return

    // Check if carFleetData already available
    if (carFleetData) return;

    const fetchCarFleet = async () => {
      try {
        const { status, data, ok, error } = await callAPI('/car-business/fleet/show', 'POST', { id_car_business: id_car_business }, true);
        setCarFleetData(data);
        setCarFleetLoading(false);
      } catch (error) {
        setCarFleetError(error);
        setCarFleetLoading(false);
      }
    };

    fetchCarFleet();
  }, [id_car_business]);


  if (carFleetLoading) {
    return <LoadingOverlay />;
  }

  if (carFleetError) {
    return <div>Error Fetching Data</div>;
  }

  console.log("data : ", carFleetData)

  return (
    <Layout>
      <AdminLayout enableBack={true} pageTitle="Fleet">
        <div className="admin-partner__detail">      
          <div className="container">    
            <form action="#" className="admin-partner__fleet">   
              <div className="admin-partner__fleet-card">
                <div className="admin-partner__fleet-header">
                  <p className="admin-partner__fleet-header-title">Add car</p>
                  <button type="button" className="admin-partner__fleet-header-button btn btn-outline-success">
                    <SVGIcon src={Icons.Plus} className="" width={18} height={18}/>
                    Add New
                  </button>
                </div>
              </div>
              {carFleetData.map((data, index) => {
                return (
                  <>
                  <div key={index} className="admin-partner__fleet-card">
                    <div className="admin-partner__fleet-card--header">
                      <h5 className="admin-partner__fleet-car--name">{data?.car_brand} {data?.model} {data?.edition}</h5>
                      <button type="button" className="btn btn-md btn-outline-success">Edit</button>
                    </div>
                    <div className="admin-partner__fleet-body">
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor="fleet-fuel_type">Fuel type :</label>
                        <select name="fuel_type" id="fleet-fuel_type" value={data?.fuel_type}>
                          <option value="Hydrogen">Hydrogen</option>
                          <option value="Petrol">Petrol</option>
                          <option value="Diesel">Diesel</option>
                        </select>
                      </div>
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor="fleet-car_brand">Car Brand</label>
                        <select name="car_brand" id="fleet-car_brand" value={data?.car_brand}>
                          <option value="BMW">BMW</option>
                          <option value="Mercedez">Mercedez</option>
                          <option value="Toyota">Toyota</option>
                        </select>
                      </div>
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor="fleet-model">Model</label>
                        <select name="model" id="fleet-model" value={data?.model}>
                          <option value="1 Series">Series 1</option>
                          <option value="2 Series">Series 2</option>
                          <option value="3 Series">Series 3</option>
                        </select>
                      </div>
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor="fleet-edition">Edition</label>
                        <select name="edition" id="fleet-edition" value={data?.edition}>
                          <option value="11 6i 5dr">1 1 6i 5dr</option>
                          <option value="2022">2022</option>
                          <option value="All New">All New</option>
                        </select>
                      </div>
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor="fleet-transmission">Transmition</label>
                        <select name="transmission" id="fleet-transmission" value={data?.transmission}>
                          <option value="Automatic">Automatic</option>
                          <option value="Manual">Manual</option>          
                        </select>
                      </div>
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor="fleet-aircon">Aircon</label>
                        <select name="aircon" id="fleet-aircon" value={data?.aircon}>
                          <option value="1">Yes</option>
                          <option value="0">No</option>          
                        </select>
                      </div>
                    </div>
                  </div>
                  </>
                )
              })}
              <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                  <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
                  <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
              </div>
            </form>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}