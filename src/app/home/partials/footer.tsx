import Image from "next/image";
import { navigationData } from "@/constant/navigation-data";
import Link from "next/link";
import { Icon } from "@iconify/react";

export const Footer = () => {
  return (
    <footer className="py-6 lg:py-10">
      <div className="custom-container bg-neutral-950 border border-neutral-800 p-10 rounded-4xl">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
          <h2 className="max-w-70 font-bold text-display-sm mt-6 md:mt-0 lg:text-display-lg order-2 lg:order-1">
            LET&apos;S DISCUSS YOUR IDEAS
          </h2>
          <div className="w-full max-w-39.5 relative order-1 lg:order-2">
            <Image
              src="/images/company-logo.svg"
              width={158}
              height={36}
              alt="company-logo"
              className="max-md:h-8 max-md:w-39.5"
            />
          </div>
        </div>
        <div className="h-px bg-neutral-800 w-full mb-6 mt-3 lg:my-15 md:mb-0" />
        <div className="md:flex-between">
          <nav className="">
            <ul className="flex flex-col md:flex-row gap-3 text-text-md font-semibold text-neutral-25">
              {navigationData.map((data) => (
                <li key={data.label}>
                  <Link href={data.href} className="hover:text-primary-200">
                    {data.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-4 mt-6 md:mt-0">
            <div className="aspect-square rounded-full bg-black border border-neutral-800 size-10 flex-center">
              <Link href="/">
                <Icon icon={"fa:facebook"} />
              </Link>
            </div>
            <div className="aspect-square rounded-full bg-black border border-neutral-800 size-10 flex-center">
              <Link href="/">
                <Icon icon={"fa:instagram"} />
              </Link>
            </div>
            <div className="aspect-square rounded-full bg-black border border-neutral-800 size-10 flex-center">
              <Link href="/">
                <Icon icon={"fa:linkedin"} />
              </Link>
            </div>
            <div className="aspect-square rounded-full bg-black border border-neutral-800 size-10 flex-center">
              <Link href="/">
                <Icon icon={"fa-brands:tiktok"} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
