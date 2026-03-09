"use client"

import { useVersion } from "@/lib/VersionContext";
import ContactPage from "./ContactPage";
import ContactPageV2 from "./v2/ContactPageV2";

export default function ContactPageWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <ContactPage /> : <ContactPageV2 />;
}
