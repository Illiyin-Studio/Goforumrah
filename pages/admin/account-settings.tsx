import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import Link from "next/link"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import { Images } from "@/types/enums"
import { BlurPlaceholderImage } from "@/components/elements/images"

export default function AccountSettings() {
  return (
    <Layout>
      <AdminLayout>
        <div className="container">
          <div className="admin-settings__wrapper">            
            <AdminCustomerDetailContent />
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}

const MenuBar = () => {
  return (
    <div className="admin-settings__menu">      
      <div className="admin-settings__menu-list">
        <Link href="#" className="admin-settings__menu-item active">
          <SVGIcon className="admin-settings__menu-item--icon" src={Icons.User} width={20} height={20} />
          <p>Profile Account</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-settings__menu-item--arrow" />
        </Link>
        <Link href="#" className="admin-settings__menu-item ">
          <SVGIcon className="admin-settings__menu-item--icon" src={Icons.Bell} width={20} height={20} />
          <p>Notification settings</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-settings__menu-item--arrow" />
        </Link>
        <Link href="#" className="admin-settings__menu-item ">
          <SVGIcon className="admin-settings__menu-item--icon" src={Icons.Mail} width={20} height={20} />
          <p>Email Settings</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-settings__menu-item--arrow" />
        </Link>
        <Link href="#" className="admin-settings__menu-item">
          <SVGIcon className="admin-settings__menu-item--icon" src={Icons.ShieldCheck} width={20} height={20} />
          <p>Security</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-settings__menu-item--arrow" />
        </Link>        
        <Link href="#" className="admin-settings__menu-item">
          <SVGIcon className="admin-settings__menu-item--icon" src={Icons.Logout} width={20} height={20} />
          <p>Logout</p>
          <SVGIcon src={Icons.ArrowRight} width={16} height={16} className="admin-settings__menu-item--arrow" />
        </Link>        
      </div>
    </div>
  )
}

const AdminCustomerDetailContent = () => {  
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false)

  return(
    <div className="admin-settings__detail-content">
      <div className="admin-settings__detail-content__header">
        <div className="admin-settings__detail-content__header-text">
          <div className="admin-settings__detail-content__header-row">
            <h4>Go for Umrah</h4>
            <div className="admin-settings__detail-content__header-chips">Administrator</div>
          </div>
          {/* <div className="admin-settings__detail-content__header-row">
            <p>User ID : #012</p>            
          </div>           */}
        </div>        
        <Link href="/admin/partner/hotel/edit" className="btn btn-sm btn-outline-success" style={{marginLeft: 'auto'}}>
          Edit
          <SVGIcon src={Icons.Pencil} width={20} height={20} className="" />                
        </Link>
        {/* <div className="custom-dropdown">
          <div onClick={() => setShowFilterDropdown(true)} className="custom-dropdown-toggle" style={{ border: 'none' }}>
            <SVGIcon src={Icons.More} width={20} height={20} className="" />                
          </div>
          <DropdownMenu show={showFilterDropdown} setShow={setShowFilterDropdown} className="admin-settings__header-dropdown-menu" style={{ marginTop: 8, marginLeft: -80, width: 180 }}>                    
            <div className="custom-dropdown-menu__options">
              <Link href="/admin/customer-details" className="admin-settings__detail-content__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                <SVGIcon src={Icons.Pencil} width={20} height={20} className="" />  
                Edit detail
              </Link>
              <Link href="#" className="admin-settings__detail-content__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                <SVGIcon src={Icons.Block} width={20} height={20} className="" />  
                Block
              </Link>                      
              <Link href="#" className="admin-settings__detail-content__dropdown custom-dropdown-menu__option custom-dropdown-menu__option--readonly">                        
                <SVGIcon src={Icons.Trash} width={20} height={20} className="" />  
                Delete
              </Link>                      
            </div>
          </DropdownMenu>
        </div> */}
      </div>
      {/* <div className="admin-settings__detail-content__divider"></div> */}
      <div className="admin-settings__detail-profile">
        <BlurPlaceholderImage className="admin-settings__detail-profile__picture" alt="profilePhoto" src={Images.Placeholder} width={180} height={180} />
        <div className="admin-settings__detail-profile__content">
          <div>
            <p className="admin-settings__detail-profile__content-label">Firstname</p>
            <p className="admin-settings__detail-profile__content-desc">Devon</p>
          </div>
          <div>
            <p className="admin-settings__detail-profile__content-label">Lastname</p>
            <p className="admin-settings__detail-profile__content-desc">Lane</p>
          </div>                    
          <div>
            <p className="admin-settings__detail-profile__content-label">Email</p>
            <p className="admin-settings__detail-profile__content-desc">Admin@Goforumrah.com</p>
          </div>
          <div>
            <p className="admin-settings__detail-profile__content-label">Phone Number</p>
            <p className="admin-settings__detail-profile__content-desc">+966 11123 4567</p>
          </div>
          <div>
            <p className="admin-settings__detail-profile__content-label">Email</p>
            <p className="admin-settings__detail-profile__content-desc">Admin@Goforumrah.com</p>
          </div>
          <div>
            <p className="admin-settings__detail-profile__content-label">Phone Number</p>
            <p className="admin-settings__detail-profile__content-desc">+966 11123 4567</p>
          </div>          
        </div>
      </div>
    </div>
  )
}