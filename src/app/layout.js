import { Space_Mono } from "next/font/google";
import "./globals.css";

const spacemono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Create Next App",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spacemono.className} antialiased`}>{children}</body>
    </html>
  );
}
