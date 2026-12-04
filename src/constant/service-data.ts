import { StaticImageData } from "next/image";

import webdev from "../../public/icons/webdev.svg";
import mobile from "../../public/icons/mobileapp.svg";
import ui from "../../public/icons/ui-ux.svg";
import cloud from "../../public/icons/cloud.svg";
import softdev from "../../public/icons/softdev.svg";
import it from "../../public/icons/it-infra.svg";
import cyber from "../../public/icons/security.svg";
import qa from "../../public/icons/solutions.svg";
import support from "../../public/icons/helpdesk.svg";

type ServiceItemsProps = {
  src: StaticImageData;
  label: string;
  description: string;
};

export const ServiceData: ServiceItemsProps[] = [
  {
    src: webdev,
    label: "Web Development",
    description: "Build fast, scalable, and SEO-friendly websites.",
  },
  {
    src: mobile,
    label: "Mobile App Development",
    description: "Native & cross-platform apps tailored to user needs.",
  },
  {
    src: ui,
    label: "UI/UX Design",
    description: "Delight users with intuitive and beautiful interfaces.",
  },
  {
    src: cloud,
    label: "Cloud Solutions",
    description: "Secure and flexible cloud infrastructure for your growth.",
  },
  {
    src: softdev,
    label: "Software Development",
    description: "Custom solutions built around your business logic.",
  },
  {
    src: it,
    label: "IT Infrastructure",
    description: "Scale your backend with reliable tech foundations.",
  },
  {
    src: cyber,
    label: "Cybersecurity Services",
    description: "Stay protected with enterprise-grade security.",
  },
  {
    src: qa,
    label: "QA Solutions",
    description: "Ensure performance with rigorous testing frameworks.",
  },
  {
    src: support,
    label: "IT Consulting & Support",
    description: "Make smarter tech decisions with expert guidance.",
  },
];
