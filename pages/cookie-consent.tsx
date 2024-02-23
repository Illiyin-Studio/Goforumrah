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


const Cookie = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="privacy-policy">
        <div className="container">
          <CookieConsentBreadcrumb />
          <CookieConsent />
        </div>
      </main>

      <Footer />
    </Layout>
  )
}

const CookieConsent = () => {
  return (
    <div className='privacy'>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>Cookie Consent</h1>
          <span>December 18, 2022 06:00 AM</span>
        </div>
        <button type='button' className='btn btn-success'>Print / Save</button>
      </div>
      <p className='privacy__explanation'>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi. Quaerat, sit veritatis dolores facilis qui consequuntur nostrum blanditiis obcaecati, aliquid, velit ipsa expedita sapiente rerum dolorum! Tenetur in fugiat veritatis sequi nihil autem maiores ratione et, labore ex sunt cum vel ipsa consectetur similique obcaecati deserunt.

        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed tenetur quae labore unde ad modi totam, hic beatae alias ex soluta ipsum saepe cumque nesciunt? At voluptatum voluptas dolor minima, illo quia itaque, labore, sequi enim provident non ratione dignissimos molestias rerum. Inventore, odit delectus. Cum quo minus beatae eveniet ducimus eos iusto, fugit modi quisquam nihil. Praesentium quibusdam ipsa aspernatur aliquid ullam deleniti in voluptas dicta sapiente aperiam tempore ratione sit sequi deserunt laudantium fuga, hic laborum. Incidunt, earum!

        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi. Quaerat, sit veritatis dolores facilis qui consequuntur nostrum blanditiis obcaecati, aliquid, velit ipsa expedita sapiente rerum dolorum! Tenetur in fugiat veritatis sequi nihil autem maiores ratione et, labore ex sunt cum vel ipsa consectetur similique obcaecati deserunt.
      </p>
      <div className='privacy__box'>
        <h4>Terms we use in this Cookie Consent</h4>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto laboriosam vero quo quasi soluta, sapiente maiores cum ad incidunt ipsa. Delectus voluptatibus dolorem alias repellendus quod temporibus consequuntur rerum facere doloribus repellat, at dolor sint? Quisquam quam non laudantium id!

          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat vitae fuga consectetur corporis perspiciatis optio aperiam, incidunt, quas illo animi odit ducimus nihil. Quibusdam repellendus nobis harum, illum odio sint quos eum minima magnam rerum iusto numquam quia voluptatibus adipisci accusamus atque, ipsa corrupti rem dicta commodi non eos! Quibusdam!

          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium esse sapiente voluptate facere, labore atque officiis minus, possimus perspiciatis exercitationem iste deserunt, quibusdam vel commodi consectetur quidem fuga dolores at?
        </p>
      </div>
      <div className='privacy__box'>
        <h4>What kind of personal data does Goforumrah.com collect?</h4>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quam a dolorem quia. Doloremque explicabo rerum quibusdam at atque ex repellat autem provident adipisci voluptatibus? Voluptatum eligendi ullam dolores eaque ad, tempora similique necessitatibus aperiam. Perspiciatis iusto unde dicta quia mollitia modi placeat sapiente libero? Vitae corporis voluptate nam iusto repudiandae.
        </p>
      </div>
      <div className='privacy__box'>
        <h4>Why does Goforumrah.com collect and use your personal data?</h4>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. A, nostrum! Natus odit perspiciatis quam modi ad, soluta qui, dolore doloremque dolores culpa fugit voluptatibus quaerat quasi architecto repudiandae unde a similique aliquam facere obcaecati. Molestiae, dolorum eos a necessitatibus vitae ducimus voluptatum fugit modi in eius ipsum autem. Quidem inventore soluta eveniet ea corporis, enim delectus, id, voluptates accusantium repudiandae sed error laudantium ratione doloremque iusto modi deleniti deserunt. Nisi iste repudiandae molestias pariatur laborum commodi delectus eaque animi esse?
        </p>
      </div>
    </div>
  )
}

const CookieConsentBreadcrumb = () => {
  return (
    <section className='privacy__breadcrumb'>
      <div className='container'>
        <div className="privacy__breadcrumb-inner">
          <Link className="privacy__breadcrumb--link" href="/">Home</Link>
          <p>/</p>
          <p className="privacy__breadcrumb--current">Cookie Consent</p>
        </div>
      </div>
    </section>
  )
}

export default Cookie