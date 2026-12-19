import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("tool");

export default function Page() {
  return <ServicePage service="tool" />;
}
