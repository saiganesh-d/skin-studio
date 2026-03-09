"use client"

import { useVersion } from "@/lib/VersionContext";
import Footer from "./Footer";
import FooterV2 from "./v2/FooterV2";
import FooterV3 from "../app/_pages/v3/FooterV3";

export default function FooterWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <FooterV3 />;
  if (version === 'v2') return <FooterV2 />;
  return <Footer />;
}
