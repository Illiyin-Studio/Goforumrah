import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useDropzone } from 'react-dropzone';
import Layout from '@/components/layout';
import SVGIcon from '@/components/elements/icons';
import { Icons } from '@/types/enums';
import Link from 'next/link';
import { getSession } from 'next-auth/react';
import { callAPI } from '@/lib/axiosHelper';
import Navbar from '@/components/layout/navbar';
import LoadingOverlay from '@/components/loadingOverlay';

const HeaderManagePhotos = () => {
  return (
    <header className="hotel-photos-manage__header">
      <div className="car-dashboard__header">
        <div className="container car-dashboard__content-header">
          <Link className="d-flex gap-2 align-items-center" href={'/business/hotel/photos'}>
            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} color="#1CB78D" />
            <h4 className="car-dashboard__content-title-heading">Manage Hotel Photos</h4>
          </Link>
        </div>
      </div>
    </header>
  );
};

const ModalSaveValidation = ({ onConfirm }) => {
  return (
    <div className="modal fade" id="SaveValidation" tabIndex={-1} aria-labelledby="SaveValidationLabel" aria-hidden="true">
      <div className="modal-dialog cancelation__modal admin-reservation__modal">
        <div className="modal-content admin-reservation__modal-content">
          <div className="admin-reservation__modal-wrapper">
            <div className="admin-reservation__notification-icon admin-reservation__notification-icon--success">
              <SVGIcon src={Icons.CheckRoundedGreen} width={48} height={48} />
            </div>
            <div className="company-detail__popup-contents">
              <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Are you sure you want to save these photos?</h3>
              <p className="company-detail__content-caption--popup">If you agree, the hotel photos will be updated immediately</p>
            </div>
          </div>
          <div className="company-detail__button-list-group row">
            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <button type="button" data-bs-dismiss="modal" className="button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item">
                Cancel
              </button>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <button onClick={onConfirm} type="button" data-bs-dismiss="modal" className="button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form">
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ModalCancelValidation = ({ onCancel }) => {
  return (
    <div className="modal fade" id="CancelValidation" tabIndex={-1} aria-labelledby="CancelValidationLabel" aria-hidden="true">
      <div className="modal-dialog cancelation__modal admin-reservation__modal">
        <div className="modal-content admin-reservation__modal-content">
          <div className="admin-reservation__modal-wrapper">
            <div className="admin-reservation__notification-icon admin-reservation__notification-icon--success">
              <SVGIcon src={Icons.CheckRoundedGreen} width={48} height={48} />
            </div>
            <div className="company-detail__popup-contents">
              <h3 className="company-detail__content-title-heading company-detail__content-title-heading--popup">Are you sure you want to cancel changes?</h3>
              <p className="company-detail__content-caption--popup">If you agree, your changes will not be saved</p>
            </div>
          </div>
          <div className="company-detail__button-list-group row">
            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <button type="button" data-bs-dismiss="modal" className="button goform-button goform-button--outline-grey goform-button--large-text company-detail__button-list-item">
                Back
              </button>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <button onClick={onCancel} type="button" data-bs-dismiss="modal" className="button goform-button goform-button--fill-green goform-button--large-text company-detail__button-list-item company-detail__button-list-item--form">
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ManagePhotos = ({ propertyHotel }) => {
  const router = useRouter();
  const [originalPhotos, setOriginalPhotos] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [isRemoveShow, setIsRemoveShow] = useState(false);
  const [removedPhotos, setRemovedPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [beforeRemovePhotos, setBeforeRemovePhotos] = useState([]);

  const handleRemoveShow = () => {
    if (!isRemoveShow) {
      setBeforeRemovePhotos([...photos]);
    } else {
      setPhotos(beforeRemovePhotos);
      setRemovedPhotos([]);
    }
    setIsRemoveShow(!isRemoveShow);
  };

  const dropzoneOptions = {
    disabled: photos.length >= 5,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
    },
    maxFiles: 5,
    maxSize: 5000000, // 5MB
    multiple: true,
    onDropAccepted: useCallback((acceptedFiles) => {
      setUploadError('');
      acceptedFiles.forEach((file) => {
        const reader = new FileReader();

        reader.onabort = () => console.log('File reading was aborted');
        reader.onerror = () => console.log('File reading has failed');
        reader.onloadend = () => {
          const newPhotoId = -Math.floor(Math.random() * 1000) - 1;
          setPhotos(prevPhotos => [
            ...prevPhotos,
            {
              id_hotel_photo: newPhotoId,
              id_hotel: id_hotel,
              photo: reader.result.toString(),
              soft_delete: 0,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }
          ]);
        };
        reader.readAsDataURL(file);
      });
    }, []),
    onDropRejected: useCallback((rejectedFiles) => {
      const tooManyFiles = rejectedFiles.some(
        rejection => rejection.errors.some(err => err.code === 'too-many-files')
      );

      if (tooManyFiles) {
        setUploadError('Maximum 5 photos can be uploaded at once.');
      } else {
        setUploadError('Some files were rejected. Please check file size and type.');
      }
    }, []),
  };

  const { getRootProps, getInputProps } = useDropzone(dropzoneOptions);

  const handleRemovePhoto = (id: number) => {
    if (id > 0) {
      setRemovedPhotos(prev => [...prev, id]);
    }
    setPhotos(photos.filter(photo => photo.id_hotel_photo !== id));
  };

  const handleSaveChanges = async () => {
    setLoading(true);

    try {
      const newPhotos = photos.filter(photo => photo.id_hotel_photo < 0);
      const photosBase64 = newPhotos.map(photo => photo.photo);

      if (photosBase64.length > 0) {
        const { ok, error } = await callAPI(
          "/hotel-photo/store",
          "POST",
          {
            id_hotel,
            photos: photosBase64
          },
          true
        );

        if (!ok) {
          console.error("Error saving photos:", error);
        }
      }

      if (removedPhotos.length > 0) {
        for (const photoId of removedPhotos) {
          await callAPI(
            "/hotel-photo/delete",
            "POST",
            { id_hotel_photo: photoId },
            true
          );
        }
      }

      router.push('/business/hotel/photos');
    } catch (error) {
      console.error("Error in save operation:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/business/hotel/photos');
  };

  const firstData = propertyHotel[0];
  const id_hotel = firstData?.id_hotel;

  useEffect(() => {
    if (!id_hotel) return;

    const getDataHotelPhotos = async () => {
      setLoading(true)
      const { ok, data } = await callAPI(
        `/hotel-photo/show`,
        "POST",
        { id_hotel },
        true
      );
      if (ok) {
        setOriginalPhotos(data);
        setPhotos(data);
      }
      setLoading(false)
    };

    getDataHotelPhotos();
  }, [id_hotel]);

  const hasChanges = () => {
    if (removedPhotos.length > 0) return true;
    if (photos.length !== originalPhotos.length) return true;
    if (photos.some(photo => photo.id_hotel_photo < 0)) return true;
    return false;
  };

  if (loading) {
    return <LoadingOverlay />;
  }

  return (
    <Layout>
      <Navbar showHelp={false} hideAuthButtons={true} />
      <HeaderManagePhotos />
      <div className="container">
        <div className="hotel-photos-manage">
          <div className="hotel-photos-manage__content">
            <div className='hotel-photos-manage__content-header'>
              <h4 className="hotel-photos-manage__title">Hotel Photos</h4>

              <div className="hotel-photos-manage__actions">
                <button
                  type="button"
                  className={`btn ${isRemoveShow ? 'btn-outline-secondary' : 'btn-outline-danger'} btn-sm`}
                  onClick={handleRemoveShow}
                  disabled={photos.length === 0}
                >
                  {isRemoveShow ? 'Cancel' : 'Remove'}
                </button>

                {isRemoveShow ? (
                  <button
                    type="button"
                    className="btn btn-outline-success btn-sm hotel-photos-manage__button"
                    onClick={() => {
                      setIsRemoveShow(false);
                      setOriginalPhotos([...photos]);
                    }}
                  >
                    Save
                  </button>
                ) : (
                  <div {...getRootProps()} className="d-inline-block">
                    <button
                      type="button"
                      className="btn btn-outline-success btn-sm hotel-photos-manage__button"
                      disabled={photos.length >= 5}
                    >
                      Add Photos
                    </button>
                    <input {...getInputProps()} />
                  </div>
                )}
              </div>
            </div>

            {/* Display upload error if any */}
            {uploadError && (
              <div className="alert alert-danger mt-2" role="alert">
                {uploadError}
              </div>
            )}

            {/* Photo Upload Drop Zone - Show when no photos */}
            {photos.length > 0 ? (
              <div
                style={{ display: 'none' }}
                {...getRootProps()}
                className="hotel-photos-manage__dropzone"
              >
                <SVGIcon
                  src={Icons.Upload}
                  width={48}
                  height={48}
                  className="hotel-photos-manage__dropzone-icon"
                />
                <h5 className="hotel-photos-manage__dropzone-title">Drag & Drop Photos Here</h5>
                <p className="hotel-photos-manage__dropzone-text">or</p>
                <button className="btn btn-success">
                  Browse Files
                </button>
                <input {...getInputProps()} />
                <p className="hotel-photos-manage__dropzone-note">
                  Maximum file size: 5MB. Formats: JPG, PNG
                </p>
              </div>
            ) : (
              <div
                {...getRootProps()}
                className="hotel-photos-manage__dropzone"
              >
                <SVGIcon
                  src={Icons.Upload}
                  width={48}
                  height={48}
                  className="hotel-photos-manage__dropzone-icon"
                />
                <h5 className="hotel-photos-manage__dropzone-title">Drag & Drop Photos Here</h5>
                <p className="hotel-photos-manage__dropzone-text">or</p>
                <button className="btn btn-success">
                  Browse Files
                </button>
                <input {...getInputProps()} />
                <p className="hotel-photos-manage__dropzone-note">
                  Maximum file size: 5MB. Formats: JPG, PNG
                </p>
              </div>
            )}

            {/* Photos Grid */}
            {photos.length > 0 && (
              <div className="hotel-photos-manage__grid">
                {photos.map((photo) => (
                  <div key={photo.id_hotel_photo} className="hotel-photos-manage__item">
                    <div
                      className="hotel-photos-manage__item-image"
                      style={{
                        backgroundImage: `url('${photo.photo}')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                      }}
                    ></div>
                    {isRemoveShow && (
                      <div
                        onClick={() => handleRemovePhoto(photo.id_hotel_photo)}
                        className="hotel-photos-manage__item-remove"
                      >
                        <SVGIcon src={Icons.CloseIcon} width={12} height={12} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="hotel-photos-manage__footer">
            <button
              type="button"
              className="button goform-button goform-button--outline-green hotel-photos-manage__button"
              data-bs-toggle="modal"
              data-bs-target="#CancelValidation"
            >
              Cancel
            </button>
            <button
              type="button"
              className="button goform-button goform-button--fill-green hotel-photos-manage__button"
              data-bs-toggle="modal"
              data-bs-target="#SaveValidation"
              disabled={loading || !hasChanges()}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modals */}
      <ModalSaveValidation onConfirm={handleSaveChanges} />
      <ModalCancelValidation onCancel={handleCancel} />
    </Layout>
  );
};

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

export default ManagePhotos;
