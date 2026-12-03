import type { Metadata } from "next";
import { Figtree, Sora } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "Encodra Digital | Work Smart, Earn Online",
  description:
    "Earn from simple encoding tasks and referrals on any device. Encodra Digital is a global digital earning platform open to members worldwide.",
};

// Applies the saved theme before first paint so there is no flash
// Also flags that JS motion is coming, so animated elements start hidden (no flash).
// Safety net: if the motion layer never boots, reveal everything after 3s.
const themeScript = `try{var d=document.documentElement,t=localStorage.getItem('encodra-theme');if(t)d.dataset.theme=t;d.classList.add('motion-init');setTimeout(function(){d.classList.add('motion-ready')},3000);}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${figtree.variable} ${sora.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
