import { TestiData } from "@/constant/testimonials";
import Image from "next/image";
import { Icon } from "@iconify/react";
import Marquee from "react-fast-marquee";

export const Testimonials = () => {
  return (
    <section className="py-10 lg:py-20" id="testimonials">
      <div className="custom-container">
        <div className="text-center">
          <h2 className="font-bold text-display-sm lg:text-display-xl">
            What Partners Say About Working With Us
          </h2>
          <p className="font-medium text-text-sm lg:text-text-lg text-neutral-400 mt-3">
            Trusted voices. Real experiences. Proven results.
          </p>
        </div>

        <div className="mt-8 lg:mt-12">
          <Marquee
            speed={70}
            gradient
            gradientColor="#000000"
            gradientWidth={100}
            autoFill
            pauseOnHover
            className="overflow-y-hidden pt-12 pb-12 "
          >
            {TestiData.map((t) => (
              <div
                key={t.name}
                className="relative mx-5 flex shrink-0 flex-col items-center rounded-2xl border border-neutral-900 bg-neutral-950 px-6 pt-8 pb-16"
                style={{
                  width: "clamp(22.56rem, 49.17vw, 37.13rem)",
                  height: "clamp(17.75rem, 24.17vw, 18.25rem)",
                }}
              >
                <Icon
                  icon="tdesign:quote-filled"
                  className="absolute -top-9 lg:-top-11 left-6 size-16 lg:size-20 text-primary-200"
                />

                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon
                      key={i}
                      icon="line-md:star-filled"
                      className="size-6 text-yellow-400"
                    />
                  ))}
                </div>

                {/* flex-1 pada quote: nama & jabatan selalu rata di bawah */}
                <div className="mt-3 flex flex-1 flex-col text-center">
                  <p className="flex-1 text-text-sm lg:text-text-lg text-neutral-25">
                    {t.quote}
                  </p>
                  <h3 className="mt-6 font-semibold text-text-sm lg:text-text-lg">
                    {t.name}
                  </h3>
                  <p className="text-primary-200 font-semibold text-text-sm lg:text-text-lg">
                    {t.role}
                  </p>
                </div>

                <div className="absolute left-1/2 -bottom-10 -translate-x-1/2">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={80}
                    height={80}
                    className="size-20 rounded-full border-4 border-neutral-950 object-cover"
                  />
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};
