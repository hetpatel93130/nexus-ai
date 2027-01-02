import AppProviders from "@/components/providers/AppProviders";
import ChatSessionProvider from "@/components/providers/ChatSessionProvider";

export default function ChatLayout({children}:{children:React.ReactNode}) {
    return <AppProviders><ChatSessionProvider>{children}</ChatSessionProvider></AppProviders>;
}
