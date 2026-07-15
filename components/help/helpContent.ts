export type HelpTopic =
    | "faq"
    | "support"
    | "bug"
    | "feature"
    | "privacy"
    | "terms"
    | "release";

export interface HelpContent {
    title: string;
    subtitle: string;
    sections: {
        heading: string;
        body: string[];
    }[];
}

export const HELP_CONTENT: Record<
    HelpTopic,
    HelpContent
> = {
    faq: {
        title: "Frequently Asked Questions",
        subtitle:
            "Everything you need to know about Nexus AI.",
        sections: [
            {
                heading: "Conversations",
                body: [
                    "Conversations are automatically saved once you're signed in.",
                    "Rename or delete chats at any time from the sidebar.",
                ],
            },
            {
                heading: "AI Responses",
                body: [
                    "Nexus AI automatically selects the best available AI model for your request.",
                    "Streaming responses begin as soon as generation starts.",
                ],
            },
        ],
    },

    support: {
        title: "Contact Support",
        subtitle:
            "Need help? We're here for you.",
        sections: [
            {
                heading: "Support",
                body: [
                    "Email: support@nexusai.app",
                    "Typical response time: 24–48 hours.",
                    "Please include screenshots when reporting problems.",
                ],
            },
        ],
    },

    bug: {
        title: "Report a Bug",
        subtitle:
            "Help us improve Nexus AI.",
        sections: [
            {
                heading: "Include",
                body: [
                    "Device & browser",
                    "Steps to reproduce",
                    "Expected behaviour",
                    "Screenshot if possible",
                ],
            },
        ],
    },

    feature: {
        title: "Request a Feature",
        subtitle:
            "Share your ideas with the team.",
        sections: [
            {
                heading: "Suggestions",
                body: [
                    "Describe your idea.",
                    "Explain why it helps.",
                    "Tell us how you'd use it.",
                ],
            },
        ],
    },

    privacy: {
        title: "Privacy Policy",
        subtitle:
            "Your data belongs to you.",
        sections: [
            {
                heading: "Privacy",
                body: [
                    "Conversations remain private.",
                    "We never sell your personal data.",
                    "Secure authentication protects your account.",
                    "Connections are encrypted in transit.",
                ],
            },
        ],
    },

    terms: {
        title: "Terms of Service",
        subtitle:
            "Using Nexus AI responsibly.",
        sections: [
            {
                heading: "Usage",
                body: [
                    "Do not abuse the platform.",
                    "Do not upload illegal content.",
                    "Respect applicable laws and policies.",
                ],
            },
        ],
    },

    release: {
        title: "Release Notes",
        subtitle:
            "Latest improvements in Nexus AI.",
        sections: [
            {
                heading: "Version 0.1",
                body: [
                    "Premium desktop UI",
                    "Premium mobile UI",
                    "Conversation search",
                    "Streaming responses",
                    "Conversation management",
                    "AI orchestration engine",
                ],
            },
        ],
    },
};