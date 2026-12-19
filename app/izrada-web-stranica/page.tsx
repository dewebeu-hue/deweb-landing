import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("web");

export default function Page() {
  return <ServicePage service="web" />;
}
