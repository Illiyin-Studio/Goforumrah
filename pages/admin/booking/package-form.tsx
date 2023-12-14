import { useEffect, useState } from "react";
import Layout from "@/components/layout";
import AdminLayout from "@/components/admin/layout";
import Link from "next/link";

export default function NewPackageForm() {
  /** Tour package state */
  const [tourPackageInfoFields, setTourPackageInfoFields] = useState([
    { title: "", description: "" },
  ]);

  const addMoreTourPackageInfoField = () => {
    setTourPackageInfoFields([
      ...tourPackageInfoFields,
      { title: "", description: "" },
    ]);
  };

  const handleTourPackageInfoChange = (index, field, value) => {
    const updatedFields = [...tourPackageInfoFields];
    updatedFields[index][field] = value;
    setTourPackageInfoFields(updatedFields);
  };
  /** End Tour package state & Func */

  /** Tour package plan & Location state */
  const [tourPackagePlans, setTourPackagePlans] = useState([
    {
      typePlan: "",
      planName: "",
      price: "",
      totalDay: "",
      city: "",
      orderDay: "",
      location: "",
      locationActivity: "",
    },
  ]);

  const handleAddMore = () => {
    setTourPackagePlans((prevPlans) => [
      ...prevPlans,
      {
        typePlan: "",
        planName: "",
        price: "",
        totalDay: "",
        city: "",
        orderDay: "",
        location: "",
        locationActivity: "",
      },
    ]);
  };
  /** End Tour package plan & Location state & Func */

  /** Tour package facilities state */
  const [facilities, setFacilities] = useState([
    { name: "", photo: "", included: false },
  ]);

  const handleAddMoreFacility = () => {
    setFacilities([...facilities, { name: "", photo: "", included: false }]);
  };

  const handleFacilityChange = (index, field, value) => {
    const updatedFacilities = [...facilities];
    updatedFacilities[index][field] = value;
    setFacilities(updatedFacilities);
  };
  /** End Tour package facilities state & Func */

  return (
    <Layout>
      <AdminLayout pageTitle="Package Form" enableBack={true}>
        <div className="admin-partner__detail">
          <div className="container">
            <form action="" className="admin-partner__car-edit">
              <div className="admin-partner__fleet-card">
                <div className="admin-partner__fleet-card--header">
                  <h5>Tour Package</h5>
                </div>
                <div className="admin-partner__fleet-body--tour-package">
                  <div className="admin-partner__fleet-body-block">
                    <label htmlFor="package-name">Package Name</label>
                    <input
                      name="packageName"
                      id="packageName"
                      type="text"
                      className=""
                    />
                  </div>
                  <div className="admin-partner__fleet-body-block">
                    <label htmlFor="address">Address</label>
                    <textarea name="address" id="address" />
                  </div>
                  <div className="admin-partner__fleet-body-block">
                    <label htmlFor="city">City</label>
                    <input name="city" id="city" type="text" className="" />
                  </div>
                  <div className="admin-partner__fleet-body-block">
                    <label htmlFor="description">Description</label>
                    <textarea name="description" id="description" />
                  </div>
                  <div className="admin-partner__fleet-body-block">
                    <label htmlFor="tour-upload-photo">Upload Photo</label>
                    <input
                      type="file"
                      id="tour-upload-photo"
                      name="tour-upload-photo"
                    />
                  </div>
                </div>
              </div>

              <div className="admin-partner__fleet-card">
                <div className="admin-partner__fleet-card--header">
                  <h5>Tour Package Information</h5>
                </div>
                <div className="admin-partner__fleet-body--tour-package flex-container">
                  {tourPackageInfoFields.map((field, index) => (
                    <div
                      key={index}
                      className="admin-partner__fleet-body-block"
                    >
                      <label htmlFor={`title-${index}`}>Title</label>
                      <input
                        name={`title-${index}`}
                        id={`title-${index}`}
                        type="text"
                        className=""
                        value={field.title}
                        onChange={(e) =>
                          handleTourPackageInfoChange(
                            index,
                            "title",
                            e.target.value
                          )
                        }
                      />
                      <label htmlFor={`description-${index}`}>
                        Description
                      </label>
                      <textarea
                        name={`description-${index}`}
                        id={`description-${index}`}
                        cols={30}
                        rows={5}
                        value={field.description}
                        onChange={(e) =>
                          handleTourPackageInfoChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                      />
                     <br />
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    className="btn btn-sm btn-success"
                    onClick={addMoreTourPackageInfoField}
                  >
                    Add More
                  </button>
                </div>
              </div>

              <div className="admin-partner__fleet-card">
                <div className="admin-partner__fleet-card--header">
                  <h5 className="">Tour Package Facilities</h5>
                </div>
                <div className="admin-partner__fleet-body--tour-package">
                  {facilities.map((facility, index) => (
                    <div key={index}>
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor={`facilities-name-${index}`}>
                          Facilities Name
                        </label>
                        <input
                          name={`facilities-name-${index}`}
                          id={`facilities-name-${index}`}
                          type="text"
                          value={facility.name}
                          onChange={(e) =>
                            handleFacilityChange(index, "name", e.target.value)
                          }
                        />
                      </div>
                      <br />
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor={`upload-photo-${index}`}>
                          Upload Photo
                        </label>
                        <input
                          name={`upload-photo-${index}`}
                          id={`upload-photo-${index}`}
                          type="file"
                          value={facility.photo}
                          onChange={(e) =>
                            handleFacilityChange(index, "photo", e.target.value)
                          }
                        />
                      </div>
                      <br />
                      <div className="admin-partner__fleet-body-block">
                        <label htmlFor={`include-status-${index}`}>
                          Include Status
                        </label>
                        <div className="booking-hotel__special-question-row">
                          <div className="form-check">
                            <input
                              type="checkbox"
                              id={`included-${index}`}
                              className="form-check-input"
                              checked={facility.included}
                              onChange={(e) =>
                                handleFacilityChange(
                                  index,
                                  "included",
                                  e.target.checked
                                )
                              }
                            />
                            <label htmlFor={`included-${index}`}>
                              Included{" "}
                              <span>
                                <b>(Uncheck if not included)</b>
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <br />
                  <button
                    type="button"
                    className="btn btn-sm btn-success"
                    onClick={handleAddMoreFacility}
                  >
                    Add More
                  </button>
                </div>
              </div>

              <div className="admin-partner__fleet-card">
                <div className="admin-partner__fleet-card--header">
                  <h5 className="">Tour Package Plan & Location</h5>
                </div>
                {tourPackagePlans.map((plan, index) => (
                  <div
                    key={index}
                    className="admin-partner__fleet-body--tour-package"
                  >
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`type-plan-${index}`}>Type Plan</label>
                      <input
                        type="text"
                        id={`type-plan-${index}`}
                        name={`type-plan-${index}`}
                        placeholder="Type 'A' etc..."
                        value={plan.typePlan}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].typePlan = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`plan-name-${index}`}>Plan Name</label>
                      <input
                        type="text"
                        id={`plan-name-${index}`}
                        name={`plan-name-${index}`}
                        value={plan.planName}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].planName = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`price-${index}`}>Price</label>
                      <input
                        type="number"
                        id={`price-${index}`}
                        name={`price-${index}`}
                        value={plan.price}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].price = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`total-day-${index}`}>Total Day</label>
                      <input
                        type="number"
                        id={`total-day-${index}`}
                        name={`total-day-${index}`}
                        value={plan.totalDay}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].totalDay = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`city-${index}`}>City</label>
                      <input
                        type="text"
                        id={`city-${index}`}
                        name={`city-${index}`}
                        value={plan.city}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].city = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`order-day-${index}`}>Order Day</label>
                      <input
                        type="text"
                        id={`order-day-${index}`}
                        name={`order-day-${index}`}
                        value={plan.orderDay}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].orderDay = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`location-${index}`}>Location</label>
                      <input
                        type="text"
                        id={`location-${index}`}
                        name={`location-${index}`}
                        value={plan.location}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].location = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                      <hr />
                      <br />
                    </div>
                    <div className="admin-partner__fleet-body-block">
                      <label htmlFor={`location-activity-${index}`}>
                        Location Activity
                      </label>
                      <textarea
                        id={`location-activity-${index}`}
                        name={`location-activity-${index}`}
                        value={plan.locationActivity}
                        onChange={(e) => {
                          const newPlans = [...tourPackagePlans];
                          newPlans[index].locationActivity = e.target.value;
                          setTourPackagePlans(newPlans);
                        }}
                      />
                      <hr />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  onClick={handleAddMore}
                >
                  Add More
                </button>
              </div>

              <div className="admin-partner__basic-card admin-partner__basic-card--buttons">
                <Link
                  href="/admin/booking/tour-booking"
                  className="btn btn-lg btn-outline-success"
                >
                  Cancel
                </Link>
                <button type="button" className="btn btn-lg btn-success">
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
