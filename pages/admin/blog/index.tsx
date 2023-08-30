import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useEffect, useState } from "react"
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
import useFetch from "@/hooks/useFetch"
import { callAPI } from "@/lib/axiosHelper"


export default function PartnerHotel() {
  // const tabs = {
  //   'All': [
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //   ],
  //   'Draft': [
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '0', linkURL: '#' },
  //   ],
  //   'Schedule': [
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '1', linkURL: '#' },
  //   ],
  //   'Published': [
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail1, title: 'Three Festivals to Experience in Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail2, title: 'The top 10 places to celebrate Islamic New year', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail3, title: '8 things to know before visiting Saudi Arabia', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //     { thumbnail: blogThumbnail4, title: 'The 9 most beautiful cities for autumn travel', category:'Travel Tips', published: '24 Aug 2023',  status: '2', linkURL: '#' },
  //   ],    
  // }

  // const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  // const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)

  // use fetch
  
  const payload = {
    limit: 1
  }

  const {loading, data, ok, error} = useFetch('/blog/show', 'POST', payload, false)

  if (loading) {
    return <h1>LOADING ...</h1>
  }

  if (ok) {
    return (
      <Layout>
        <AdminLayout>
        <div>
            {data.map(item => (
              <div className="admin-blog__list-item">
              <div className="admin-blog__list-item__header">
                <BlurPlaceholderImage className="admin-blog__list-item__header-image" alt="profilePhoto" src={blogThumbnail1} width={80} height={80} />
                <div>
                  <p className="admin-blog__list-item__header-title">{item.title}</p>
                  <p className="admin-blog__list-item__label">{item.category}</p>
                </div>
              </div>
              <div className="admin-blog__list-item__published">
                <p className="admin-blog__list-item__label">Publised</p>
                <div className="admin-blog__list-item__published-date">
                  <SVGIcon src={Icons.Calendar} width={16} height={16} className="" />
                  <p>{item.updated_at}</p>
                </div>
              </div>
              <div>
                <p className="admin-blog__list-item__label">Status</p>
                {item.featured === 0 && (
                  <span className="admin-blog__list-item__status admin-blog__list-item__status--draft">Draft</span>
                )}
                {item.featured === 1 && (
                  <span className="admin-blog__list-item__status admin-blog__list-item__status--scheduled">Scheduled</span>
                  )}
                {item.featured === 2 && (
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
            ))}
          </div>
        </AdminLayout>
      </Layout>
    ) 
  }
}