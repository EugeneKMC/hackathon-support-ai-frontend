import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer px-4 py-2.5 relative overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        secondary: "bg-transparent text-foreground border-primary border",
        inverse:
          "bg-foreground text-background shadow-xs hover:bg-foreground/90",
        destructive:
          "bg-destructive text-primary-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "border-border bg-background text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground border",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary hover:text-primary/80 p-0",
        datePicker:
          "border-input bg-foreground/5 hover:bg-foreground/10 border",
        iconMenu:
          "border-input bg-card hover:bg-muted flex size-15.5! shrink-0 cursor-pointer items-center justify-center rounded-full! border z-0!",
        foreground:
          "bg-foreground/80 text-background hover:bg-foreground/90 p-2.5",
      },
      size: {
        default: "min-h-10 text-sm",
        sm: "py-1.5 px-2 gap-1.5 text-xs",
        lg: "min-h-10 text-sm",
        icon: "p-2",
      },
      spinnerSize: {
        default: "size-4",
        sm: "size-3",
        lg: "size-5",
      },
      rounded: {
        default: "rounded-md",
        full: "rounded-full",
      },
      weight: {
        default: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
      weight: "default",
    },
  },
);

const spinnerSizeVariants = cva(
  "animate-spin [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0",
  {
    variants: {
      size: {
        default: "size-5",
        sm: "size-4",
        lg: "size-6",
      },
    },
  },
);

function Button({
  className,
  variant,
  size = "default",
  rounded,
  weight,
  asChild = false,
  isLoading = false,
  children,
  disabled = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size, rounded, weight, className }),
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-inherit">
              <Loader2
                className={cn(
                  spinnerSizeVariants({
                    size: size as "default" | "sm" | "lg",
                  }),
                )}
              />
            </div>
          )}
          {children}
        </>
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
