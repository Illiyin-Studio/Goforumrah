import { useRef, useEffect } from "react";
import { Icons, Services } from '@/types/enums';
import SVGIcon from '@/components/elements/icons';

const ChangeLanguageModal = () => {
    const modalRef = useRef<HTMLDivElement>(null)
    const googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
            {
                pageLanguage: "sa",
                autoDisplay: false
            },
            "google_translate_element"
        );
    };
    useEffect(() => {
        var addScript = document.createElement("script");
        addScript.setAttribute(
            "src",
            "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        );
        document.body.appendChild(addScript);
        window.googleTranslateElementInit = googleTranslateElementInit;
    }, []);

    function changeLanguage() {
        let selectField = document.querySelector(".goog-te-combo");

        // country code references
        //https://www.nationsonline.org/oneworld/country_code_list.htm 

        selectField.value = "id"; // Change to the language country code of your choice
        selectField.dispatchEvent(new Event("change"));
    }

    useEffect(() => {
        const modal = modalRef.current
    }, [])
    return (
        <div ref={modalRef} className="modal change-language-modal  fade" id="change-language-modal" aria-hidden="true" tabIndex={-1}>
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
                                <div className="change-language__item">
                                    <div className="change-language__item-image">
                                        <SVGIcon src={Icons.IDFlag} height={24} width={24} />
                                    </div>
                                    <p className="change-language__item-name ">
                                        Indonesia
                                    </p>
                                </div>
                                <div className="change-language__item">
                                    <div className="change-language__item-image">
                                        <SVGIcon src={Icons.USFlag} height={24} width={24} />
                                    </div>
                                    <p className="change-language__item-name ">
                                        English(US)
                                    </p>
                                </div>
                                <div className="change-language__item">
                                    <div className="change-language__item-image">
                                        <SVGIcon src={Icons.SAFlag} height={24} width={24} />
                                    </div>
                                    <p className="change-language__item-name ">
                                        Arabic
                                    </p>
                                </div>
                                <div className="change-language__item">
                                    <div className="change-language__item-image">
                                        <SVGIcon src={Icons.JPFlag} height={24} width={24} />
                                    </div>
                                    <p className="change-language__item-name ">
                                        Japan
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ChangeLanguageModal;