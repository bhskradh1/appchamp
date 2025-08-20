import { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import NoticeBoard from '../components/NoticeBoard';
import Events from '../components/Events';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('/api/notices').then(res => res.json()).then(setNotices);
    fetch('/api/events').then(res => res.json()).then(setEvents);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Champion English School - Sayapatri Margha, Dharan-15, Nepal</title>
        <meta name="description" content="Champion English School provides quality education in Dharan, Nepal" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <Hero />
      <About />
      <NoticeBoard notices={notices} />
      <Events events={events} />
      <Contact />
      <Footer />
    </div>
  );
}
