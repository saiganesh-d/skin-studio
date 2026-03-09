"use client"

import { useVersion } from "@/lib/VersionContext";
import HomePage from "./HomePage";
import HomePageV2 from "./v2/HomePageV2";

export default function HomePageWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <HomePage /> : <HomePageV2 />;
}
