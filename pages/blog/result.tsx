import React, { useState } from 'react'
import Link from 'next/link'
import { Icons, Images, Services } from '@/types/enums'
import { StaticImageData } from 'next/image'
import { BlurPlaceholderImage } from '@/components/elements/images'
import { BlogPageSearchBar } from '@/components/pages/home/searchBar'
import SVGIcon from '@/components/elements/icons'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import ArticleCard from '@/components/cards/articleCard'
import placeholder from '@/public/images/placeholder.svg'
import headerCoverBlog from '@/assets/images/hero_blog_cover.png'
import featuredBlog1 from '@/assets/images/featured_blog_1.png'
import featuredBlog2 from '@/assets/images/featured_blog_2.png'
import featuredBlog3 from '@/assets/images/featured_blog_3.png'
import featuredBlog4 from '@/assets/images/featured_blog_4.png'
import featuredBlog5 from '@/assets/images/featured_blog_5.png'
import exploreCategories1 from '@/assets/images/explore_categories_1.png'
import exploreCategories2 from '@/assets/images/explore_categories_2.png'
import exploreCategories3 from '@/assets/images/explore_categories_3.png'
import exploreCategories4 from '@/assets/images/explore_categories_4.png'
import exploreCategories5 from '@/assets/images/explore_categories_5.png'
import exploreCategories6 from '@/assets/images/explore_categories_6.png'
import exploreCategories7 from '@/assets/images/explore_categories_7.png'
import exploreCategories8 from '@/assets/images/explore_categories_8.png'
import blogCtaImagery from '@/assets/images/blog_cta_imagery.png'

import useFetch from '@/hooks/useFetch'
import { ok } from 'assert'

const BlogResult = () => {  
  return (
    <Layout>
      <Navbar showCurrency={true} />
        <main className="blog">        
          <BlogHero />          
          <BlogSearchResult />     
        </main>
      <Footer />
    </Layout>
  )
}

const BlogHero = () => {
  return(
    <header className="blog__header">
      <div className="blog__header-bg">
        <BlurPlaceholderImage src={headerCoverBlog} alt="Blog Cover Image" />  {/* <Image src={cover} alt={title} width={1440} placeholder="blur" blurDataURL={Images.Placeholder} /> */}
        <div className="blog__header-bg-overlay-shadow" />
      </div>
      <div className="container">
        <div className="blog__header-content">
          
          <h1 className="heading">Discover your travel suggestions</h1>
          <p className="subheading">Search low prices on hotels, homes and much more...</p>
        </div>
      </div>
      <div className="blog__header-form">
        <div className="container">
          <BlogPageSearchBar />
        </div>
      </div>
    </header>
  )
}

const BlogShowcase = () => {
  const {loading, data, ok, error} = useFetch('/blog/show', 'POST', {'limit': 5}, false)
  if (loading) {
    return <div style={{ width: '100%', margin: 'auto', textAlign: 'center' }}>Loading Blog Showcase...</div>
  }
  if (error) {
    return <div style={{ width: '100%', margin: 'auto', textAlign: 'center' }}>{error}</div>
  }
  if (ok) {
    const blogShowcaseList = data.slice(1)

    const words = data[0].content.split(' ')
    const getText = words.slice(0, 15).join(' ')
    const excerpt = `${getText}...`

    return (
      <section>
        <div className="container">
          <div className="blog__showcase">

            <div className="blog__showcase-main" key={data[0].index}>
              <BlurPlaceholderImage className="blog__showcase-main-imagery" src={data[0].title_icon || placeholder} alt="Main Blog Thumbnail" /> 
              <div className="blog__showcase-main-content">
                <div className="blog__showcase-main-text">
                  <h3 className="blog__showcase-main-title">{data[0].title}</h3>
                  <p className="blog__showcase-main-subtitle">{excerpt}</p>
                </div>
                <Link className="blog__showcase-main-button" href={`/blog/detail?id=${data[0].id_blog}`}>Read more</Link>
              </div>
            </div>
            
            <div className="blog__showcase-list row gx-4 gy-5">
              {blogShowcaseList.map((item, index) => (  
                <div className="col-lg-3 col-md-4 col-sm-12" key={index}>
                  <ArticleCard
                    image={item.title_icon || placeholder}
                    title={item.title}              
                    linkURL={`/blog/detail?id=${item.id_blog}`} />
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>
    )
  }
}

const BlogSearchResult = () => {
  const searchResult = [
    {
      thumbnail: exploreCategories1,
      title: "Three Festivals to Experience in Saudi Arabia", 
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories2,
      title: "Exploring the Wonders of Machu Picchu", 
      description: "Discover the ancient ruins of Machu Picchu in Peru, nestled high in the Andes mountains. Immerse yourself in history and breathtaking landscapes.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories3,
      title: "Savoring Authentic Thai Street Food", 
      description: "Embark on a culinary journey through the bustling streets of Bangkok. Indulge in spicy curries, flavorful noodles, and delectable street-side snacks.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories4,
      title: "Adventure Awaits in the Amazon Rainforest", 
      description: "Dive into the heart of the Amazon rainforest and encounter unique wildlife, lush jungles, and the thrill of exploring one of Earth's great wildernesses.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories5,
      title: "Unveiling the Mysteries of Ancient Egypt", 
      description: "Embark on a historical expedition to Egypt's iconic pyramids and temples. Learn about the fascinating civilization that built these wonders.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories6,
      title: "Exploring the Great Barrier Reef", 
      description: "Dive into the crystal-clear waters of the Great Barrier Reef in Australia. Encounter vibrant marine life and witness the world's largest coral reef.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories7,
      title: "A Cultural Journey Through Istanbul", 
      description: "Immerse yourself in the rich history and diverse culture of Istanbul, Turkey. Explore ancient landmarks and savor Turkish delights.",
      linkUrl: "/blog/detail"
    },
    {
      thumbnail: exploreCategories8,
      title: "The Charms of Santorini's Sunset Views", 
      description: "Experience the romantic allure of Santorini's sunsets. Admire the picturesque landscapes and unwind in this Greek island paradise.",
      linkUrl: "/blog/detail"
    },
  ]
  return(
    <section className='blog__result'>
      <div className='container'>
        <div className='blog__result-wrapper'>
          <span className='blog__result-summary'>Found 31 post for <strong>“Three Festivals to Experience in Saudi Arabia”</strong> in <strong>“Travel Tips”</strong></span>
          <div className='blog__result-wrapper'>
            {
              searchResult.map((item, index) => (
                <BlogResultCard thumbnail={item.thumbnail} title={item.title} description={item.description} linkURL={`${item.linkUrl}?id=${index+1}`} key={index} />  
              ))
            }
          </div>
        </div>
      </div>
    </section>
  )
}

interface BlogSearchResultProps{
  thumbnail: StaticImageData | string
  title: string
  description?: string
  linkURL?: string
}

const BlogResultCard = (props: BlogSearchResultProps) => {
  return(
    <div className='blog__result-card'>
      <BlurPlaceholderImage src={props.thumbnail} alt={props.title} className='blog__result-card__thumbnail' />
      <div className='blog__result-card__content'>
        <div className='blog__result-card__content-inner'>
          <span className='blog__result-card__content-label'>Prototyping</span>
          <h4 className='blog__result-card__content-title'>{props.title}</h4>
          <p className='blog__result-card__content-description'>{props.description}</p>
        </div>
        <Link href={props.linkURL} className='blog__result-card__content-link'>See More</Link>
      </div>
    </div>
  )
}

export default BlogResult