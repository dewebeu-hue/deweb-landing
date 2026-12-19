import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("video");

export default function Page() {
  return <ServicePage service="video" />;
}
