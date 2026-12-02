
import type { Metadata } from "next";
import GinghamBackground from "@/components/GinghamBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Special Surprise ❤️",
  description: "Someone made something special for you!",
  keywords: [
    "birthday",
    "surprise",
    "memories",
    "birthday wishes",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GinghamBackground />
        {children}
      </body>
    </html>
  );
}

