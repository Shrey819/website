import HeroSection from "../../components/home/HeroSection";
import CategorySection from "../../components/home/CategorySection";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import PromoBanner from "../../components/home/PromoBanner";
import BrandsSection from "../../components/home/BrandsSection";
import BenefitsSection from "../../components/home/BenefitsSection";
import NewsletterSection from "../../components/home/NewsletterSection";

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <BrandsSection />
      <BenefitsSection />
      <NewsletterSection />
    </div>
  );
};

export default Home;

