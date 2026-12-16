"use client";

import HeroSection from "@/components/sections/HeroSection";
import BentoSection from "@/components/sections/BentoSection";
import EmpresaSection from "@/components/sections/EmpresaSection";
import InnovacionSection from "@/components/sections/InnovacionSection";
import ProductosSection from "@/components/sections/ProductosSection";
import GaleriaSection from "@/components/sections/GaleriaSection";
import ProcesoSection from "@/components/sections/ProcesoSection";
import ContactoSection from "@/components/sections/ContactoSection";
import Footer from "@/components/Footer";
import TechnicalDivider from "@/components/TechnicalDivider";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BentoSection />
      <TechnicalDivider refCode="SEC-02 / EMPRESA" dim="1360 mm" variant="light" />
      <EmpresaSection />
      <InnovacionSection />
      <ProductosSection />
      <TechnicalDivider refCode="SEC-05 / GALERÍA" dim="1360 mm" variant="light" />
      <GaleriaSection />
      <ProcesoSection />
      <ContactoSection />
      <Footer />
    </>
  );
}
