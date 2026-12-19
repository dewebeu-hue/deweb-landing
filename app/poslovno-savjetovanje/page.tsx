import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("consulting");

export default function Page() {
  return <ServicePage service="consulting" />;
}
