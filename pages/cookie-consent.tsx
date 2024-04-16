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
  const CookieConsent = useRef(null);
  const router = useRouter();

  const handleSavePrint = async () => {
    const componentRef = CookieConsent.current;

    if (!componentRef) {
      console.error('Cannot find the component reference');
      return;
    }

    componentRef.style.display = 'block';
    componentRef.style.opacity = '1';
    componentRef.style.pointerEvents = 'visible';
    componentRef.querySelector('.btn-success').style.display = 'none';
    componentRef.style.padding = '50px 50px 50px 50px';
    componentRef.querySelector('.privacy__box').style.padding = '16px 0px';

    try {
      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await html2canvas(componentRef);
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('CookieConsent - goforumrah.com.pdf');

      router.reload();
    } catch (error) {
      console.error('Error generating PDF:', error.message);
    }
  };

  return (
    <div className='privacy' ref={CookieConsent}>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>Cookie Consent</h1>
          <span>December 18, 2022 06:00 AM</span>
        </div>
        <button type='button' className='btn btn-success' onClick={handleSavePrint}>Print / Save</button>
      </div>
      <p className='privacy__explanation'>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti.
      </p>
      <div className='privacy__box'>
        <h4>Terms we use in this Cookie Consent</h4>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto laboriosam vero quo quasi soluta, sapiente maiores cum ad incidunt ipsa. Delectus voluptatibus dolorem alias repellendus quod temporibus consequuntur rerum facere doloribus repellat, at dolor sint? Quisquam quam non laudantium id!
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
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. A, nostrum! Natus odit perspiciatis quam modi ad, soluta qui, dolore doloremque dolores culpa fugit voluptatibus quaerat quasi architecto repudiandae unde a similique aliquam facere obcaecati.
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