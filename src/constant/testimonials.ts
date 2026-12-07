import emily from "../../public/images/emilychen.svg";
import sarah from "../../public/images/sarah.svg";
import john from "../../public/images/johnlee.svg";
import { StaticImageData } from "next/image";

type TestiItems = {
  quote: string;
  name: string;
  role: string;
  avatar: StaticImageData;
};

export const TestiData: TestiItems[] = [
  {
    quote:
      "“The team delivered exactly what we needed — on time and with outstanding quality. Their attention to detail and communication were top-notch.”",
    name: "Sarah Tan",
    role: "Product Manager at Finovate",
    avatar: sarah,
  },
  {
    quote:
      "“The collaboration was seamless, and the results surpassed our expectations. Their expertise transformed our ideas into a successful product.”",
    name: "Emily Chen",
    role: "Marketing Head at Tech Solutions",
    avatar: emily,
  },
  {
    quote:
      "“Working with this team was a game-changer for our project. They understood our vision and turned it into reality efficiently and effectively.”",
    name: "John Lee",
    role: "Creative Director at Innovate Corp",
    avatar: john,
  },
];
