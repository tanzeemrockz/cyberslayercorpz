import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Redirecting to CyberSlayerCorpz Club...",
  description: "Redirecting to joinslc.xyz",
};

export default function ClubPage() {
  redirect("https://joinslc.xyz");
}
