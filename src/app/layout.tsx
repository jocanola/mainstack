import type { Metadata } from "next";
import localFont from "next/font/local";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";


const degular = localFont({
  src: [
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-ThinItalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-SemiboldItalic.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/fonnts.com-DegularDemo-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-degular",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MainStack Dashboard",
  description: "Revenue tracking dashboard",
};

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-serif",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Material Symbols for icons used in Hero */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
        />
      </head>
      <body
        className={`${degular.variable} ${manrope.variable} ${playfair.variable} font-degular`}
      >
       <Header />
       {children}
      </body>
    </html>
  );
}
