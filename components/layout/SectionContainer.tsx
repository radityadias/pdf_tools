import { cn } from "@/lib/utils";

interface SectionContainerProps {
    children: React.ReactNode;
    id?: string;
    className?: string;
}

export default function SectionContainer({ children, id, className } : SectionContainerProps) {
    return (
        <section className={cn("mx-auto w-full space-y-6 py-6 px-5 md:px-25 md:py-12", className)}>
            <div className="">
                { children }
            </div>
        </section>
    )
}