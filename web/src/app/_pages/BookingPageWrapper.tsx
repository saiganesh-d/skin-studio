"use client"

import { useVersion } from "@/lib/VersionContext";
import BookingPage from "./BookingPage";
import BookingPageV2 from "./v2/BookingPageV2";

export default function BookingPageWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <BookingPage /> : <BookingPageV2 />;
}
