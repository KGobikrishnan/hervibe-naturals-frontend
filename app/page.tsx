import SmoothScroll from "./components/SmoothScroll";
import FloatingBackground from "./components/FloatingBackground";
import Navbar from "./components/Navbar";
import MobileNav from "./components/MobileNav";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import About from "./components/About";
import Categories from "./components/Categories";
import WhyLove from "./components/WhyLove";
import Ingredients from "./components/Ingredients";
import ComingSoon from "./components/ComingSoon";
import Testimonials from "./components/Testimonials";
import InstagramGrid from "./components/InstagramGrid";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      {/* Floating Particle Background & Ambient Mesh Blobs */}
      <FloatingBackground />

      {/* Global Navigation Controls */}
      <Navbar />
      <MobileNav />

      {/* Core Page Content Sections */}
      <main className="flex-grow">
        <Hero />
        <Trust />
        <About />
        <Categories />
        <WhyLove />
        <Ingredients />
        <Testimonials />
        <ComingSoon />
        <InstagramGrid />
      </main>

      {/* Luxury Footer */}
      <Footer />
    </SmoothScroll>
  );
}
