"use client"

import { useVersion } from "@/lib/VersionContext";
import Footer from "./Footer";
import FooterV2 from "./v2/FooterV2";

export default function FooterWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <Footer /> : <FooterV2 />;
}
