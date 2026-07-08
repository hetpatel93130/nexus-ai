import "./globals.css";
import "katex/dist/katex.min.css";
import ChatSessionProvider from "@/components/providers/ChatSessionProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#05070D] text-white antialiased">

        {/* ✨ PREMIUM LIGHT LAYERS */}
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_55%)]" />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.05),transparent_60%)]" />

        <ChatSessionProvider>
          {children}
        </ChatSessionProvider>

      </body>
    </html>
  );
}