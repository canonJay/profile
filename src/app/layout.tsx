import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/shared/header";
import { cn } from "@/lib/utils";
import { qanelas } from "@/fonts";

export const metadata: Metadata = {
  title: "GoPlayDonate || Личный кабинет",
  description: "Ваш личный кабинет на GoPlayDonate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body
        className={cn(qanelas.className, "flex w-full flex-col items-center")}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
