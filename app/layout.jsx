import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

const customFont = localFont({
  src: [
    {
      path: "./fonts/Gazpacho-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/Gazpacho-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Gazpacho-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Gazpacho-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Variable.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--custom-font",
});

export const metadata = {
  title: "HangerNest.Co",
  description: "Detailed and naturally made hangers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased ${customFont.variable}`}>
      <body className="min-h-full flex flex-col no-copy">
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
