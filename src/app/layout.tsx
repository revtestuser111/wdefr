import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brightlingo | Learn a little. Shine a lot.",
  description: "A playful language-learning adventure for curious kids.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
