export type HelpTopic = "faq"|"support"|"bug"|"feature"|"privacy"|"terms"|"release";
export interface HelpContent {
    title:string;
    subtitle:string;
    sections:{heading:string;body:string[]}[];
}
export const HELP_CONTENT:Record<HelpTopic,HelpContent>={
    faq:{
        title:"Frequently asked questions",subtitle:"Using the workspace",
        sections:[
            {heading:"How do I find an old chat?",body:["Open Search chats or press ⌘ K or Ctrl K. Search by title or message, then use the arrow keys and Enter."]},
            {heading:"How do I use tools?",body:["Open + to attach files or choose Create an image. Add a description and press Send. Download generated images before reloading the page.","On supported browsers the microphone creates an editable draft. Your browser’s speech service may process audio remotely."]},
            {heading:"Where are my chats saved?",body:["Guest history stays in this browser until you sign in, when it is imported into your account. Use the sidebar to rename or delete chats."]},
            {heading:"Why didn’t my free allowance reset?",body:["Free credits are shared across guest and signed-in use. Shared networks can also share a limit. Check Manage plan and usage for current balances."]}
        ]
    },
    support:{title:"Contact support",subtitle:"Get help",sections:[{heading:"Tell us what happened",body:["Include your device, browser and a brief description. Leave out passwords, payment details and private conversations."]}]},
    bug:{title:"Report a bug",subtitle:"Help us reproduce the problem",sections:[{heading:"What went wrong?",body:["Include your browser, what you did, what you expected and what happened instead. Remove personal details from any screenshots."]}]},
    feature:{title:"Request a feature",subtitle:"Send a suggestion",sections:[{heading:"What would help you?",body:["Tell us what you’re trying to do and how you would use the feature."]}]},
    privacy:{title:"Privacy Policy",subtitle:"Your information",sections:[{heading:"Your choices",body:["Review the Privacy Policy at /privacy to learn about storage, providers and data requests."]}]},
    terms:{title:"Terms of Service",subtitle:"Using Nexus",sections:[{heading:"Service terms",body:["Read /terms for acceptable use, billing and cancellation details."]}]},
    release:{title:"About Nexus AI",subtitle:"Workspace updates",sections:[{heading:"One workspace, multiple AI models",body:["Nexus routes each request based on the task and available models."]},{heading:"What’s new",body:["Compact navigation, searchable conversations, device preferences and an image mode with an editable prompt."]}]}
};
