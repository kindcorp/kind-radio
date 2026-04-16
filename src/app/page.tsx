import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import LiveSection from '@/components/LiveSection';
import ArchiveSection from '@/components/ArchiveSection';
import KidkidzSection from '@/components/KidkidzSection';
import RadioPlayer from '@/components/RadioPlayer';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LiveSection />
      <ArchiveSection />
      <KidkidzSection />
      <RadioPlayer />
      <Footer />
    </main>
  );
}
