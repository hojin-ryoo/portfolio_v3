"use client";

import Navigation from "./Navigation";
import Footer from "./Footer";
import MoonHazeBackdrop from "./moon-haze-backdrop";
import { ToastProvider } from "./motion/toast-provider";
import {
  PageSlideTransition,
  RouteTransitionProvider,
} from "./motion/page-transition";
import { QuickActionsDock } from "./motion/quick-actions-dock";

export default function LayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ToastProvider>
      <RouteTransitionProvider>
        <div className="relative flex min-h-screen flex-col">
          <MoonHazeBackdrop />
          <Navigation />
          <main className="relative z-10 flex-1">
            <PageSlideTransition>{children}</PageSlideTransition>
          </main>
          <Footer />
          <QuickActionsDock />
        </div>
      </RouteTransitionProvider>
    </ToastProvider>
  );
}
