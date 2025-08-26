
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "800"], // 👈 800 = ExtraBold
  variable: "--font-nunito",
});

export const metadata = {
  title: "EduLysa – Apprendre autrement",
  description:
    "Apprends en t’amusant grâce à des exercices interactifs et personnalisés. EduLysa suit le programme tunisien et t’aide à progresser à ton rythme.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${nunito.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
