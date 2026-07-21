import type { MessageSource } from "@/types/chat";

interface MessageSourcesProps {
    sources?: MessageSource[];
}

export default function MessageSources({
    sources,
}: MessageSourcesProps) {

    if (!sources?.length) return null;

    return (
        <div className="mt-5 space-y-2">

            <p
                className="
                    text-xs
                    font-semibold
                    uppercase
                    tracking-wider
                    text-zinc-400
                "
            >
                Sources
            </p>

            {sources.map((source) => (

                <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="
                        block
                        rounded-xl
                        border
                        border-white/10
                        bg-white/[0.03]
                        p-3

                        transition

                        hover:border-cyan-400/30
                        hover:bg-white/[0.05]
                    "
                >

                    <div className="font-medium text-white">
                        {source.title}
                    </div>

                    <div className="truncate text-xs text-zinc-400">
                        {source.url}
                    </div>

                </a>

            ))}

        </div>
    );
}