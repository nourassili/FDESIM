import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FDE Sim",
  description: "A mock forward-deployed engineer interview.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#f6f5f2] font-sans text-slate-800">{children}</body>
    </html>
  );
}
