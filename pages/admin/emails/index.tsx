import Layout from "@/components/layout"
import Navbar from "@/components/layout/navbar"
import AdminLayout from "@/components/admin/layout"
import { useState, useEffect, useRef } from "react"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { Images } from "@/types/enums"
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Filler, Legend, ScriptableContext} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register( ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Filler, Legend);


export default function AdminCustomerDetail() {    
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const handleSendEmailClick = () => {    
    setTimeout(() => {
      setShowSuccessToast(true);
    }, 500); 
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 10000); 

  };

  return (
    <Layout>
      <AdminLayout pageTitle="Emails">
        <div className="admin-email">
          <div className="container">
            <div className="admin-email__content-wrapper">
              <AdminEmailContent />                            
            </div>
          </div>
        </div>
      </AdminLayout>
      <NewMessageModal handleSent={() => handleSendEmailClick()} />
      <SuccessToast show={showSuccessToast} />
    </Layout>
  )
}

const SuccessToast = ({show}) => {
  return(
      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 11}}>
        <div id="liveToast" className={`toast admin-email__toast fade ${show ? 'show' : 'hide'}`} role="alert" aria-live="assertive" aria-atomic="true">
            <div className="toast-body">
              Message sent.
            </div>
            <div className="admin-email__toast-action">
              <button type="button" className="admin-email__toast-undo">UNDO</button>
              <div className="admin-email__toast-separator" data-bs-dismiss="toast" aria-label="Close"></div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto admin-email__toast-close" data-bs-dismiss="toast" aria-label="Close"></button>          
            </div>
        </div>
      </div>
  )
}

const AdminEmailContent = () => {
  const [showReply, setShowReply] = useState(false);
  const [showForward, setShowForward] = useState(false);

  const toggleReply = () => {
    setShowReply(!showReply);
  };

  const toggleForward = () => {
    setShowForward(!showForward);
  }
  
  return(
    <div className="admin-email__email-content">
      <div className="admin-email__menu">
        <button type="button" className="admin-email__action-button" data-bs-toggle="modal" data-bs-target="#newMessageModal">
          <SVGIcon src={Icons.Plus} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#FFFFFF"/>
          <p className="admin-email__menu-btn-caption">Compose</p>
        </button>
        <div className="admin-email__menu-list">
          <Link href={''} className="admin-email__menu-list-wrapper">
            <div className="admin-email__menu-list-content">
              <SVGIcon src={Icons.Box} className="admin-email__menu-icon" width={20} height={20} color="#616161"/>
              <p className="admin-email__menu-caption">Inbox</p>
            </div>
            <SVGIcon src={Icons.ArrowRight} className="admin-email__menu-btn-arrow" width={20} height={20} color="#8295A3"/>
          </Link>
          <Link href={''} className="admin-email__menu-list-wrapper">
            <div className="admin-email__menu-list-content">
              <SVGIcon src={Icons.File} className="admin-email__menu-icon" width={20} height={20} color="#616161"/>
              <p className="admin-email__menu-caption">Draft</p>
            </div>
            <SVGIcon src={Icons.ArrowRight} className="admin-email__menu-btn-arrow" width={20} height={20} color="#8295A3"/>
          </Link>
          <Link href={''} className="admin-email__menu-list-wrapper">
            <div className="admin-email__menu-list-content">
              <SVGIcon src={Icons.Send} className="admin-email__menu-icon" width={20} height={20} color="#616161"/>
              <p className="admin-email__menu-caption">Sent</p>
            </div>
            <SVGIcon src={Icons.ArrowRight} className="admin-email__menu-btn-arrow" width={20} height={20} color="#8295A3"/>
          </Link>
          <Link href={''} className="admin-email__menu-list-wrapper">
            <div className="admin-email__menu-list-content">
              <SVGIcon src={Icons.Mail} className="admin-email__menu-icon" width={20} height={20} color="#616161"/>
              <p className="admin-email__menu-caption">Delivered</p>
            </div>
            <SVGIcon src={Icons.ArrowRight} className="admin-email__menu-btn-arrow" width={20} height={20} color="#8295A3"/>
          </Link>
        </div>
      </div>
      <div className="admin-email__content-wrapper--mail w-75">
        <div className="admin-email__sender">
          <ul className="admin-email__sender-wrapper">
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
            <li>
              <button type="button" className="admin-email__sender-list">
                <div className="admin-email__sender-header">
                  <BlurPlaceholderImage className="admin-email__sender-image" src={Images.Placeholder} alt="Review Image" width={40} height={40} />
                  <div className="admin-email__sender-profile">
                    <p className="admin-email__sender-name">John doe</p>
                    <p className="admin-email__sender-mail">johndoe@gmail.com</p>
                  </div>
                </div>
                <p className="admin-email__sender-description">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
              </button>
            </li>
          </ul>
        </div>
        <div className="admin-email__content">
          <div className="admin-email__content-header">
            <div className="admin-email__content-receiver">
              <p className="admin-email__content-receiver-name">To: </p>
              <div className="admin-email__content-header-mail">
                <span>John Doe</span>
                johndoe@gmail.com
              </div>
            </div>
            <div className="admin-email__content-action-header">
              <button type="button" className="admin-email__content-header-icon">
                <SVGIcon src={Icons.StarOutline} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
              </button>
              <button type="button" className="admin-email__content-header-icon">
                <SVGIcon src={Icons.Printer} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
              </button>
              <button type="button" className="admin-email__content-header-icon">
                <SVGIcon src={Icons.Trash} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
              </button>
              <button type="button" className="admin-email__content-header-icon">
                <SVGIcon src={Icons.More} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
              </button>
            </div>
          </div>
          <div className="admin-email__separator-column"></div>
          <div className={`admin-email__content-chat ${showReply ? 'showReply' : ''} ${showForward ? 'showForward' : ''}`}>
            <h5>John Doe</h5> 
            <p className="admin-email__content-chat-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged</p>
            <p className="admin-email__content-chat-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged</p>
            <p className="admin-email__content-chat-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged</p>
            <p className="admin-email__content-chat-text">Best Regard</p>
            <p className="admin-email__content-chat-text">Lorem Ipsum</p>
          </div>
          <div className={`admin-email__content-reply ${showReply ? 'showReply' : ''}`}>
            <div className="admin-email__reply-header">
              <button className="admin-email__reply-header-button">
                <SVGIcon src={Icons.BendUpRight} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#1B1B1BF5"/>
              </button>
              <button className="admin-email__reply-header-button">
                <SVGIcon src={Icons.ArrowDown} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#1B1B1BF5"/>
              </button>
              <p>No-reply@goforumrah.com</p>
            </div>
            <textarea id="msg" name="msg" rows={5} cols={50} className="admin-email__reply-textarea"></textarea>
            <div className="admin-email__reply-footer">
              <div className="admin-email__content-action admin-email__content-action--reply">
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Attach} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Link} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Image} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Trash} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
              </div>
              <div className="admin-email__reply-btn-wrapper">
                <button onClick={toggleReply} type="button" className="admin-email__reply-footer-button admin-email__reply-footer-button--outline-green">Cancel</button>
                <button type="button" id="liveToastBtn" className="admin-email__reply-footer-button admin-email__reply-footer-button--fill-green">Send</button>
              </div>
            </div>
          </div>
          <div className={`admin-email__content-forward ${showForward ? 'showForward' : ''}`}>
            <div className="admin-email__forward-header">
              <button className="admin-email__reply-header-button">
                <SVGIcon src={Icons.BendUpLeft} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#1B1B1BF5"/>
              </button>
              <button className="admin-email__reply-header-button">
                <SVGIcon src={Icons.ArrowDown} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#1B1B1BF5"/>
              </button>
              <div className="admin-email__forward-header-wrapper">
                <p>No-reply@goforumrah.com</p>
                <div className="admin-email__forward-input">
                  <label htmlFor="forward">To:</label>
                  <input type="text" placeholder="" className="admin-email__forward-input-form"/>
                </div>
              </div>
            </div>
            <textarea id="msg" name="msg" rows={4} cols={50} className="admin-email__reply-textarea"></textarea>
            <div className="admin-email__reply-footer">
              <div className="admin-email__content-action admin-email__content-action--reply">
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Attach} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Link} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Image} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Trash} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
              </div>
              <div className="admin-email__reply-btn-wrapper">
                <button onClick={toggleForward} type="button" className="admin-email__reply-footer-button admin-email__reply-footer-button--outline-green">Cancel</button>
                <button type="button" className="admin-email__reply-footer-button admin-email__reply-footer-button--fill-green">Send</button>
              </div>
            </div>
          </div>
          <div className={`admin-email__content-action ${showReply ? 'showReply' : ''} ${showForward ? 'showForward' : ''}`}>
            <button type="button" onClick={toggleForward} className="admin-email__content-action-btn">
              <SVGIcon src={Icons.BendUpLeft} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#1CB78D"/>
              <p className="admin-email__content-caption-btn">Forward</p>
            </button>
            <button type="button" onClick={toggleReply} className="admin-email__content-action-btn">
              <p className="admin-email__content-caption-btn">Reply</p>
              <SVGIcon src={Icons.BendUpRight} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#1CB78D"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const NewMessageModal = ({handleSent}) => {
  const [textValue, setTextValue] = useState('');
  const alphabetCount = textValue.length;
  const characterLimit = 50;

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = event.target;

    if (value.length <= characterLimit) { // Adjust the character limit as needed
      setTextValue(value);
    }
  };


  return(
    <>
      <div  className="modal fade" id="newMessageModal" tabIndex={-1} aria-labelledby="newMessageModalLabel" aria-hidden="true">
        <div className="modal-dialog cancelation__modal admin-email__modal">
          <div className="modal-content admin-email__modal-content">
            <h5>New Message</h5>
            <div className="admin-email__modal-form">
              <div className="row">
                <div className='admin-agent__popup-edit-input admin-agent__popup-edit-addres col-xl-6 col-lg-6'>
                  <label htmlFor="address" className="admin-partner__popup-edit-caption">Recipient</label>
                  <input type="text" placeholder='Enter your recipient' className="form-control goform-input" id="address" aria-describedby="addressHelp" />
                </div>
                <div className="admin-partner__popup-edit-label col-xl-6 col-lg-6">
                  <label className="admin-partner__popup-edit-caption">From</label>
                  <input type="text" placeholder='Admin@goforumrah.com' className="form-control goform-input admin-partner__popup-edit-input" id="category" aria-describedby="categoryHelp"/>
                </div>
              </div>
              <div className='admin-agent__popup-edit-input admin-agent__popup-edit-addres'>
                <label htmlFor="address" className="admin-partner__popup-edit-caption">Subject</label>
                <input type="text" placeholder='Enter your subject' className="form-control goform-input" id="address" aria-describedby="addressHelp" />
              </div>
              <div className='admin-agent__popup-edit-input admin-agent__popup-edit-addres'>
                <div className="admin-email__modal-textarea-wrapper">
                  <textarea value={textValue} onChange={handleTextChange} placeholder="Type your taglines here.." rows={9} cols={50} className="admin-email__modal-textarea" />
                  <div className="admin-email__character-count">
                    {alphabetCount}/{characterLimit}
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-email__modal-footer">
              <div className="admin-email__content-action admin-email__content-action--forward">
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Attach} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Link} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Image} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
                <button type="button" className="admin-email__content-header-icon">
                  <SVGIcon src={Icons.Trash} className="admin-agent__detail-header-back--icon" width={20} height={20} color="#616161"/>
                </button>
              </div>
              <div className="admin-email__reply-btn-wrapper">
                <button data-bs-dismiss="modal" type="button" className="admin-email__reply-footer-button admin-email__reply-footer-button--outline-green">Cancel</button>
                <button data-bs-dismiss="modal" type="button" onClick={handleSent} className="admin-email__reply-footer-button admin-email__reply-footer-button--fill-green">Send</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}