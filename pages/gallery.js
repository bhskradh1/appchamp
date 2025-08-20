import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Gallery() {
  return (
    <div>
      <Head><title>Gallery - Champion English School</title></Head>
      <Header />
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-4">Gallery</h1>
        <p>Coming soon.</p>
      </div>
      <Footer />
    </div>
  );
}
