import "~/app/globals.css";

import { type Metadata } from "next";
import { ThemeProvider } from "~/components/viewer/ThemeContext";

export const metadata: Metadata = {
  title: "Start Your QA Career — SQA Foundations | Programming Hero",
  description:
    "Presentation deck engine for the 90-video SQA Course by Programming Hero",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const THEME_INIT_SCRIPT = `(function(){try{var v=["ph-royal-purple","ph-neon-violet","ph-brand","cyber-cyan","sunset-amber","daylight","solarized-light","dim-slate","nord","dracula","solarized-dark"];var p=new URLSearchParams(window.location.search).get("theme");var s=localStorage.getItem("qa-deck-theme")||localStorage.getItem("home-theme");var t=(p&&v.indexOf(p)!==-1)?p:(s&&v.indexOf(s)!==-1)?s:"ph-royal-purple";document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="ph-royal-purple" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,400&family=Noto+Sans+Bengali:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[var(--bg-deep)] text-[var(--cream)] antialiased selection:bg-[rgba(var(--accent-rgb),0.3)] selection:text-[var(--cream)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
