import { About } from "@/components/About";
import { Brands } from "@/components/Brands";
import { Faq } from "@/components/Faq";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Ideas } from "@/components/Ideas";
import { Pricing } from "@/components/Pricing";
import { Services } from "@/components/Services";
import { Works } from "@/components/Works";
import { Calender } from "@/components/Calender";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
export default function Home() {
  return (
    <div className=" font-sans bg-white ">
      <main className="relative">
        <Header />          
        <Hero/>
        <Brands/>
        <Works/>
        <About/>
        <Ideas/>
        <Services/>
        <Pricing/>
        <Faq/>
        <Calender/>
        <CTA/>
        <Footer />
      </main>
    </div>
  );
}
