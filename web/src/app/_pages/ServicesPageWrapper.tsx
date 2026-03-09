"use client"

import { useVersion } from "@/lib/VersionContext";
import ServicesPage from "./ServicesPage";
import ServicesPageV2 from "./v2/ServicesPageV2";

export default function ServicesPageWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <ServicesPage /> : <ServicesPageV2 />;
}
