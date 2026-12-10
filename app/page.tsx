import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import {
  Featured,
  Categories,
  PaymentAndOrder,
  CustomConsultation,
  WhyUs,
  About,
  FinalCTA,
} from "@/components/Sections";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Featured />
        <Categories />
        <PaymentAndOrder />
        <CustomConsultation />
        <WhyUs />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
