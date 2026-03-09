"use client"

import { useVersion } from "@/lib/VersionContext";
import HomePage from "./HomePage";
import HomePageV2 from "./v2/HomePageV2";
import HomePageV3 from "./v3/HomePageV3";

export default function HomePageWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <HomePageV3 />;
  if (version === 'v2') return <HomePageV2 />;
  return <HomePage />;
}
