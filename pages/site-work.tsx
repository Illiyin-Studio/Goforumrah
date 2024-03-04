import React, { useRef, useState } from 'react'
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
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { useRouter } from 'next/router'


const SiteWork = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="privacy-policy">
        <div className="container">
          <SiteWorkBreadcrumb />
          <HowSiteWork />
        </div>
      </main>

      <Footer />
    </Layout>
  )
}

const HowSiteWork = () => {
  const HowSiteRef = useRef(null);
  const router = useRouter();

  const handleSavePrint = async () => {
    const componentRef = HowSiteRef.current;

    if (!componentRef) {
      console.error('Cannot find the component reference');
      return;
    }

    componentRef.style.display = 'block';
    componentRef.style.opacity = '1';
    componentRef.style.pointerEvents = 'visible';
    componentRef.querySelector('.btn-success').style.display = 'none';
    componentRef.style.padding = '50px 50px 50px 50px';

    try {
      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await html2canvas(componentRef);

      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('HowTheSiteWork - goforumrah.com.pdf');

      router.reload();
    } catch (error) {
      console.error('Error generating PDF:', error.message);
    }
  };

  return (
    <div className='privacy' ref={HowSiteRef}>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>How The Site Work</h1>
          <span>December 18, 2022 06:00 AM</span>
        </div>
        <button type='button' className='btn btn-success' onClick={handleSavePrint}>Print / Save</button>
      </div>
      <p className='privacy__explanation'>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi. Quaerat, sit veritatis dolores facilis qui consequuntur nostrum blanditiis obcaecati, aliquid, velit ipsa expedita sapiente rerum dolorum! Tenetur in fugiat veritatis sequi nihil autem maiores ratione et, labore ex sunt cum vel ipsa consectetur similique obcaecati deserunt.
      </p>
      <div className='privacy__box'>
        <h4>How this site work for you</h4>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias rem necessitatibus impedit autem deleniti dolores, laboriosam nesciunt! Inventore, obcaecati hic!

          Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores mollitia voluptatem similique libero fugiat laudantium sed rerum atque vitae, pariatur magni et? Ex aut quis quas corrupti dignissimos. Adipisci eligendi fuga nam sapiente voluptates, mollitia blanditiis ab quaerat omnis. Sapiente nisi sed, dolorum nostrum incidunt laboriosam omnis autem iure dolor doloremque ab, vero repudiandae. Aliquam id animi quaerat repudiandae consectetur. Numquam fugiat in aliquam dolorem quos placeat temporibus veniam alias.
        </p>
      </div>
      <div className='privacy__box'>
        <h4>What kind of personal data does Goforumrah.com collect?</h4>
        <p>
          We can’t help you book the perfect Trip without information, so when you use our services there are certain things we ask for. This is typically routine information – your name, preferred contact details, the names of the people travelling with you and your payment information. You might also decide to submit additional information related to your upcoming Trip (for example, your anticipated arrival time).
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