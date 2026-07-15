"use client";

import {
    Brain,
    Code2,
    FileText,
    Image,
    Search,
    Wand2,
} from "lucide-react";

import {
    useWorkspaceActions,
    type WorkspaceAction,
} from "@/hooks/useWorkspaceActions";
import { useComposerFocus } from "@/hooks/useComposerFocus";

import ActionCard from "./ActionCard";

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
        <section
            className="
        space-y-5

        sm:space-y-6

        lg:space-y-7
    "
        >
            <div className="text-center sm:text-left">
                <h2
                    className="
        text-[18px]

        font-semibold

        tracking-[-0.02em]

        text-white

        sm:text-[22px]

        lg:text-[26px]
    "
                >
                    Start something new
                </h2>

                <p
                    className="
        mx-auto

        mt-3

        max-w-[34rem]

        text-[13px]

        leading-[1.7]

        tracking-[-0.01em]

        text-zinc-400

        sm:mx-0

        sm:text-[15px]

        sm:leading-[1.75]
    "
                >
                    Choose a workflow to begin.
                    Nexus automatically adapts
                    to your task.
                </p>
            </div>

            <div
                className="
                    grid

                   grid-cols-2

gap-3

                    sm:grid-cols-2
                   sm:gap-5

                    lg:grid-cols-3
                    lg:gap-6
                "
            >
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
                                focusComposer();
                            });
                        }}
                    />
                ))}
            </div>
        </section>
    );
}