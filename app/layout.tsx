import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, SkipLink } from "@/components/site-header";
import { introParagraphOne, logoUrl, orgFullName } from "@/lib/facts";
import type { Metadata } from "next";
import { Dancing_Script, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import "./hh-interior-v2.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const script = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

const heading = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: orgFullName,
    template: `%s · ${orgFullName}`,
  },
  description: introParagraphOne,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: orgFullName,
    description: "Building Community Through Service.",
    images: [logoUrl],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${heading.variable} ${script.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink />
        <SiteHeader />
        <div id="content" className="flex-1">
          {children}
        </div>
        <SiteFooter />
        <script
          src="https://askaggy.com/widget.js"
          data-widget-id="afd_83496fc9-277e-45b4-85b9-071e5136bb7b"
          defer
        />
        <script src="https://askaggy.com/website-editor.js" defer />
      </body>
    </html>
  );
}
