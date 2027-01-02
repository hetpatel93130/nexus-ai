import Link from "next/link";

export const supportAddress = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "support@nexusai.app";
export function contact(subject: string) {
    return "mailto:" + supportAddress + "?subject=" + encodeURIComponent("Nexus AI · " + subject);
}

export default function LegalLinks({external = false}: {external?: boolean}) {
    return <nav className="nx-policy-links" aria-label="Legal and support">
        {[
            ["/legal", "Legal"], ["/privacy", "Privacy"], ["/terms", "Terms"],
            ["/legal#billing", "Refunds"], ["/legal#contact", "Contact"]
        ].map(([href, label]) => <Link key={href} href={href}
            target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
            {label}
        </Link>)}
    </nav>;
}
