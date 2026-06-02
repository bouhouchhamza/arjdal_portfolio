import Header from './components/Header';
import Hero from './components/Hero';
import ServicesTicker from './components/ServicesTicker';
import SelectedWork from './components/SelectedWork';
import Services from './components/Services';
import About from './components/About';
import StudioPhilosophySection from './components/StudioPhilosophySection';
import Process from './components/Process';
import Values from './components/Values';
import Footer from './components/Footer';
import InvestmentSection from './components/InvestmentSection';
import HeaderCTA from './components/HeaderCTA';
import BrandTicker from './components/BrandTicker';

function App() {
  return (
    <div className="min-h-screen w-full bg-background text-textPrimary flex flex-col antialiased">
      {/* Premium Header */}
      <Header />

      {/* Main Core Sections */}
      <main className="flex-grow flex flex-col w-full">
        {/* Editorial Splash Screen & Studio Intro */}
        <Hero />

        {/* Infinite Horizontal Services Ticker Banner */}
        <ServicesTicker
          items={["GRAPHIC DESIGN", "BRANDING", "UI/UX", "SOCIAL MEDIA"]}
          dotColor="#D8D8D8"
        />

        {/* Selected Bento Works */}
        <SelectedWork />

        {/* Carousel Services Cards */}
        <Services />

        {/* Second horizontal ticker / Brand Ticker */}
        <ServicesTicker
          items={[
            "BRAND STRATEGY",
            "VISUAL IDENTITY",
            "IDENTITY SYSTEMS",
            "DIGITAL PRESENCE",
            "PRODUCT INTERFACES"
          ]}
          dotColor="#DEF81D"
        />

        {/* Founder Bio and Philosophy */}
        <About />

        {/* Studio Philosophy Section */}
        <StudioPhilosophySection />

        {/* Creative Methodology Cards */}
        <Process />

        {/* Shared Wrapper for Investment and Values */}
        <div className="investment-matter-wrapper">
          <div className="bridge-line"></div>
          
          {/* Investment Price Breakdown */}
          <InvestmentSection />

          {/* Interactive Values Grid */}
          <Values />
        </div>

        {/* Brand Ticker Section */}
        <BrandTicker />

        {/* Header CTA Section */}
        <HeaderCTA />

        <Footer />
      </main>
    </div>
  );
}

export default App;
