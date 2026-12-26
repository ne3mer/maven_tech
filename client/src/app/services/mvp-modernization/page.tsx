import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/services/ServiceLandingPage";
import {
  buildServicePageMetadata,
  getServiceLandingPage,
} from "@/data/servicePages";

export const metadata: Metadata =
  buildServicePageMetadata("mvp-modernization");

export default function MvpModernizationServicePage() {
  return (
    <ServiceLandingPage data={getServiceLandingPage("mvp-modernization")} />
  );
}
