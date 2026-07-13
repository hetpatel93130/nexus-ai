import "./globals.css";
import "katex/dist/katex.min.css";

import AppProviders from "@/components/providers/AppProviders";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full"
      suppressHydrationWarning
    >
      <body
        className="
                    min-h-[100dvh]
                    overflow-hidden
                    bg-[#05070D]
                    text-white
                    antialiased
                "
      >
        {/* Premium Light Layers */}
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_55%)]" />

        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.05),transparent_60%)]" />

        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}