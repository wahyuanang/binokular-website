import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return (
    <nav
      aria-label={useTranslations("pagination")("label")}
      role="navigation"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  );
}

export function PaginationItem(props: ComponentProps<"li">) {
  return <li {...props} />;
}

type PaginationLinkProps = ComponentProps<"a"> & {
  isActive?: boolean;
  disabled?: boolean;
};

export function PaginationLink({
  className,
  isActive,
  disabled,
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : props.tabIndex}
      className={cn(
        "grid size-10 place-items-center rounded-xl text-sm font-medium transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive && "bg-primary text-white hover:bg-primary-hover",
        disabled && "pointer-events-none opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({
  className,
  ...props
}: PaginationLinkProps) {
  const t = useTranslations("pagination");
  return (
    <PaginationLink
      aria-label={t("previous")}
      className={cn(
        "rounded-full border border-primary text-primary",
        className,
      )}
      {...props}
    >
      <ChevronLeft className="size-4" />
    </PaginationLink>
  );
}

export function PaginationNext({ className, ...props }: PaginationLinkProps) {
  const t = useTranslations("pagination");
  return (
    <PaginationLink
      aria-label={t("next")}
      className={cn(
        "rounded-full border border-primary text-primary",
        className,
      )}
      {...props}
    >
      <ChevronRight className="size-4" />
    </PaginationLink>
  );
}

export function PaginationEllipsis() {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 place-items-center text-content-muted"
    >
      <MoreHorizontal className="size-4" />
    </span>
  );
}
