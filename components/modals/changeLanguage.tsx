import { useRef, useEffect, useState } from "react";
import { Icons } from '@/types/enums';
import SVGIcon from '@/components/elements/icons';
declare global {
  interface Window {
    google: {
      translate: {
        TranslateElement: new (config: {
          pageLanguage: string;
          autoDisplay: boolean;
        }, id: string) => void;
      };
    };
    googleTranslateElementInit: () => void;
  }
}

const ChangeLanguageModal = () => {
  const modalRef = useRef<HTMLDivElement>(null);

  const googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en", // Change to the language of your choice
        autoDisplay: false,
        // dont show goog-te-combo first
      },
      "google_translate_element"
    );
  };

  const changeLanguage = async (languageCode: string) => {
    // set atribute to and append google translate script using await
    const selectField = document.querySelector(".goog-te-combo") as HTMLSelectElement;

    if (selectField) {
      // country code references
      // https://www.nationsonline.org/oneworld/country_code_list.htm
      selectField.value = languageCode; // Change to the language country code of your choice
      selectField.dispatchEvent(new Event("change"));
    }
  };

  useEffect(() => {
    const addScript = document.createElement("script");
    addScript.setAttribute(
      "src",
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    );
    document.body.appendChild(addScript);
    window.googleTranslateElementInit = googleTranslateElementInit;
  }, []);

  // set goog-te-gadget opacity to 0 to hide it
  const hideGoogleTranslate = () => {
    const googleTranslate = document.querySelector(".goog-te-gadget") as HTMLDivElement;
    if (googleTranslate) {
      googleTranslate.style.opacity = "0";
    }
  };

  useEffect(() => {
    const modal = modalRef.current;

    const handleModalOpen = () => {
      // Run the hideGoogleTranslate function when the modal is open
      hideGoogleTranslate();
    };

    // Attach the event listener to the modal's show.bs.modal event
    if (modal) {
      modal.addEventListener("show.bs.modal", handleModalOpen);
    }

    // Clean up the event listener when the component is unmounted
    return () => {
      if (modal) {
        modal.removeEventListener("show.bs.modal", handleModalOpen);
      }
    };
  }, []);




  return (
    <div ref={modalRef} className="modal change-language-modal fade pe-0" id="change-language-modal" aria-hidden="true" tabIndex={-1}>
      <div id="google_translate_element"></div>
      <div className="modal-dialog modal-md">
        <div className="modal-content">
          <div className="modal-header">
            <h6 className="change-language__header-title text-dark">Select your language</h6>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <div className="modal-body text-dark">
            <div className="change-language">
              <div className="change-language__box">
                <div className="change-language__item" data-bs-dismiss="modal" aria-label="Close" onClick={() => changeLanguage("id")}>
                  <div className="change-language__item-image">
                    <SVGIcon src={Icons.IDFlag} height={24} width={24} />
                  </div>
                  <p className="change-language__item-name">
                    Indonesia
                  </p>
                </div>
                <div className="change-language__item" data-bs-dismiss="modal" aria-label="Close" onClick={() => changeLanguage("en")}>
                  <div className="change-language__item-image">
                    <SVGIcon src={Icons.USFlag} height={24} width={24} />
                  </div>
                  <p className="change-language__item-name">
                    English(US)
                  </p>
                </div>
                <div className="change-language__item" data-bs-dismiss="modal" aria-label="Close" onClick={() => changeLanguage("ar")}>
                  <div className="change-language__item-image">
                    <SVGIcon src={Icons.SAFlag} height={24} width={24} />
                  </div>
                  <p className="change-language__item-name">
                    Arabic
                  </p>
                </div>
                <div className="change-language__item" data-bs-dismiss="modal" aria-label="Close" onClick={() => changeLanguage("de")}>
                  <div className="change-language__item-image">
                    <SVGIcon src={Icons.GEFlag} height={24} width={24} />
                  </div>
                  <p className="change-language__item-name">
                    Germany
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeLanguageModal;
