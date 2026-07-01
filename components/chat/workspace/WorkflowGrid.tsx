"use client";

import {
    Brain,
    Code2,
    FileText,
    Image,
    Search,
    Wand2,
} from "lucide-react";

import ActionCard from "./ActionCard";

const workflows = [
    {
        title: "Research",
        description:
            "Explore complex topics with deep reasoning and reliable answers.",
        icon: Search,
        accent: "cyan",
    },
    {
        title: "Create",
        description:
            "Write articles, emails, presentations, and creative content effortlessly.",
        icon: FileText,
        accent: "violet",
    },
    {
        title: "Code",
        description:
            "Build applications, debug code, and architect production systems.",
        icon: Code2,
        accent: "emerald",
    },
    {
        title: "Image",
        description:
            "Generate visuals, concepts, illustrations, and design inspiration.",
        icon: Image,
        accent: "amber",
    },
    {
        title: "Think",
        description:
            "Brainstorm ideas, solve difficult problems, and plan strategically.",
        icon: Brain,
        accent: "blue",
    },
    {
        title: "Automate",
        description:
            "Design intelligent workflows that save time and reduce repetitive work.",
        icon: Wand2,
        accent: "pink",
    },
] as const;

export default function WorkflowGrid() {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-2xl font-semibold text-white">
                    Start something new
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">
                    Choose a workflow to begin. Nexus will adapt the experience
                    to the task you're working on.
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {workflows.map((workflow) => (
                    <ActionCard
                        key={workflow.title}
                        title={workflow.title}
                        description={workflow.description}
                        icon={workflow.icon}
                        accent={workflow.accent}
                    />
                ))}
            </div>
        </section>
    );
}