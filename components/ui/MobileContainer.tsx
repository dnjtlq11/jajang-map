import { cn } from "@/lib/utils";

interface MobileContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export default function MobileContainer({ children, className, ...props }: MobileContainerProps) {
    return (
        <div
            className={cn(
                "min-h-[100dvh] w-full max-w-[480px] mx-auto bg-white shadow-2xl relative flex flex-col overflow-hidden",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
