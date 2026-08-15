import Hero from "./Hero/Hero";
import Deals from "./Deals/Deals";
import CategorySection from "./CategorySection/CategorySection";
import SupplierBanner from "./SupplierBanner/SupplierBanner";
import Recommended from "./Recommended/Recommended";
import Services from "./Services/Services";
import Suppliers from "./Suppliers/Suppliers";
import Newsletter from "./Newsletter/Newsletter";

import "./Home.css";

function Home() {
  return (
    <>
      <Hero />

      <Deals />

      <CategorySection
        title="Home & Living"
        category="Home & Living"
      />

      <CategorySection
        title="Consumer Electronics"
        category="Electronics"
      />

      <SupplierBanner />

      <Recommended />

      <Services />

      <Suppliers />

      <Newsletter />
    </>
  );
}

export default Home;
