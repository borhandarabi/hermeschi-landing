import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HermesChi · Your AI agent’s command center",
  description:
    "Open-source web UI for your agent. Chat, memory, skills, terminal, and files in one interface.",
  metadataBase: new URL("https://hermeschi.ir"),
  alternates: {
    canonical: "https://hermeschi.ir",
  },
  openGraph: {
    title: "HermesChi · Your AI agent’s command center",
    description:
      "Open-source web UI for your agent. Chat, memory, skills, terminal, and files in one interface.",
    url: "https://hermeschi.ir",
    siteName: "HermesChi",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png?v=5", width: 1200, height: 630, alt: "HermesChi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HermesChi · Your AI agent’s command center",
    description:
      "Chat, memory, skills, terminal, and files — one interface for everything your agent does.",
    images: ["/og-image.png?v=5"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeBootScript = `
    (() => {
      try {
        const stored = localStorage.getItem('hermeschi-landing-theme');
        const mode = stored === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', mode);
        document.documentElement.style.colorScheme = mode;

        // Locale + RTL bootstrap
        const storedLocale = localStorage.getItem('hermeschi-landing-locale');
        const supportedLocales = ['en', 'fa'];
        let locale = 'en';
        if (storedLocale && supportedLocales.indexOf(storedLocale) !== -1) {
          locale = storedLocale;
        } else {
          const navLang = (navigator && navigator.language) || '';
          if (supportedLocales.indexOf(navLang) !== -1) {
            locale = navLang;
          } else {
            const short = navLang.split('-')[0];
            if (supportedLocales.indexOf(short) !== -1) locale = short;
          }
        }
        const rtlLocales = ['fa'];
        const dir = rtlLocales.indexOf(locale) !== -1 ? 'rtl' : 'ltr';
        document.documentElement.lang = locale;
        document.documentElement.dir = dir;
      } catch {
        document.documentElement.setAttribute('data-theme', 'light');
        document.documentElement.style.colorScheme = 'light';
      }
    })();
  `;

  return (
    <html lang="en" dir="ltr" data-theme="light">
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        {children}
      </body>
    </html>
  );
}
