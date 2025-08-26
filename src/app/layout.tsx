
import { Nunito } from "next/font/google";
import "./globals.css";
import ClientLocaleProvider from "../i18n/ClientLocaleProvider";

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
    <html lang="ar">
      <body className={`${nunito.variable} ${nunito.variable} antialiased`}>
        {/* Client locale provider sets html lang/dir and provides i18n messages */}
        <ClientLocaleProvider>{children}</ClientLocaleProvider>
      </body>
    </html>
  );
}
