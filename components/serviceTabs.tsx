import React from "react";
import { Icons, Services } from "@/types/enums";
import { ReactSVG } from "react-svg";

interface IProps {
  selected: Services;
  onChange: (selected: Services) => void;
}

const icons = {
  [Services.Hotel]: Icons.Hotel,
  [Services.Flights]: Icons.Flight,
  [Services.CarHire]: Icons.Car,
  [Services.Train]: Icons.Train,
  [Services.CityTransfer]: Icons.cityTransfer,
  [Services.TourPackage]: Icons.SunHorizon,
  [Services.ziyarah]: Icons.Ziyarah,
  [Services.Loyalty]: Icons.Money,
};

const ServiceTabs = (props: IProps) => {
  const { selected, onChange } = props;

  return (
    <div className="service-tabs">
      {(Object.keys(Services) as Array<keyof typeof Services>).map(
        (key) =>
          key !== "Skyscanner" && (
            <button
              key={key}
              onClick={() =>
                Services[key] !== selected && onChange(Services[key])
              }
              type="button"
              className={`btn service-tabs__button ${
                selected === Services[key] ? "active" : ""
              }`}
            >
              <ReactSVG
                src={
                  selected === Services.Train &&
                  Services[key] === Services.Train
                    ? Icons.TrainFilled
                    : selected === Services.CityTransfer &&
                      Services[key] === Services.CityTransfer
                    ? Icons.citytransferFilled
                    : selected === Services.ziyarah &&
                      Services[key] === Services.ziyarah
                    ? Icons.ZiyarahFilled
                    : icons[Services[key]]
                }
                style={{ height: 24, width: 24 }}
              />
              <div className="service-tabs__button-text">
                {Services[key].replaceAll("-", " ")}
              </div>
            </button>
          )
      )}
    </div>
  );
};

export default ServiceTabs;
