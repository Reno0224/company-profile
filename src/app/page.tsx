import { Navbar } from "./home/partials/navbar";
import { HeroSection } from "./home/partials/hero";
import { TrustedCompanies } from "./home/partials/trusted-by";
import { ItsolutionSection } from "./home/partials/it-solution";
import { OurProcess } from "./home/partials/our-process";
import { Services } from "./home/partials/service";
import { Industry } from "./home/partials/industry";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <TrustedCompanies />
      <ItsolutionSection />
      <OurProcess />
      <Services/>
      <Industry/>``
    </div>
  );
}
