import React, { useState } from 'react'
import Link from 'next/link'
import { Icons, Images, Services } from '@/types/enums'
import { BlurPlaceholderImage } from '@/components/elements/images'
import { CareerPageSearchBar } from '@/components/pages/home/searchBar'
import SVGIcon from '@/components/elements/icons'
import Layout from '@/components/layout'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import ArticleCard from '@/components/cards/articleCard'
import headerCoverCareer from '@/assets/images/hero_career_cover.png'


const PrivacySettingPage = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="privacy-policy">
        <div className="container">
          <PrivacyPolicyBreadcrumb />
          <PrivacySettings />
        </div>
      </main>

      <Footer />
    </Layout>
  )
}

const PrivacySettings = () => {
  return (
    <div className='privacy'>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>Security</h1>
          <span>February 18, 2024 06:00 AM</span>
        </div>
      </div>
      <p className='privacy__explanation'>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maiores error voluptatibus ullam officiis provident fuga accusantium cumque est, exercitationem culpa vitae eaque accusamus nemo delectus eos voluptate nesciunt repudiandae itaque neque explicabo, autem porro officia excepturi minus? Autem repellat incidunt earum, laborum voluptatum deserunt nesciunt vero voluptas temporibus, dolor qui accusamus aliquam ratione deleniti cupiditate aperiam quam, quia veniam dolores veritatis ducimus porro? Molestias ducimus tempore, quia illum nesciunt nemo quasi voluptate labore dolorem, nulla ex doloribus repudiandae esse! Eius tenetur soluta rerum saepe, similique quam maiores blanditiis necessitatibus explicabo consequuntur? Itaque, recusandae deleniti perferendis adipisci, a aliquid commodi, quam molestias eaque tenetur vitae debitis? Aliquam quaerat unde repellendus laboriosam expedita sapiente. Delectus molestiae reiciendis nulla? Accusamus quaerat hic blanditiis ut rem expedita magnam dicta distinctio fugiat repellat cumque, nisi, beatae aut quisquam earum corporis ullam magni doloremque at fugit soluta. Dolore sint quasi, ea numquam quis odit natus assumenda! Quisquam, quos. Quisquam, Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt et dolorem odit facere cupiditate laboriosam distinctio tenetur, animi excepturi reprehenderit.
      </p>
      <div className='privacy__box'>
        <h4>Terms we use in this Security Statement</h4>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae error voluptate iure placeat a aspernatur consequatur iste necessitatibus? Quibusdam maiores accusamus odit explicabo praesentium temporibus nulla ducimus velit error totam delectus odio, possimus dolor porro eaque aperiam accusantium tempora alias?

          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus, natus distinctio! Tempora consequatur voluptatum labore itaque ipsum magni nam blanditiis distinctio. Nihil repellendus nulla ab, excepturi totam in dolorem quo expedita, culpa delectus vel cupiditate, blanditiis consequatur modi architecto saepe laboriosam tenetur dolore fugiat corrupti esse aspernatur sapiente non soluta.

          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum, blanditiis! Libero, eos provident incidunt unde quo, excepturi vero deserunt vitae natus harum adipisci, laboriosam minima.

          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid porro, quidem voluptatem eius similique maiores?
        </p>
      </div>
    </div>
  )
}

const PrivacyPolicyBreadcrumb = () => {
  return (
    <section className='privacy__breadcrumb'>
      <div className='container'>
        <div className="privacy__breadcrumb-inner">
          <Link className="privacy__breadcrumb--link" href="/">Home</Link>
          <p>/</p>
          <p className="privacy__breadcrumb--current">Security</p>
        </div>
      </div>
    </section>
  )
}

export default PrivacySettingPage