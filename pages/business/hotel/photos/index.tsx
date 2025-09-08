import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/layout";
import InnerLayout from "@/components/business/hotel/layout";
import SVGIcon from "@/components/elements/icons";
import { Icons } from "@/types/enums";
import { getSession } from "next-auth/react";
import { callAPI } from "@/lib/axiosHelper";
import LoadingOverlay from "@/components/loadingOverlay";


export default function HotelPhotos({ propertyHotel }) {
  const router = useRouter();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true)

  const firstData = propertyHotel[0];
  const id_hotel = firstData?.id_hotel;

  // Get data photos
  useEffect(() => {
    if (!id_hotel) return;

    const getDataHotelPhotos = async () => {
      setLoading(true)
      const { ok, error, data } = await callAPI(
        `/hotel-photo/show`,
        "POST",
        { id_hotel },
        true
      );
      if (ok) {
        setPhotos(data);
      }
      setLoading(false)
    };

    getDataHotelPhotos();
  }, [id_hotel]);

  if (loading) {
    return <LoadingOverlay />;
  }

  console.log(photos)

  return (
    <Layout>
      <InnerLayout propertyHotel={propertyHotel}>
        <div className="container">
          <div className="admin-business__top-header">
            <div className="admin-business__top-header-wrapper">
              <h4 className="admin-business__top-header-title">
                Hotel Photos
              </h4>
              <div className="admin-business__top-header-toggle">
                <button
                  className="btn btn-md btn-success"
                  onClick={() => router.push("/business/hotel/photos/manage")}
                >
                  Manage Photos
                </button>
              </div>
            </div>
          </div>

          {/* Photos Grid */}
          <div className="hotel-photos">
            <div className="hotel-photos__grid">
              {photos.map((photo) => (
                <div className="hotel-photos__item" key={photo.id_hotel_photo}>
                  <div
                    className="hotel-photos__image"
                    style={{
                      backgroundImage: `url(${photo.photo})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  ></div>
                </div>
              ))}
            </div>

            {photos.length === 0 && (
              <div className="hotel-photos__empty">
                <SVGIcon
                  src={Icons.Image}
                  width={64}
                  height={64}
                  className="hotel-photos__empty-icon"
                />
                <h5 className="hotel-photos__empty-title">No photos found</h5>
                <p className="hotel-photos__empty-text">
                  Upload new photos to showcase your hotel.
                </p>
              </div>
            )}
          </div>
        </div>
      </InnerLayout>
    </Layout>
  );
}

export const getServerSideProps = async (ctx) => {
  const session = await getSession(ctx);

  const { ok, data } = await callAPI(
    "/hotel/list-property",
    "POST",
    { id_hotel_business: session?.user?.id },
    true
  );

  if (ok && data?.length) {
    return {
      props: {
        propertyHotel: data,
      },
    };
  } else {
    return {
      redirect: {
        permanent: false,
        destination: "/business/hotel/empty",
      },
    };
  }
};
