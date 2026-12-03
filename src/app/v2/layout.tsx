import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./v2.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Encodra Digital | Earn online from simple encoding tasks",
  description:
    "Encode simple digital tasks, refer friends, and track every reward on any device. Encodra Digital is open to members worldwide.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v2 ${bricolage.variable}`}>{children}</div>;
}
