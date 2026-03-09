"use client"

import { useVersion } from "@/lib/VersionContext";
import Navbar from "./Navbar";
import NavbarV2 from "./v2/NavbarV2";

export default function NavbarWrapper() {
  const { version } = useVersion();
  return version === 'v1' ? <Navbar /> : <NavbarV2 />;
}
