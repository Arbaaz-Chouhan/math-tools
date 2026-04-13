import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";

const baloo2 = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo2",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "MathTools – Student Ka Best Friend",
  description:
    "Table Generator, Squares & Cubes, Quiz Mode, LCM HCF, Prime Numbers aur bahut kuch!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={`${baloo2.variable} ${nunito.variable}`}>
      <body style={{ margin: 0, padding: 0 }}>
        <div
          style={{
            minHeight: "100vh",
            background:
              "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
            backgroundAttachment: "fixed",
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
