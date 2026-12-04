import Marquee from "react-fast-marquee";
import { trustesCompaniesData } from "@/constant/trusted-companies";
import Image from "next/image";

export const TrustedCompanies = () => {
  return (
    <section className="pt-60">
      <div className="text-center text-2xl">
        <h3>Trusted by Global Innovators & Leading Brands</h3>
      </div>
      <div className="custom-container py-20">
        <Marquee
          speed={40}
          gradient={true}
          gradientColor="#000000"
          gradientWidth={60}
          autoFill={true}
          pauseOnHover={true}
          className="mix-blend-luminosity"
        >
          {trustesCompaniesData.map((t) => (
            <Image
              key={t.alt}
              src={t.src}
              alt={t.alt}
              className="mx-12 h-12 w-auto object-contain"
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
};
