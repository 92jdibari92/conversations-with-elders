import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Prayer from "@/components/Prayer";
import ElderGrid from "@/components/ElderGrid";
import Vision from "@/components/Vision";
import Nominate from "@/components/Nominate";
import Support from "@/components/Support";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Prayer />
      <ElderGrid />
      <Vision />
      <Nominate />
      <Support />
      <Footer />
    </>
  );
}
