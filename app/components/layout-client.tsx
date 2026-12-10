"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navigation from "./Navigation";
import Footer from "./Footer";
import MoonHazeBackdrop from "./moon-haze-backdrop";

export default function LayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <MoonHazeBackdrop />
      <Navigation />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
