import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/services/ServiceLandingPage";
import {
  buildServicePageMetadata,
  getServiceLandingPage,
} from "@/data/servicePages";

export const metadata: Metadata = buildServicePageMetadata("web-applications");

export default function WebApplicationsServicePage() {
  return (
    <ServiceLandingPage data={getServiceLandingPage("web-applications")} />
  );
}
