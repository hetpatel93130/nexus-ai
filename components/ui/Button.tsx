"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    href?: string;
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
}

const variants = {
    primary:
        "bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.18)]",

    secondary:
        "border border-white/10 bg-white/5 text-white hover:bg-white/10",

    ghost:
        "bg-transparent text-white hover:bg-white/5",

    danger:
        "bg-red-600 text-white hover:bg-red-500",
};

const sizes = {
    sm: "h-9 px-4 text-sm",

    md: "h-11 px-6 text-base",

    lg: "h-14 px-8 text-lg",
};

function ButtonContent({
    children,
    variant = "primary",
    size = "md",
    loading = false,
    disabled,
    leftIcon,
    rightIcon,
    fullWidth,
    className,
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            disabled={disabled || loading}
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-300",
                "focus:outline-none focus:ring-2 focus:ring-cyan-400/50",
                "disabled:cursor-not-allowed disabled:opacity-60",
                variants[variant],
                sizes[size],
                fullWidth && "w-full",
                className
            )}
        >
            {loading ? (
                <Loader2
                    size={18}
                    className="animate-spin"
                />
            ) : (
                leftIcon
            )}

            <span>{children}</span>

            {!loading && rightIcon}
        </button>
    );
}

export default function Button(props: ButtonProps) {
    if (props.href) {
        return (
            <Link href={props.href}>
                <ButtonContent {...props} />
            </Link>
        );
    }

    return <ButtonContent {...props} />;
}