import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import type { ButtonSize, ButtonVariant } from "@/types";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps | "href"> & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition-all duration-150 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-tech-teal text-white border border-transparent hover:bg-tech-teal-hover active:bg-tech-teal-hover",
  secondary:
    "bg-white text-deep-navy border border-border-strong hover:bg-light-surface hover:border-deep-navy/40",
  ghost:
    "bg-transparent text-deep-navy border border-transparent hover:bg-light-surface hover:text-tech-teal",
  light:
    "bg-white text-deep-navy border border-transparent hover:bg-light-surface focus-visible:outline-bright-teal",
  "outline-light":
    "bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/40 focus-visible:outline-bright-teal",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

const DISABLED_CLASSES =
  "opacity-50 pointer-events-none cursor-not-allowed select-none";

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    children,
  } = props;

  const isDisabled = Boolean(props.disabled);

  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    isDisabled ? DISABLED_CLASSES : "cursor-pointer",
    className
  );

  if (typeof props.href === "string") {
    const {
      href,
      disabled,
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      className: _className,
      children: _children,
      ...anchorProps
    } = props;

    void _variant;
    void _size;
    void _fullWidth;
    void _className;
    void _children;

    if (disabled) {
      return (
        <span aria-disabled="true" className={classes}>
          {children}
        </span>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    className: _className,
    children: _children,
    ...buttonProps
  } = props;

  void _variant;
  void _size;
  void _fullWidth;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
