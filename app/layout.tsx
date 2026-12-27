import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { HeaderOffset } from "@/components/HeaderOffset";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Policy Papers — unofficial Restore Britain mock-up",
  description:
    "Unofficial concept mock-up of a Policy Papers section, with Restore Britain papers grouped under Wealth, Health, Happiness and Order.",
  icons: { icon: "/images/logo-mark.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css?family=Lato:400,400i,700,700i|Montserrat:400,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <HeaderOffset />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
