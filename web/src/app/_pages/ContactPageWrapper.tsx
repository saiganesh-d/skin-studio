"use client"

import { useVersion } from "@/lib/VersionContext";
import ContactPage from "./ContactPage";
import ContactPageV2 from "./v2/ContactPageV2";
import ContactPageV3 from "./v3/ContactPageV3";

export default function ContactPageWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <ContactPageV3 />;
  if (version === 'v2') return <ContactPageV2 />;
  return <ContactPage />;
}
