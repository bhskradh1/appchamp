import Head from 'next/head';
import Header from '../components/Header';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div>
      <Head><title>Contact - Champion English School</title></Head>
      <Header />
      <Contact />
      <Footer />
    </div>
  );
}
