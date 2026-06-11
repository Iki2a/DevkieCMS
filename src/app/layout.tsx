import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevKie CMS Portfolio",
  description: "A custom CMS portfolio built with Next.js and Firebase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
