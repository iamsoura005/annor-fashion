import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import GlobalUI from "@/components/GlobalUI";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ThemeProvider } from "@/context/ThemeContext";
import AmbientBackground from "@/components/AmbientBackground";

export const metadata: Metadata = {
  title: "ANOOUR | Contemporary Indian Womenswear",
  description: "Timeless Craftsmanship. Modern Indian Luxury. Contemporary womenswear shaped by Calcutta hand embroidery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/*
          Anti-flash script — runs BEFORE React hydrates.
          Reads saved preference (or system preference) and applies data-theme
          to <html> immediately so there's zero flash of wrong theme on load.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = saved || (prefersDark ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {/* Ambient layer — fixed behind all content, reacts to scroll + image color */}
        <AmbientBackground />
        <ThemeProvider>
          <CartProvider>
            <WishlistProvider>
              <LenisProvider>
                <GlobalUI>{children}</GlobalUI>
              </LenisProvider>
            </WishlistProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
