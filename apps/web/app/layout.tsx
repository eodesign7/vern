import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LangProviderWrapper } from "@/components/lang-provider-wrapper";
import { RootProvider } from "fumadocs-ui/provider/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VERN - Language SDK",
  description: "Modern language and localization SDK for React",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        <RootProvider>
          <LangProviderWrapper>{children}</LangProviderWrapper>
        </RootProvider>
      </body>
    </html>
  );
}
