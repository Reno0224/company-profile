import { Navbar } from "./home/partials/navbar";
import { HeroSection } from "./home/partials/hero";
import { TrustedCompanies } from "./home/partials/trusted-by";
import { ItsolutionSection } from "./home/partials/it-solution";
import { OurProcess } from "./home/partials/our-process";
import { Services } from "./home/partials/service";
import { Industry } from "./home/partials/industry";
import { Project } from "./home/partials/project";
import { Testimonials } from "./home/partials/testimonials";
import { Faq } from "./home/partials/faq";
import { Contact } from "./home/partials/contact";
import { Footer } from "./home/partials/footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <TrustedCompanies />
      <ItsolutionSection />
      <OurProcess />
      <Services />
      <Industry />
      <Project />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
