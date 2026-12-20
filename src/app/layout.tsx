import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
  },
  title: "Keyvault 0.7.0 | Open-source password manager for Chrome and Brave",
  description:
    "Manage passwords, passkeys and one-time codes in Chrome or Brave with Keyvault 0.7.0. Sync with GitHub or S3, verify backups and practice recovery.",
};

export const viewport: Viewport = {
  themeColor: "#0A0C13",
  colorScheme: "dark",
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark bg-dark-blue"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} bg-dark-blue text-white min-h-screen w-full`}
        style={{ backgroundColor: "#0A0C13", color: "white" }}
      >
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="wrap flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
