"use client"

import { useVersion } from "@/lib/VersionContext";
import ServicesPage from "./ServicesPage";
import ServicesPageV2 from "./v2/ServicesPageV2";
import ServicesPageV3 from "./v3/ServicesPageV3";

export default function ServicesPageWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <ServicesPageV3 />;
  if (version === 'v2') return <ServicesPageV2 />;
  return <ServicesPage />;
}
