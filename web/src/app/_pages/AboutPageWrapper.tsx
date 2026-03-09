"use client"

import { useVersion } from "@/lib/VersionContext";
import AboutPage from "./AboutPage";
import AboutPageV2 from "./v2/AboutPageV2";
import AboutPageV3 from "./v3/AboutPageV3";

export default function AboutPageWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <AboutPageV3 />;
  if (version === 'v2') return <AboutPageV2 />;
  return <AboutPage />;
}
