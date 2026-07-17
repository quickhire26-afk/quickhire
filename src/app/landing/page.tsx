import Header from "@/components/landing/Header";
import SearchBar from "@/components/landing/SearchBar";
import Hero from "@/components/landing/Hero";
import Trending from "@/components/landing/Trending";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] text-gray-900">
      <Header />
      <SearchBar />
      <Hero />
      <Trending />
      <Footer />
    </div>
  );
}
