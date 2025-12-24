import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "secondary" | "ghost";
    size?: "default" | "sm" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
    className,
    children,
    disabled,
    type = 'button',
    variant = "default",
    size = "default",
    ...props
}, ref) => {
    
    const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-sm";
    
    const variants = {
        default: "bg-[var(--lm-primary)] text-white hover:bg-[var(--lm-accent)] hover:shadow-lg hover:-translate-y-1 hover:scale-105",
        outline: "border-2 border-[var(--lm-primary)] bg-white hover:bg-[var(--lm-primary-soft)] text-[var(--lm-primary)] hover:shadow-md hover:-translate-y-0.5",
        secondary: "bg-[var(--lm-accent-soft)] text-[var(--lm-text)] border border-[var(--lm-accent)] hover:bg-[var(--lm-accent)] hover:text-white",
        ghost: "hover:bg-[var(--lm-primary-soft)] hover:text-[var(--lm-primary)]"
    };
    
    const sizes = {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 py-1 text-sm",
        lg: "h-12 px-8 py-3 text-lg",
        icon: "h-10 w-10"
    };

    return (
        <button 
            disabled={disabled} 
            ref={ref} 
            type={type}
            className={cn(
                baseClasses,
                variants[variant as keyof typeof variants],
                sizes[size as keyof typeof sizes],
                className
            )}
            {...props}
        >
            {children}
        </button>
    )
});

Button.displayName = 'Button';
export default Button;
