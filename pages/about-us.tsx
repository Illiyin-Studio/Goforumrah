import React, { useState, useRef } from 'react'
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
import { useReactToPrint } from 'react-to-print';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { useRouter } from 'next/router'


const AboutUs = () => {
  return (
    <Layout>
      <Navbar showCurrency={true} />

      <main className="privacy-policy">
        <div className="container">
          <AboutUsBreadcrumb />
          <About />
        </div>
      </main>

      <Footer />
    </Layout>
  )
}

const About = () => {
  const AboutUsRef = useRef(null);
  const router = useRouter();

  const handleAboutSave = async () => {
    const componentRef = AboutUsRef.current;

    if (!componentRef) {
      console.error('Cant find the component reference');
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
      pdf.save('AboutUs - goforumrah.com.pdf');

      //reload the page
      router.reload();
    } catch (error) {
      console.error('Error generating PDF:', error.message);
    }
  };

  return (
    <div className='privacy' ref={AboutUsRef}>
      <div className='privacy__header'>
        <div className='privacy__header-text'>
          <h1>About Us</h1>
          <span>December 18, 2022 06:00 AM </span>
        </div>
        <button type='button' className='btn btn-success' onClick={handleAboutSave}>Print / Save</button>
      </div>
      <p className='privacy__explanation'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, numquam! Et unde cupiditate impedit exercitationem a quae atque sed earum. Eveniet, explicabo? Harum voluptatem culpa quisquam asperiores? Minus, odio iusto! Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, corrupti? Ex dolorum harum architecto tenetur quisquam voluptatibus sed, odio provident voluptas soluta officia qui fuga accusamus nemo sequi blanditiis hic! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus accusamus beatae voluptatem, deleniti nostrum soluta excepturi temporibus sequi voluptates esse animi maxime illo velit eligendi repudiandae expedita id unde nihil debitis voluptas perspiciatis. Atque, quos repellat adipisci reiciendis fugit soluta voluptatem quod perferendis magni dolores nulla consectetur cum vel optio! Lorem ipsum dolor, sit amet consectetur adipisicing elit.
      </p>
      <div className='privacy__box'>
        <h4>How this site work for you</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae fugiat accusantium veniam nulla id quam, eligendi error illo ipsum deserunt consequuntur expedita corporis quod cum laborum ex deleniti enim maxime, totam eum? Saepe, fuga similique quae quidem perspiciatis dignissimos officia quibusdam ipsum repudiandae, earum nulla at natus numquam corrupti, et fugit pariatur animi.
        </p>
      </div>
      <div className='privacy__box'>
        <h4>What kind of personal data does Goforumrah.com collect?</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatem corrupti necessitatibus, atque quisquam sequi alias veniam ipsam repellat architecto, veritatis fugiat asperiores, vitae minima natus! Corporis quae culpa voluptatum incidunt sapiente cupiditate deleniti quidem vitae dolor deserunt voluptatibus nostrum sit asperiores et explicabo, quam quas veritatis alias, iure possimus quibusdam harum.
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
          <p className="privacy__breadcrumb--current">About Us</p>
        </div>
      </div>
    </section>
  )
}

export default AboutUs