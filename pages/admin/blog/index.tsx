import Layout from "@/components/layout"
import AdminLayout from "@/components/admin/layout"
import { useEffect, useState } from "react"
import DropdownMenu from "@/components/elements/dropdownMenu"
import SVGIcon from "@/components/elements/icons"
import { Icons } from "@/types/enums"
import Link from "next/link"
import { BlurPlaceholderImage } from "@/components/elements/images"
import { StaticImageData } from "next/image"
import useFetch from "@/hooks/useFetch"
import { Images } from "@/types/enums"
import { format } from 'date-fns';
import blogThumbnail1 from '@/assets/images/blog_thumbnail_1.png'
import blogThumbnail2 from '@/assets/images/blog_thumbnail_2.png'
import blogThumbnail3 from '@/assets/images/blog_thumbnail_3.png'
import blogThumbnail4 from '@/assets/images/blog_thumbnail_4.png'
import moment from "moment"


export default function PartnerHotel() {

  const [currentPage, setCurrentPage] = useState(1)
  const [postPerPage] = useState(4)
  const indexOfLastPost = currentPage * postPerPage
  const indexOfFirstPost = indexOfLastPost - postPerPage
  const [search, setSearch] = useState('')

  const tabs = {
    'All': [],
    'Draft': [],
    'Published': [],
    'Schedule': [],    
  }

  // const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  const [selectedTab, setSelectedTab] = useState<string>(Object.keys(tabs)[0])
  // const [showReviewDropdown, setShowReviewDropdown] = useState<boolean>(false)
  
  const {loading, data : blogsData, ok, error} = useFetch('/blog/show', 'POST', null, false) 

  if (ok) {
    
    const currentPosts = blogsData.slice(indexOfFirstPost, indexOfLastPost)

    const filteredBlogs = blogsData.filter((item) => {
      return (
        (selectedTab === 'Draft' && item.featured === 0) ||
        (selectedTab === 'Published' && item.featured === 1)
      ) && (search.toLocaleLowerCase() === '' || item.title.toLowerCase().includes(search));
    })

    const currentFilteredBlogs = filteredBlogs.slice(indexOfFirstPost, indexOfLastPost)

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
                      <input type="text" className="form-control" placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
                      <SVGIcon src={Icons.Search} width={20} height={20} />
                    </div>
                  </div>                
                  <button type="button" className="btn btn-sm btn-outline-success">
                    <SVGIcon src={Icons.Plus} width={20} height={20} className="" />                
                    Add New
                  </button>
                </div>       
        
                <div className="admin-blog__list">
                  {/* {currentPosts.map(item => (
                    item.featured == 1
                      ? <PartnerList key={item.id_blog} title={item.title} category={item.id_blog_category} thumbnail={item?.title_icon || Images.Placeholder} published={moment(item.datetime).format('D MMM YYYY')} status={item.featured}/>
                      : 'Data tidak ada'
                  ))
                  } */}
                  {search === '' && selectedTab === 'All'
                    ? currentPosts.map(item => (
                      <PartnerList key={item.id_blog} title={item.title} category={item.id_blog_category} thumbnail={item?.title_icon || Images.Placeholder} published={moment(item.datetime).format('D MMM YYYY')} status={item.featured}/>
                    )) 
                    : currentFilteredBlogs
                      .filter((item) => {
                        return search.toLocaleLowerCase() === ''
                          ? item
                          : item.title.toLowerCase().includes(search)
                        })
                      .map(item => (
                        item.featured == 0 && selectedTab === 'Draft'
                        ? <PartnerList key={item.id_blog} title={item.title} category={item.id_blog_category} thumbnail={item?.title_icon || Images.Placeholder} published={moment(item.datetime).format('D MMM YYYY')} status={item.featured}/>
                        : item.featured == 1 && selectedTab === 'Published'
                        ? <PartnerList key={item.id_blog} title={item.title} category={item.id_blog_category} thumbnail={item?.title_icon || Images.Placeholder} published={moment(item.datetime).format('D MMM YYYY')} status={item.featured}/>
                        : ''
                      ))
                    }
                    { selectedTab === 'All'
                      ?<Pagination totalPosts={blogsData.length} data={blogsData} currentPage={currentPage} postPerPage={postPerPage} setCurrentPage={setCurrentPage} />
                      :<Pagination totalPosts={filteredBlogs.length} data={filteredBlogs} currentPage={currentPage} postPerPage={postPerPage} setCurrentPage={setCurrentPage} />
                    }
                </div>
              </div>
            </div>
          </div>
        </AdminLayout>
      </Layout>
    )  
  }
}

const PartnerList = ({title, category, thumbnail, published, status}) => {

  return(
    <div className="admin-blog__list-item">
      <div className="admin-blog__list-item__header">
        <BlurPlaceholderImage className="admin-blog__list-item__header-image" alt="profilePhoto" src={thumbnail} width={80} height={80} />
        <div>
          <p className="admin-blog__list-item__header-title">{title}</p>
          {category === 1 && (
            <p className="admin-blog__list-item__label">Travel Tips</p>
          )}
          {category === 2 && (
            <p className="admin-blog__list-item__label">Destination</p>
          )}
          {category === 3 && (
            <p className="admin-blog__list-item__label">Festival</p>
          )}
          {category === 4 && (
            <p className="admin-blog__list-item__label">Makkah And Madinah Travel</p>
          )}
        </div>
      </div>
      <div className="admin-blog__list-item__published">
        <p className="admin-blog__list-item__label">Publised</p>
        <div className="admin-blog__list-item__published-date">
          <SVGIcon src={Icons.Calendar} width={16} height={16} className="" />
          <p>{published}</p>
        </div>
      </div>
      <div className="admin-blog__list-item__status-wrapper">
        <p className="admin-blog__list-item__label">Status</p>
        {status === 0 && (
          <span className="admin-blog__list-item__status admin-blog__list-item__status--draft">Draft</span>
        )}
        {status === 2 && (
          <span className="admin-blog__list-item__status admin-blog__list-item__status--scheduled">Scheduled</span>
          )}
        {status === 1 && (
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

const Pagination = ({data, totalPosts, currentPage, postPerPage, setCurrentPage }) => {
  const pageNumbers = []

  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  const npage = Math.ceil(data.length / postPerPage)

  for (let i = 1; i <= Math.ceil(totalPosts / postPerPage); i++) {
    pageNumbers.push(i)
  }

  function prevPage() {
    if (currentPage !== 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  function nextPage() {
    if (currentPage !== npage) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <nav aria-label="Page navigation example">

      <div className="search-transfer__pagination">
        <div className="pagination">
          <button onClick={prevPage} type="button" className="pagination__button pagination__button--arrow">
            <SVGIcon src={Icons.ArrowLeft} width={24} height={24} />
          </button>

          {pageNumbers.map(number => (
            <button key={number} onClick={() => paginate(number)} type="button" className={`pagination__button ${currentPage === number ? 'active' : ''}`}>{number}</button>
          ))}
          
          <button onClick={nextPage} type="button" className="pagination__button pagination__button--arrow">
            <SVGIcon src={Icons.ArrowRight} width={24} height={24} />
          </button>
        </div>
      </div>
      
    </nav>
    
  )
}