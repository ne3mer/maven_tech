import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/services/ServiceLandingPage";
import {
  buildServicePageMetadata,
  getServiceLandingPage,
} from "@/data/servicePages";

export const metadata: Metadata = buildServicePageMetadata("agency-partner");

export default function AgencyPartnerServicePage() {
  return <ServiceLandingPage data={getServiceLandingPage("agency-partner")} />;
}
