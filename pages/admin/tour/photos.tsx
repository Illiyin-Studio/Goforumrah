import { Fragment, useEffect, useState } from "react";
import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import Link from "next/link";
import { Icons } from "@/types/enums";
import { cl } from "@fullcalendar/core/internal-common";
import React from "react";
import placeholder from "@/public/images/placeholder.svg";
import SVGIcon from "@/components/elements/icons";
import { callAPI } from "@/lib/axiosHelper";
import LoadingOverlay from "@/components/loadingOverlay";
import { parse } from "path";
import Router from "next/router";
import { BlurPlaceholderImage } from "@/components/elements/images";

export default function PackagePhoto() {
    const [tourPackagePhotos, setTourPackagePhotos] = useState<any>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    // State to track whether the "Edit" button is pressed
    const [isEditing, setIsEditing] = useState(false);



    // Function to toggle editing mode
    const toggleEditing = () => {
        setIsEditing(!isEditing);
    };

    // Photos

    const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;

        const convertToBase64 = (file) => {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();

                reader.onload = () => {
                    resolve(reader.result);
                };

                reader.onerror = reject;

                reader.readAsDataURL(file);
            });
        };

        const uploadedPhotos = await Promise.all(
            Array.from(files).map(async (file) => {
                const base64String = await convertToBase64(file);
                return base64String;
            })
        );

        setTourPackagePhotos([...tourPackagePhotos, ...uploadedPhotos]);
    };

    const handleDeletePhoto = (index) => {
        const updatedPhotos = [...tourPackagePhotos];
        updatedPhotos.splice(index, 1);
        setTourPackagePhotos(updatedPhotos);
    };

    const getPhotosData = async () => {
        setIsLoading(true);

        // Get id_tour_package from the router
        const router = Router;
        const { id: id_tour_package } = router.query;

        try {
            // Get detail tour package from API
            const { ok, data, error } = await callAPI("/tour-package/tour-details", "POST", { id_tour_package }, true);

            if (ok) {
                console.log("data", data);
                // Set data to tourPackagePhotos
                setTourPackagePhotos(data.tour_photos.map(photo => photo.photo));
                console.log('photos data :', tourPackagePhotos);
            } else {
                console.error("Failed to fetch tour package data:", error);
            }
        } catch (error) {
            console.error("An error occurred while getting tour package data:", error);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSave = async () => {
        setIsLoading(true);

        try {
            // After store facilities, store the photos and retrieve id_tour_package from API response\
            const router = Router;
            const { id: id_tour_package } = router.query;

            const photosArray = tourPackagePhotos.map((photo) => ({
                photo: photo,
            }));

            const payloadPhotos = {
                id_tour_package: id_tour_package,
                photos: photosArray,
            };

            const {
                ok: photosOk,
                data: photosData,
                error: photosError,
            } = await callAPI(
                "/tour-package/photos-store",
                "POST",
                payloadPhotos,
                true
            );

            if (photosOk) {
                console.log("Photos data stored successfully");
            } else {
                console.error("Failed to store photos data:", photosError);
            }

            setIsLoading(false);
        } catch (error) {
            console.error("An error occurred while storing data:", error);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getPhotosData();
    }, [])

    return (
        <Layout>
            <AdminLayout pageTitle="Photos" enableBack={true}>
                <div className="admin-partner__detail">
                    <div className="container">
                        <form action="" className="admin-partner__car-edit">
                            {isLoading ? (
                                <LoadingOverlay />
                            ) : (
                                <Fragment>
                                    <TourPackage
                                        handlePhotoChange={handlePhotoChange}
                                        handleDeletePhoto={handleDeletePhoto}
                                        tourPackagePhotos={tourPackagePhotos}
                                        isEditing={isEditing}
                                    />
                                </Fragment>
                            )}

                            <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                                <button
                                    type="button"
                                    className="btn btn-lg btn-primary ml-2"
                                    onClick={toggleEditing}
                                >
                                    {isEditing ? "Done" : "Edit"}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-lg btn-success"
                                    onClick={handleSave}
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </AdminLayout>
        </Layout>
    );
}

// Interface Props
interface TourPackageProps {
    tourPackagePhotos: string[];
    handlePhotoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleDeletePhoto: (index: number) => void;

}

// Tour Package
const TourPackage = (props: TourPackageProps & { isEditing: boolean }) => {
    const {
        tourPackagePhotos,
        handleDeletePhoto,
        handlePhotoChange,
        isEditing
    } = props;

    // State to track whether an image has been edited
    const [editedIndexes, setEditedIndexes] = useState<number[]>([]);

    // Function to mark an image as edited
    const markAsEdited = (index: number) => {
        if (!editedIndexes.includes(index)) {
            setEditedIndexes([...editedIndexes, index]);
        }
    };

    return (
        <div className="admin-partner__fleet-card">
            <div className="admin-partner__fleet-body-block">
                <label htmlFor="tour-upload-photo">Add Photo</label>
                <input
                    type="file"
                    id="tour-upload-photo"
                    name="tour-upload-photo"
                    className="form-control"
                    onChange={(e) => {
                        handlePhotoChange(e);
                        markAsEdited(tourPackagePhotos.length); // Use a unique index for each new image
                    }}
                    multiple
                    accept="image/*"
                />
                <br />
            </div>
            <div className="admin-partner__photos">
                <label>Already Uploaded Photos</label>
                <div className="admin-partner__photos-list">
                    {tourPackagePhotos?.map((photo, index) => (
                        <div
                            key={index}
                            className="admin-partner__photos-list position-relative"
                        >
                            <img
                                src={photo || placeholder}
                                alt={`Preview ${index}`}
                                className="admin-partner__detail-hotel__image-src "
                                width={123}
                                height={123}
                            />
                            {isEditing && (
                                <button
                                    type="button"
                                    className="admin-partner__detail-hotel__image-button show position-absolute"
                                    onClick={() => handleDeletePhoto(index)}
                                >
                                    <SVGIcon src={Icons.Cancel} height={24} width={24} />
                                </button>
                            )}
                        </div>
                    ))}
                    {tourPackagePhotos.length === 0 && (
                        <div className="admin-partner__photos-list position-relative">
                            <BlurPlaceholderImage
                                src={placeholder}
                                className="admin-partner__detail-hotel__image-src"
                                alt=""
                                width={123}
                                height={123}
                            />
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};