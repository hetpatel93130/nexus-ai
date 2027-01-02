import "./globals.css";
import "./spectrum.css";
import "./chroma.css";
import "./elite.css";
import "./workspace.css";
import "./conversation.css";
import "./master-prompt.css";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title:"Nexus AI — Intelligence, without the switching",
    description:"An intelligent workspace for questions, ideas and creation. Nexus intelligently routes your requests across AI models."
};

export default function RootLayout({children}:{children:React.ReactNode}) {
    return <html lang="en" className="h-full" suppressHydrationWarning><body className="nx-body">{children}</body></html>;
}
