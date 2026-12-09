import type { Metadata } from "next";
import FavoritasView from "@/components/FavoritasView";

export const metadata: Metadata = {
  title: "Mis favoritas",
  description: "Las cartas que guardaste para rejugar.",
  robots: { index: false, follow: false },
};

export default function FavoritasPage() {
  return <FavoritasView />;
}
