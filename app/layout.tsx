import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/navigation";
// import { Logo, NavBar } from "@/components/navigation";
// import { footer } from "@/constants";
// import Link from "next/link";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
export const metadata: Metadata = {
  title: "Cloud Scope",
  description: "Cloud Scope your go to Master the chore of cloud computing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <NavBar />
        <main className="container mx-auto max-xl:px-4 py-6 lg:pt-12 min-h-[calc(100dvh-4rem)]">
          {children}
        </main>
        <footer className="border-t border-t-slate-200 h-14 px-4 ">
          {/* <div className="container mx-auto *:not-first:text-slate-500 flex justify-between items-center h-full">
            <Logo />
            <div className="flex items-center text-xs gap-4">
              {footer.map(({name, href})=> <Link key={name} href={href}>{name}</Link>)}
            </div>
          </div> */}
          <p className="container mx-auto text-sm text-center text-muted-foreground flex items-center justify-center h-full">
            © {new Date().getFullYear()} Cloud Scope. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
