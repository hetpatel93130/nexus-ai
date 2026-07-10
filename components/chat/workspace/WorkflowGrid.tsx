"use client";

import {
    Brain,
    Code2,
    FileText,
    Image,
    Search,
    Wand2,
} from "lucide-react";

import { useWorkspaceActions, type WorkspaceAction } from "@/hooks/useWorkspaceActions";

import ActionCard from "./ActionCard";
import { useComposerFocus } from "@/hooks/useComposerFocus";

const workflows = [
    {
        id: "research",
        title: "Research",
        description:
            "Explore complex topics with deep reasoning and reliable answers.",
        icon: Search,
        accent: "cyan",
    },
    {
        id: "create",
        title: "Create",
        description:
            "Write articles, emails, presentations, and creative content effortlessly.",
        icon: FileText,
        accent: "violet",
    },
    {
        id: "code",
        title: "Code",
        description:
            "Build applications, debug code, and architect production systems.",
        icon: Code2,
        accent: "emerald",
    },
    {
        id: "image",
        title: "Image",
        description:
            "Generate visuals, concepts, illustrations, and design inspiration.",
        icon: Image,
        accent: "amber",
    },
    {
        id: "think",
        title: "Think",
        description:
            "Brainstorm ideas, solve difficult problems, and plan strategically.",
        icon: Brain,
        accent: "blue",
    },
    {
        id: "automate",
        title: "Automate",
        description:
            "Design intelligent workflows that save time and reduce repetitive work.",
        icon: Wand2,
        accent: "pink",
    },
] as const satisfies ReadonlyArray<{
    id: WorkspaceAction;
    title: string;
    description: string;
    icon: typeof Search;
    accent: string;
}>;

export default function WorkflowGrid() {
    const { startWorkflow } =
        useWorkspaceActions();

    const { focusComposer } =
        useComposerFocus();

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
                        key={workflow.id}
                        title={workflow.title}
                        description={workflow.description}
                        icon={workflow.icon}
                        accent={workflow.accent}
                        onClick={() => {
                            startWorkflow(workflow.id);

                            requestAnimationFrame(() => {
                                requestAnimationFrame(() => {
                                    focusComposer();
                                });
                            });
                        }}
                    />
                ))}
            </div>
        </section>
    );
}