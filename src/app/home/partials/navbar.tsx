"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { navigationData } from "@/constant/navigation-data";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { useState, useEffect } from "react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/20 backdrop-blur-2xl shadow-lg" : "bg-transparent"}`}
    >
      <div className="custom-container flex-between h-16 md:h-21">
        {/* logo */}
        <Image
          src="/images/company-logo.svg"
          width={158}
          height={36}
          alt="company-logo"
          className="max-md:h-8 max-md:w-39.5"
        />

        {/* navigation */}
        <nav className="hidden lg:block">
          <ul className="flex-start gap-3 text-text-md font-semibold text-neutral-25">
            {navigationData.map((data) => (
              <li key={data.label}>
                <Link href={data.href} className="hover:text-primary-200">
                  {data.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* button */}
        <Button asChild className="hidden lg:flex">
          <Link href="/contact">Let&apos;s Talk</Link>
        </Button>

        {/* hamburger menu */}
        <MenuIcon size={24} className="lg:hidden" />
      </div>
    </header>
  );
};
