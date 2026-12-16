import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NETQUEST — Learn Networking. Play. Master.",
  description: "Learn networking concepts through friendly interactive games, challenges and bite-sized lessons.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
