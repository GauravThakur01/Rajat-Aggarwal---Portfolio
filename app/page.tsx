import Navigation from '@/components/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import ImpactDashboard from '@/components/sections/ImpactDashboard';
import Research from '@/components/sections/Research';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function Home() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <ImpactDashboard />
        <Research />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

