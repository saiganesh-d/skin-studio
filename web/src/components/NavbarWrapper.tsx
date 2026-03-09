"use client"

import { useVersion } from "@/lib/VersionContext";
import Navbar from "./Navbar";
import NavbarV2 from "./v2/NavbarV2";
import NavbarV3 from "../app/_pages/v3/NavbarV3";

export default function NavbarWrapper() {
  const { version } = useVersion();
  if (version === 'v3') return <NavbarV3 />;
  if (version === 'v2') return <NavbarV2 />;
  return <Navbar />;
}
