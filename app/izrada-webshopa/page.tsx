import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("shop");

export default function Page() {
  return <ServicePage service="shop" />;
}
