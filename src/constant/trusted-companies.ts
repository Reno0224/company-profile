import { StaticImageData } from "next/image";

import AdobIcon from "../../public/icons/adobe.svg";
import UpworkIcon from "../../public/icons/upwork.svg";
import ZoomIcon from "../../public/icons/zoom.svg";
import PostmanIcon from "../../public/icons/postman.svg";
import DatabricksIcon from "../../public/icons/databricks.svg";
import AirbnbIcon from "../../public/icons/airbnb.svg";
import DropboxIcon from "../../public/icons/dropbox.svg";
import PaypalIcon from "../../public/icons/paypall.svg";
import NetflixIcon from "../../public/icons/netflix.svg";

type TrustedCompanyProps = {
  src: StaticImageData;
  alt: string;
};

export const trustesCompaniesData: TrustedCompanyProps[] = [
  { src: AdobIcon, alt: "Adobe" },
  { src: UpworkIcon, alt: "Upwork" },
  { src: ZoomIcon, alt: "Zoom" },
  { src: PostmanIcon, alt: "Postman" },
  { src: DatabricksIcon, alt: "Databricks" },
  { src: AirbnbIcon, alt: "Airbnb" },
  { src: DropboxIcon, alt: "Dropbox" },
  { src: PaypalIcon, alt: "Paypal" },
  { src: NetflixIcon, alt: "Netflix" },
];
