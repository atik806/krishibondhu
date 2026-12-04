import type { Metadata } from "next";
import { PhoneFrame } from "@/components/farmer/PhoneFrame";

export const metadata: Metadata = {
  title: "Farmer app · KrishiBondhu",
};

export default function FarmerLayout({ children }: { children: React.ReactNode }) {
  return <PhoneFrame>{children}</PhoneFrame>;
}
