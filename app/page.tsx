import Hero from '@/components/Hero';
import About from '@/components/About';
import Products from '@/components/Products';
import Values from '@/components/Values';
import VideoSection from '@/components/VideoSection';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <About />
      <Products />
      <Values />
      <VideoSection />
      <Contact />
    </main>
  );
}
