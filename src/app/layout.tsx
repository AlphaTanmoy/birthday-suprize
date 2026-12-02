
import type { Metadata } from "next";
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
        <div className="gingham-background" />
        {children}
      </body>
    </html>
  );
}
