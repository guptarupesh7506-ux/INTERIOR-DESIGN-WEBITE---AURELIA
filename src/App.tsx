import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Authority from './components/Authority';
import SignatureProject from './components/SignatureProject';
import Materials from './components/Materials';
import Transformation from './components/Transformation';
import Philosophy from './components/Philosophy';
import Founder from './components/Founder';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './index.css';

function App() {
  // Smooth scroll behavior for anchor links could be added here
  
  return (
    <div className="app-container">
      <Navigation />
      <main>
        <Hero />
        <Authority />
        <SignatureProject />
        <Transformation />
        <Materials />
        <Philosophy />
        <Founder />
        <Process />
        <Testimonials />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
