import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/services/ServiceLandingPage";
import {
  buildServicePageMetadata,
  getServiceLandingPage,
} from "@/data/servicePages";

export const metadata: Metadata = buildServicePageMetadata("api-integrations");

export default function ApiIntegrationsServicePage() {
  return (
    <ServiceLandingPage data={getServiceLandingPage("api-integrations")} />
  );
}
