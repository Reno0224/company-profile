import { ProjectData } from "@/constant/projek";
import Image from "next/image";

export const Project = () => {
  return ( 
    <section className="py-10 lg:py-20" id="projects">
      <div className="custom-container">
        <div className="text-center">
          <h2 className="font-bold text-display-sm lg:text-display-xl">
            From Vision to Launch! Projects We&apos;re Proud Of
          </h2>
          <p className="font-medium text-text-sm lg:text-text-lg text-neutral-400 mt-3">
            Take a closer look at our recent work powering startups,
            enterprises, and everything in between.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-5 mt-6 lg:mt-16 ">
          {ProjectData.map((p) => (
            <div key={p.id}>
              <div className="relative rounded-2xl overflow-hidden">
                <Image src={p.images} alt={p.name} width={373} height={373} />
              </div>
              <div className="mt-2 lg:mt-3">
                <p className="font-medium text-text-sm lg:text-text-md text-primary-200">
                  {p.name}
                </p>
                <h3 className="font-bold text-text-md lg:text-text-xl">
                  {p.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
