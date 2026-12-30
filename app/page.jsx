import Header from "../components/Header";
import Hero from "../components/Hero";
import Trust from "../components/Trust";
import Services from "../components/Services";
import Plans from "../components/Plans";
import Process from "../components/Process";
import Coverage from "../components/Coverage";
import Quote from "../components/Quote";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import { QuoteProvider } from "../components/Quote";
export default function Home() {
  return (
    <QuoteProvider>
      <Header />
      <main id="inicio">
        <Hero />
        <Trust />
        <Services />
        <Plans />
        <Process />
        <Coverage />
        <Quote />
        <Faq />
      </main>
      <Footer />
    </QuoteProvider>
  );
}
