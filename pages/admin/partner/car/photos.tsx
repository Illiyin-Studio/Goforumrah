import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import SVGIcon from "@/components/elements/icons";
import { Icons } from "@/types/enums";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { callAPI } from "@/lib/axiosHelper";
import { useRouter } from "next/router";
import LoadingOverlay from "@/components/loadingOverlay";
import { BlurPlaceholderImage } from "@/components/elements/images";
import placeholder from '@/public/images/placeholder.svg';

export default function PartnerCarPhotos() {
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
  );
}

interface CarFleetDataProps {
  id_car_business_fleet: number;
  car_brand: string;
  edition: string;
  model: string;
  car_fleet_photo: any[];
  created_at: string;
  fuel_type: string;
  id_car_business: number;
  price: number;
  price_pay: number;
  quantity: number;
  rented_count: number;
  total_car: number;
  transmission: string;
}

const PartnerCarPhotosContent = () => {
  const router = useRouter();
  const { id: id_car_business } = router.query;

  const [carFleetData, setCarFleetData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showRemoveButton, setShowRemoveButton] = useState<boolean>(false);
  const [idCarFleet, setIdCarCleet] = useState<number>(null)
  const inputFileRef = useRef(null);

  useEffect(() => {
    const fetchCarFleetData = async () => {
      const { ok, data, error } = await callAPI('/admin-car-business/fleet-photo/show', 'POST', { id_car_business: id_car_business }, true);
      try {
        if (ok) {
          setCarFleetData(data);
          setIsLoading(false);
        }
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchCarFleetData();
  }, [id_car_business]);

  const handleRemoveButton = () => { // For showing delete button
    setShowRemoveButton((prev) => !prev);
  };

  const handleAddPhotosClick = (idCarFleet) => { // For add photos
    setIdCarCleet(idCarFleet) // Set idCarFleet

    // Trigger input file click to open file dialog
    if (inputFileRef && inputFileRef.current) {
      inputFileRef.current.click();
    }

  };

  const handleDeletePhotos = () => { // For delete images
    console.log('deleted')
  }

  const handleFileInputChange = async (event, idCarFleet) => {
    const files = event.target.files;

    const formData = {
      id_car_business_fleet: idCarFleet,
      photos: [],
    };

    const promises = [];

    // Iterate over each file
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      console.log(file);

      const reader = new FileReader();

      promises.push(
        new Promise((resolve, reject) => {
          reader.onload = (e) => {
            const base64String = e.target.result;
            formData.photos.push(base64String);
            resolve(base64String);
          };

          reader.onerror = (error) => {
            reject(error);
          };

          reader.readAsDataURL(file); // Read the current file as a data URL
        })
      );
    }

    try {
      await Promise.all(promises);

      // Call your API to upload images for the current car
      const { status, data, ok, error } = await callAPI('/admin-car-business/fleet-photo/store', 'POST', formData, true);

      if (ok) {
        console.log(`Success API call for car ${idCarFleet}`, status, data, ok, error);

        window.location.reload()
      } else {
        // Handle failure case here
        console.log(`Failed API call for car ${idCarFleet}`, status, data, ok, error);
      }
    } catch (error) {
      console.error('Error reading files:', error);
    }
  };


  return (
    <form action="#" className="admin-partner__basic">
      {isLoading ? (
        <LoadingOverlay />
      ) : (
        <>
          <PartnerCarPhotosName
            carFleetDatas={carFleetData}
            handleDeletePhotos={handleDeletePhotos}
            handleRemoveButton={handleRemoveButton}
            handleAddPhotosClick={handleAddPhotosClick}
            isRemoveButton={showRemoveButton}
          />
          <PartnerPhotosForm
            carFleetData={carFleetData}
            idCarFleet={idCarFleet}
            inputFileRef={inputFileRef}
            handleFileInputChange={(event) => handleFileInputChange(event, idCarFleet)}
            handleAddPhotosClick={handleAddPhotosClick}
          />
          <PartnerCarEditButtons />
        </>
      )}
    </form>
  );
};

const PartnerCarPhotosName = (
  props: {
    carFleetDatas: CarFleetDataProps[];
    handleRemoveButton: () => void;
    handleDeletePhotos: () => void;
    handleAddPhotosClick: (idCarFleet: number) => void;
    isRemoveButton: boolean;
  }) => {
  const { carFleetDatas, handleRemoveButton, handleDeletePhotos, handleAddPhotosClick, isRemoveButton } = props;

  // Calculate total photo
  const totalPhoto = carFleetDatas.reduce((total, car) => total + car.car_fleet_photo.length, 0);

  return (
    <Fragment>
      <div className="admin-partner__basic-card">
        {carFleetDatas && carFleetDatas.length > 0 ? (
          carFleetDatas?.map((carFleetData, index) => (
            <div key={index} className="admin-partner__photos">
              <Fragment>
                <div className="admin-partner__photos-header">
                  <p className="admin-partner__photos-header-title">
                    {carFleetData?.car_brand} {carFleetData?.model} {carFleetData?.edition} {carFleetData?.id_car_business_fleet}
                  </p>
                  {isRemoveButton ? (
                    <div className="admin-partner__photos-header-buttons">
                      <button type="button" className="btn btn-outline-danger" onClick={handleRemoveButton}>Cancel</button>
                      <button type="button" className="btn btn-outline-success">Save</button>
                    </div>
                  ) : (
                    <div className="admin-partner__photos-header-buttons">
                      <button type="button" className="btn btn-outline-danger" onClick={handleRemoveButton}>Remove</button>
                      <button type="button" className="btn btn-outline-success" onClick={() => handleAddPhotosClick(carFleetData?.id_car_business_fleet)}>Add Photos</button>
                    </div>
                  )}
                </div>
                <div className="admin-partner__photos-list">
                  {carFleetData?.car_fleet_photo.length > 0 ? (
                    carFleetData?.car_fleet_photo.map((car, index) => (
                      <Fragment key={index}>
                        <div className="position-relative">
                          <BlurPlaceholderImage src={car.photo} className="admin-partner__detail-hotel__image-src" alt="" width={123} height={123} />
                          <button
                            className={`admin-partner__detail-hotel__image-button ${isRemoveButton ? 'show' : ''}`}
                            type="button"
                            onClick={handleDeletePhotos}
                          >
                            <SVGIcon src={Icons.Cancel} height={24} width={24} />
                          </button>
                        </div>
                      </Fragment>
                    ))
                  ) : (
                    <Fragment>
                      <div className="position-relative">
                        <BlurPlaceholderImage src={placeholder} className="admin-partner__detail-hotel__image-src" alt="" width={123} height={123} />
                      </div>
                    </Fragment>
                  )}
                </div>
              </Fragment>
            </div>
          ))
        ) : (
          <h5 className="d-flex justify-content-center align-items-center">
            Sorry, no car fleet data is available at the moment. We apologize for any inconvenience.
          </h5>
        )}
      </div>
    </Fragment>
  );
};

const PartnerCarEditButtons = () => {
  return (
    <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
      <Link href="/admin/partner/car/edit" className="btn btn-lg btn-outline-success">Cancel</Link>
      <Link href="/admin/partner/car/edit" className="btn btn-lg btn-success">Save</Link>
    </div>
  );
};

const PartnerPhotosForm = ({ carFleetData, inputFileRef, handleFileInputChange, handleAddPhotosClick, idCarFleet }) => {

  console.log('ID CAR FLEET : ', idCarFleet)

  return (
    <form action="#" className="d-none">
      <div key={carFleetData.id_car_business_fleet} className="form-group">
        <label htmlFor={`photos-${carFleetData.id_car_business_fleet}`}>Photos</label>
        <input
          type="file"
          className="form-control"
          id={`photos-${carFleetData.id_car_business_fleet}`}
          multiple
          accept="image/*"
          onChange={(event) => handleFileInputChange(event, idCarFleet)}
          ref={inputFileRef}
        />
        <button type="button" className="btn btn-outline-success" onClick={handleAddPhotosClick}>Add Photos</button>
      </div>
    </form>
  );
};


interface HotelAmenitiesItemProps {
  photos: string;
  remove: boolean;
}

const HotelAmenitiesItem = (props: HotelAmenitiesItemProps) => {
  const { photos, remove } = props;
  return (
    <p>{photos}</p>
  );
};
