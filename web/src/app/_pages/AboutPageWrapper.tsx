"use client"

import { useVersion } from "@/lib/VersionContext";
import AboutPage from "./AboutPage";
import AboutPageV2 from "./v2/AboutPageV2";

export default function AboutPageWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <AboutPage /> : <AboutPageV2 />;
}
