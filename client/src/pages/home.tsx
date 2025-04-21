import HeroSection from "@/components/hero-section";
import Navbar from "@/components/navbar";
import StoryGenerator from "@/components/story-generator";
import FeaturedStories from "@/components/featured-stories";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="font-body bg-neutral-white text-neutral-dark min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-synthwave text-neutral-white">
        <div className="absolute inset-0 bg-gradient-radial"></div>
        <Navbar />
        <HeroSection />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-neutral-white to-transparent"></div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Story Generator Section */}
        <StoryGenerator />
        
        {/* Featured Stories */}
        <FeaturedStories />
        
        {/* Testimonials */}
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}
