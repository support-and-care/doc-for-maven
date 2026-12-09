import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maven Plugin Catalogue",
  description: "Find the right Maven plugin for the job.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
