import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("automation");

export default function Page() {
  return <ServicePage service="automation" />;
}
