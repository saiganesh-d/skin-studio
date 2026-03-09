"use client"

import { useVersion } from "@/lib/VersionContext";
import BookingPage from "./BookingPage";
import BookingPageV2 from "./v2/BookingPageV2";
import BookingPageV3 from "./v3/BookingPageV3";

export default function BookingPageWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <BookingPageV3 />;
  if (version === 'v2') return <BookingPageV2 />;
  return <BookingPage />;
}
