import { ReactNode } from "react";

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
    container?: boolean;
}

export default function Section({
    children,
    className = "",
    id = "",
    container = true,
}: SectionProps) {
    return (
        <section
            id={id}
            className={`relative w-full ${className}`}
        >
            <div className={container ? "max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-24" : ""}>
                {children}
            </div>
        </section>
    );
}
