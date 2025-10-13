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

export const metadata = { title: "guess what?" };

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
