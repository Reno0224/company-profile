import { StaticImageData } from "next/image";
import porto1 from "../../public/images/porto1.png";
import porto2 from "../../public/images/porto2.png";
import porto3 from "../../public/images/porto3.png";

type ProjectProps = {
  images: StaticImageData;
  name: string;
  title: string;
  id: number;
};
export const ProjectData: ProjectProps[] = [
  { id: 1, images: porto1, name: "Landing Page", title: "Portofolio 1" },
  { id: 2, images: porto2, name: "Landing Page", title: "Portofolio 2" },
  { id: 3, images: porto3, name: "Landing Page", title: "Portofolio 3" },
];
