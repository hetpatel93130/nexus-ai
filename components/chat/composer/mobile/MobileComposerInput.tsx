"use client";

interface MobileComposerInputProps {
    value: string;
    placeholder?: string;
    disabled?: boolean;
    onChange: (value: string) => void;
    onKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
}

export default function MobileComposerInput({
    value,
    placeholder = "Ask Nexus anything...",
    disabled,
    onChange,
    onKeyDown,
}: MobileComposerInputProps) {
    return (
        <textarea
            value={value}
            disabled={disabled}
            placeholder={placeholder}
            rows={1}
            onKeyDown={onKeyDown}
            onChange={(e) => onChange(e.target.value)}
            className="
                w-full
                resize-none
                overflow-hidden

                bg-transparent

                px-5
                py-4

                text-[16px]
                leading-6
                text-white

                placeholder:text-white/45

                outline-none
                border-none
                ring-0

                min-h-[56px]
                max-h-[160px]

                scrollbar-none
            "
        />
    );
}