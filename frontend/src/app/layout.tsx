import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataExtract · Regex Forensics Tool",
  description: "Extract emails, phones, and URLs from messy unstructured text using regex pattern matching.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
