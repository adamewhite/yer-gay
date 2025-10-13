import "./globals.css";
import { Pinyon_Script, Cutive_Mono } from "next/font/google";

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"], // optional
});

const cutive = Cutive_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"], // optional
});

export const metadata = {
  metadataBase: new URL("https://yer.gay"), // your canonical origin
  title: {
    default: "guess what?",
    template: "%s · yer gay",
  },
  description: "yer gay. 🌸",
  openGraph: {
    title: "guess what?",
    description: "yer gay. 🌸",
    url: "/",
    siteName: "yer gay",
    images: [
      { url: "/chinchilla.gif", width: 1200, height: 630, alt: "yer gay" },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "guess what?",
    description: "yer gay",
    images: ["/chinchilla.gif"],
    // creator: "@yourhandle", // optional
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cutive.className} ${pinyon.className}`}>
        {children}
      </body>
    </html>
  );
}
