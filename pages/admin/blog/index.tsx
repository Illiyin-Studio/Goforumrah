import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { StaticImageData } from "next/image"
import blogThumbnail1 from '@/assets/images/blog_thumbnail_1.png'
import blogThumbnail2 from '@/assets/images/blog_thumbnail_2.png'
import blogThumbnail3 from '@/assets/images/blog_thumbnail_3.png'
import blogThumbnail4 from '@/assets/images/blog_thumbnail_4.png'


export default function PartnerHotel() {
  const tabs = {
    'All': [
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
    ],
    'Draft': [
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
    ],
    'Schedule': [
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
    ],
    'Published': [
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
      { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
    ],    
  }
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  return (
    <Layout>
      <AdminLayout pageTitle="Blog Post">
        <div className="container">
          <div className="admin-blog">            
            <div className="admin-blog__wrapper">
              <div className="admin-blog__header">
                <div className="admin-blog__header-split">
                  <div className="admin-blog__header-tab-menu">
                    {Object.keys(tabs).map((tab, index) => (
                      <button
                        key={index}
                        className={`btn ${ tab === selectedTab ? 'active' : ''}`}
                        onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="admin-blog__header-separator"></div>
                  <div className="admin-blog__header-search">
                    <input type="text" className="form-control" placeholder="Search" />
                    <SVGIcon src={Icons.Search} width={20} height={20} />
                  </div>
                </div>                
                <button type="button" className="btn btn-sm btn-outline-success">
                  <SVGIcon src={Icons.Plus} width={20} height={20} className="" />                
                  Add New
                </button>
              </div>            
              <div className="admin-blog__list">
                {tabs[selectedTab].map((hotel, index) => (
                  <PartnerList {...hotel} key={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </Layout>
  )
}

interface PartnerListProps {
  thumbnail: StaticImageData,
  title: string,
  category: string,
  published: string,
  status: string,  
  linkURL: string,
}
const PartnerList = (props: PartnerListProps) => {
  const { title, category, thumbnail, published, status, linkURL } = props

  return(
    <div className="admin-blog__list-item">
      <div className="admin-blog__list-item__header">
        <BlurPlaceholderImage className="admin-blog__list-item__header-image" alt="profilePhoto" src={thumbnail} width={80} height={80} />
        <div>
          <p className="admin-blog__list-item__header-title">{title}</p>
          <p className="admin-blog__list-item__label">{category}</p>
        </div>
      </div>
      <div className="admin-blog__list-item__published">
        <p className="admin-blog__list-item__label">Publised</p>
        <div className="admin-blog__list-item__published-date">
          <SVGIcon src={Icons.Calendar} width={16} height={16} className="" />
          <p>{published}</p>
        </div>
      </div>
      <div>
        <p className="admin-blog__list-item__label">Status</p>
        {status === "0" && (
          <span className="admin-blog__list-item__status admin-blog__list-item__status--draft">Draft</span>
        )}
        {status === "1" && (
          <span className="admin-blog__list-item__status admin-blog__list-item__status--scheduled">Scheduled</span>
          )}
        {status === "2" && (
          <span className="admin-blog__list-item__status admin-blog__list-item__status--published">Published</span>
        )}        
      </div>
      <div className="admin-blog__list-item__action">
          <button className="admin-blog__list-item__action-delete">
            <SVGIcon src={Icons.Trash} width={16} height={16} className="" />
          </button>
          <Link href="/admin/blog/detail" className="btn btn-outline-success">Edit</Link>
      </div>
    </div>
  )
}