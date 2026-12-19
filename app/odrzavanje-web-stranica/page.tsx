import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("maintenance");

export default function Page() {
  return <ServicePage service="maintenance" />;
}
