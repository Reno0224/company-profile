import { ServiceData } from "@/constant/service-data";
import Image from "next/image";

export const Services = () => {
  return (
    <section className="py-10 lg:py-20" id="service">
      <div className="custom-container">
        <div className="text-center">
          <h2 className="font-bold text-display-sm lg:text-display-xl">
            Smart IT Solutions That Grow With You
          </h2>
          <p className="mt-3 font-medium text-neutral-400 text-text-sm lg:text-text-lg">
            Tailored tech to boost efficiency, security, and results.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-5 gap-y-10 mt-16">
          {ServiceData.map((service) => (
            <div
              key={service.label}
              className="relative p-5 border border-neutral-900 bg-neutral-950 rounded-2xl"
            >
              <div className="w-16 h-16 lg:w-20 lg:h-20">
                <Image
                  src={service.src}
                  alt={service.label}
                  width={64}
                  height={64}
                  className="absolute -top-7 object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-text-md lg:text-text-xl">
                  {service.label}
                </h3>
                <p className="mt-1 font-medium text-text-sm lg:text-text-md text-neutral-400">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
