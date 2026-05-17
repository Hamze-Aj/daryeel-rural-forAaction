import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import AboutUsSection from './components/sections/AboutUsSection';
import FlagshipProject from './components/sections/FlagshipProject';
import ImpactSection from './components/sections/ImpactSection';
import HowToHelp from './components/sections/HowToHelp';
import Gallery from './components/sections/Gallery';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutUsSection />
        <FlagshipProject />
        <ImpactSection />
        <HowToHelp />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
