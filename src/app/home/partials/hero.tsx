import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const HeroSection = () => {
  return (
    <section className="custom-container relative flex flex-col pt-31.5 lg:pt-57.5  lg:flex-row ">
      {/* kiri */}
      <div className="w-full max-w-163 z-30">
        <h1 className="font-bold text-display-lg lg:text-display-3xl">
          Your Tech Partner for{" "}
          <span className="text-primary-500">Smarter Growth</span>
        </h1>
        <p className="font-semibold text-text-md lg:text-text-xl text-neutral-25 mt-2">
          We deliver tailored IT solutions to help you scale with speed and
          confidence.
        </p>

        <Button asChild className="mt-10 w-full lg:w-auto" size="sm">
          <Link href="/contact">Let&apos;s Talk</Link>
        </Button>
      </div>

      {/* kanan */}

      <div
        className="relative mt-11 aspect-square w-[calc(100%+2rem)] -mx-4
                lg:absolute lg:top-0 lg:left-[50%] lg:mx-0 lg:mt-0
                lg:w-[clamp(24.44rem,61.84vw,46.69rem)]"
      >
        <Image
          alt="hero-image"
          src="/images/hero-img.png"
          fill
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
};
