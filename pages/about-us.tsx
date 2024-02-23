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


const AboutUs = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="privacy-policy">
        <div className="container">
          <AboutUsBreadcrumb />
          <About/>
        </div>
      </main>

      <Footer />
    </Layout>
  )
}

const About = () => {
  return (
    <div className='privacy'>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>About Us</h1>
          <span>December 18, 2022 06:00 AM</span>
        </div>
        <button type='button' className='btn btn-success'>Print / Save</button>
      </div>
      <p className='privacy__explanation'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, numquam! Et unde cupiditate impedit exercitationem a quae atque sed earum. Eveniet, explicabo? Harum voluptatem culpa quisquam asperiores? Minus, odio iusto! Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, corrupti? Ex dolorum harum architecto tenetur quisquam voluptatibus sed, odio provident voluptas soluta officia qui fuga accusamus nemo sequi blanditiis hic! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus accusamus beatae voluptatem, deleniti nostrum soluta excepturi temporibus sequi voluptates esse animi maxime illo velit eligendi repudiandae expedita id unde nihil debitis voluptas perspiciatis. Atque, quos repellat adipisci reiciendis fugit soluta voluptatem quod perferendis magni dolores nulla consectetur cum vel optio! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt fugit cupiditate nisi alias voluptatem praesentium nostrum ut labore nihil, voluptas ipsam minima repellat temporibus sapiente mollitia aspernatur eum quas. Modi eveniet in ratione, accusantium, impedit delectus distinctio repellat doloribus alias tempora magnam maiores! Quos mollitia dolorem eius, nihil ipsum et nulla itaque necessitatibus iste consectetur rerum eos rem excepturi nam nemo laudantium nobis ab. Repellendus delectus recusandae architecto repudiandae esse magni unde quidem, atque rem fugiat perferendis, adipisci quibusdam aperiam suscipit eius sed? Dignissimos nesciunt, ad repudiandae corporis earum omnis quo ut autem odio consectetur itaque illum, ea natus sint?
      </p>
      <div className='privacy__box'>
        <h4>How this site work for you</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi. Quaerat, sit veritatis dolores facilis qui consequuntur nostrum blanditiis obcaecati, aliquid, velit ipsa expedita sapiente rerum dolorum! Tenetur in fugiat veritatis sequi nihil autem maiores ratione et, labore ex sunt cum vel ipsa consectetur similique obcaecati deserunt.

          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed tenetur quae labore unde ad modi totam, hic beatae alias ex soluta ipsum saepe cumque nesciunt? At voluptatum voluptas dolor minima, illo quia itaque, labore, sequi enim provident non ratione dignissimos molestias rerum. Inventore, odit delectus. Cum quo minus beatae eveniet ducimus eos iusto, fugit modi quisquam nihil. Praesentium quibusdam ipsa aspernatur aliquid ullam deleniti in voluptas dicta sapiente aperiam tempore ratione sit sequi deserunt laudantium fuga, hic laborum. Incidunt, earum!

          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat nostrum numquam perspiciatis fuga, beatae sit! Totam odit, provident, ex rem et quod fugit at, officia assumenda hic aliquid consectetur voluptatem.

          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ex, nam?
        </p>
      </div>
      <div className='privacy__box'>
        <h4>What kind of personal data does Goforumrah.com collect?</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatem corrupti necessitatibus, atque quisquam sequi alias veniam ipsam repellat architecto, veritatis fugiat asperiores, vitae minima natus! Corporis quae culpa voluptatum incidunt sapiente cupiditate deleniti quidem vitae dolor deserunt voluptatibus nostrum sit asperiores et explicabo, quam quas veritatis alias, iure possimus quibusdam harum. Explicabo quos qui vel, culpa in maiores omnis laborum dolorum sapiente possimus, aperiam id libero enim nulla! Recusandae alias in nisi assumenda voluptas iste esse id fugiat eaque, quisquam aperiam velit, itaque labore ab delectus, ratione libero atque maxime.

          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione quae labore architecto pariatur odit eveniet maxime nam minus nihil obcaecati aspernatur officiis, exercitationem et, inventore quasi facilis ut quia aperiam repudiandae provident accusantium autem! Ipsa nisi, cumque natus aliquid accusantium ducimus nam ullam soluta totam harum dolores labore rerum suscipit veritatis, unde laboriosam magnam? Iure, in est! Rem recusandae vel, dolorum, natus sequi laboriosam ab, magni dolor eligendi doloremque sunt.
        </p>
      </div>
      <div className='privacy__box'>
        <h4>Why does Goforumrah.com collect and use your personal data?</h4>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi assumenda cupiditate temporibus quis quo quam illo dolore impedit velit, praesentium vel. Eum illum repudiandae error. Esse atque eius eveniet nesciunt.
        </p>
      </div>
    </div>
  )
}

const AboutUsBreadcrumb = () => {
  return (
    <section className='privacy__breadcrumb'>
      <div className='container'>
        <div className="privacy__breadcrumb-inner">
          <Link className="privacy__breadcrumb--link" href="/">Home</Link>
          <p>/</p>
          <p className="privacy__breadcrumb--current">How The Site Work</p>
        </div>
      </div>
    </section>
  )
}

export default AboutUs