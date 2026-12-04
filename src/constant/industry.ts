import { StaticImageData } from "next/image";

import fintech from "../../public/images/fintech.png";
import ecommerce from "../../public/images/e-commerce.png";
import healtcare from "../../public/images/healt-care.png";

type IndustryItems = {
  id: number;
  name: string;
  description: string;
  images: StaticImageData;
};

export const IndustryData: IndustryItems[] = [
  {
    id: 1,
    name: "Fintech",
    description:
      "We build secure, scalable, and compliant fintech solutions — from digital wallets to core banking systems — tailored to modern financial needs.",
    images: fintech,
  },
  {
    id: 2,
    name: "E-Commerce",
    description:
      "Boost your online sales with fast, reliable platforms designed for seamless shopping experiences, inventory management, and payment integration.",
    images: ecommerce,
  },
  {
    id: 3,
    name: "Healthcare",
    description:
      "Empowering healthcare providers with digital solutions that improve patient care, ensure data privacy, and streamline operational workflows.",
    images: healtcare,
  },
];
