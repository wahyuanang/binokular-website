import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        destructive:
          "bg-destructive text-white hover:bg-primary-hover active:bg-primary-active",
        outline:
          "border bg-background hover:bg-secondary-hover active:bg-secondary-active",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active",
        ghost: "hover:bg-accent-hover active:bg-accent-active",
        link: "text-primary underline-offset-4 hover:text-primary-hover hover:underline",
        /** White button on dark/red backgrounds (e.g. "Join Us" in the contact CTA). */
        white: "bg-white text-primary hover:bg-white/90",
        /** White button with dark text on red backgrounds (FAQ contact buttons). */
        light: "bg-white text-[#2a1617] hover:bg-palette-red-light",
        /** Red outline on light backgrounds (secondary hero CTA). */
        "outline-primary": "border border-primary bg-white/70 text-primary hover:bg-primary/5",
        /** White outline on dark/red backgrounds. */
        "outline-light": "border border-white/30 text-white hover:bg-white hover:text-primary",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-[10px] px-3",
        md: "h-11 px-5",
        lg: "h-11 rounded-[10px] px-8",
        xl: "h-12 px-6",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
type Props = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };
export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: Props) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
