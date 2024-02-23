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


const SiteWork = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="privacy-policy">
        <div className="container">
          <SiteWorkBreadcrumb />
          <HowSiteWork/>
        </div>
      </main>

      <Footer />
    </Layout>
  )
}

const HowSiteWork = () => {
  return (
    <div className='privacy'>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>How The Site Work</h1>
          <span>December 18, 2022 06:00 AM</span>
        </div>
        <button type='button' className='btn btn-success'>Print / Save</button>
      </div>
      <p className='privacy__explanation'>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi. Quaerat, sit veritatis dolores facilis qui consequuntur nostrum blanditiis obcaecati, aliquid, velit ipsa expedita sapiente rerum dolorum! Tenetur in fugiat veritatis sequi nihil autem maiores ratione et, labore ex sunt cum vel ipsa consectetur similique obcaecati deserunt.

          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed tenetur quae labore unde ad modi totam, hic beatae alias ex soluta ipsum saepe cumque nesciunt? At voluptatum voluptas dolor minima, illo quia itaque, labore, sequi enim provident non ratione dignissimos molestias rerum. Inventore, odit delectus. Cum quo minus beatae eveniet ducimus eos iusto, fugit modi quisquam nihil. Praesentium quibusdam ipsa aspernatur aliquid ullam deleniti in voluptas dicta sapiente aperiam tempore ratione sit sequi deserunt laudantium fuga, hic laborum. Incidunt, earum!
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi. Quaerat, sit veritatis dolores facilis qui consequuntur nostrum blanditiis obcaecati, aliquid, velit ipsa expedita sapiente rerum dolorum! Tenetur in fugiat veritatis sequi nihil autem maiores ratione et, labore ex sunt cum vel ipsa consectetur similique obcaecati deserunt.

          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed tenetur quae labore unde ad modi totam, hic beatae alias ex soluta ipsum saepe cumque nesciunt? At voluptatum voluptas dolor minima, illo quia itaque, labore, sequi enim provident non ratione dignissimos molestias rerum. Inventore, odit delectus. Cum quo minus beatae eveniet ducimus eos iusto, fugit modi quisquam nihil. Praesentium quibusdam ipsa aspernatur aliquid ullam deleniti in voluptas dicta sapiente aperiam tempore ratione sit sequi deserunt laudantium fuga, hic laborum. Incidunt, earum!
      </p>
      <div className='privacy__box'>
        <h4>How this site work for you</h4>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias rem necessitatibus impedit autem deleniti dolores, laboriosam nesciunt! Inventore, obcaecati hic!

          Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores mollitia voluptatem similique libero fugiat laudantium sed rerum atque vitae, pariatur magni et? Ex aut quis quas corrupti dignissimos. Adipisci eligendi fuga nam sapiente voluptates, mollitia blanditiis ab quaerat omnis. Sapiente nisi sed, dolorum nostrum incidunt laboriosam omnis autem iure dolor doloremque ab, vero repudiandae. Aliquam id animi quaerat repudiandae consectetur. Numquam fugiat in aliquam dolorem quos placeat temporibus veniam alias.

          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem aperiam, a incidunt nobis, accusantium ullam ducimus, distinctio impedit blanditiis nostrum harum commodi. Veniam dolores debitis ex, illo asperiores consectetur doloribus.

          Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit facilis, error officiis, eligendi minima fugiat perspiciatis repellendus fugit itaque, ad iste culpa. Reprehenderit deleniti repudiandae, modi animi debitis nisi alias!
        </p>
      </div>
      <div className='privacy__box'>
        <h4>What kind of personal data does Goforumrah.com collect?</h4>
        <p>
          We can’t help you book the perfect Trip without information, so when you use our services there are certain things we ask for. This is typically routine information – your name, preferred contact details, the names of the people travelling with you and your payment information. You might also decide to submit additional information related to your upcoming Trip (for example, your anticipated arrival time).
          In addition to this, we also collect information from the computer, phone, tablet or other device you use to access our services. This includes the IP address, the browser you’re using and your language settings. There are also situations in which we receive information about you from others or when we automatically collect other information.
          This is the general overview but if you’d like to know more about the information we collect, we go into more detail below.
        </p>
      </div>
      <div className='privacy__box'>
        <h4>Why does Goforumrah.com collect and use your personal data?</h4>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Mollitia cum maiores exercitationem fugit ipsam, velit animi nam sapiente. Eum minima quis, alias atque, facilis voluptate impedit non nesciunt officiis ea delectus accusantium? Culpa, veniam. At cupiditate optio similique deleniti, neque mollitia earum sit, repudiandae debitis, molestiae aliquid non? Repudiandae, accusamus?
        </p>
      </div>
    </div>
  )
}

const SiteWorkBreadcrumb = () => {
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

export default SiteWork