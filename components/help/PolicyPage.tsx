import Link from "next/link";
import { Brand } from "../spectrum/Brand";
import LegalLinks, { contact, supportAddress } from "./LegalLinks";
import { FREE_IMAGES, FREE_MESSAGES, PRO_IMAGES, PRO_MESSAGES, PRO_PRICE_INR } from "@/lib/server/usage/EntitlementPolicy";

const plans = <p>The one-time free allowance is {FREE_MESSAGES} messages and {FREE_IMAGES} images across guest and signed-in use. People on a shared network may share this limit. Pro costs ₹{PRO_PRICE_INR} per paid month for {PRO_MESSAGES} messages and {PRO_IMAGES} images. Image generation depends on availability. A request can use an allowance once accepted, even if you stop it or generation fails.</p>;

export default function PolicyPage({page}: {page: "privacy" | "terms" | "legal"}) {
    return <main className="nx-policy">
        <header><Brand/><Link className="nx-link" href="/chat">Open Nexus ↗</Link></header>
        <article>
            <LegalLinks/>
            <h1>{{privacy: "Privacy Policy", terms: "Terms of Service", legal: "Legal & support"}[page]}</h1>
            {page === "privacy" ? <>
                <h2>What you share</h2>
                <p>Nexus processes your prompts, conversation context, uploaded files and responses to answer requests. Google sign-in provides account information such as your name, email and profile image. Avoid submitting passwords or sensitive details about yourself or others.</p>
                <h2>Where conversations go</h2>
                <p>Guest history and device preferences are stored in your browser. Signing in imports guest chats from that browser into the account, then clears the local copy after import. On a shared device, remove any chats you do not want imported before signing in.</p>
                <p>Signed-in conversations are stored in our database. History may include attachment names and metadata. Download generated images while the conversation is open. The image data may be unavailable after reloading.</p>
                <h2>Providers and optional tools</h2>
                <p>Vercel hosts Nexus and Neon provides database storage. Depending on your request, we send relevant content to OpenRouter and selected AI providers, which may include OpenAI, Google or Anthropic. Search and place queries may be shared with Tavily or Google Maps. These services have their own processing and retention policies.</p>
                <p>When nearby results are enabled, Nexus can request your location for local queries with browser permission. Dictation uses your browser’s speech service, which may process audio remotely. Review the transcript before sending. You can revoke microphone and location permissions in browser settings.</p>
                <h2>Identity, usage and payments</h2>
                <p>We use session cookies for sign-in, a guest cookie that can last up to a year, hashed network and browser signals, account identifiers and usage records to apply limits and prevent abuse. Razorpay handles checkout. We process subscription references, payment status and billing periods to manage access.</p>
                <h2>Retention and your choices</h2>
                <p>Delete individual conversations in the sidebar. Removing a conversation from history does not reset your allowance or necessarily remove separate memory, backup, provider or billing records. Some records may be retained for fraud prevention, accounting and legal obligations.</p>
                <p>To ask about data access, correction, deletion, consent or a privacy concern, <a href={contact("Privacy request")}>email a privacy request</a>. Include your account email if applicable. We may need to verify your identity.</p>
            </> : page === "terms" ? <>
                <h2>Using Nexus AI</h2>
                <p>By using Nexus AI at nexusglobe.site, you agree to these terms. Nexus routes prompts to available AI models and tools. You are responsible for activity on your account and for having permission to upload and share the material you submit.</p>
                <h2>Responsible use</h2>
                <p>Respect others’ rights and applicable law. Do not submit unlawful material, impersonate others, disrupt the service, circumvent usage limits or misuse the service to harm others. We may restrict access to address misuse or protect users.</p>
                <h2>Answers and availability</h2>
                <p>Generated content can be inaccurate or similar to other outputs. Check important claims and rights before relying on or publishing a result. Seek qualified advice for consequential decisions. Available models, features and response times may change.</p>
                <h2>Plans and renewals</h2>
                {plans}
                <p>Pro is a recurring digital subscription. Review the amount, billing dates and number of cycles at Razorpay checkout before authorising payment. Access starts after payment verification. See <Link href="/legal#billing">cancellations and refund requests</Link> or <Link href="/pro">manage your plan</Link>.</p>
                <h2>Privacy and questions</h2>
                <p>Read the <Link href="/privacy">Privacy Policy</Link> to understand how your information is handled. These terms do not limit rights that cannot be waived under applicable law.</p>
            </> : <>
                <p>Nexus AI is an online assistant for chat, research and image creation. Read the <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.</p>
                <h2>Service and delivery</h2>
                {plans}
                <p>Pro is delivered digitally to the signed-in account after payment verification. There is no physical shipment. If access is missing, check the account you used at checkout and contact support before paying again.</p>
                <h2 id="billing">Cancellation and refunds</h2>
                <p>Sign in, open <Link href="/pro">Manage Pro</Link> and choose Cancel renewal. Confirm to stop future renewals. Your current paid period stays available until it ends. If you cannot access cancellation, contact support.</p>
                <p>Cancellation does not automatically issue a refund. For duplicate charges, missing access or a refund request, <a href={contact("Billing or refund request")}>contact billing support</a> with your account email, Razorpay payment reference and date. Requests are reviewed individually, subject to applicable consumer rights. Never send card details, passwords or one-time codes.</p>
            </>}
            <h2 id="contact">Contact Nexus AI</h2>
            <p><a href={contact(page === "privacy" ? "Privacy request" : "Support")}>{supportAddress}</a></p>
        </article>
        <footer><LegalLinks/><Link href="/chat">Back to workspace</Link></footer>
    </main>;
}
