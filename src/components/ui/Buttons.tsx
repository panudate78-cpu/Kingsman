import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'outline' | 'light' | 'ghost-light';
type Size = 'md' | 'lg';

const base =
  'inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm px-6 text-sm font-medium tracking-[0.02em] transition-all duration-300 ease-out cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary:
    'bg-botanical text-[#FAFAF7] border border-botanical hover:bg-[#2D473A] hover:border-[#2D473A] hover:-translate-y-[1px] shadow-[0_1px_2px_rgba(36,40,36,0.06)]',
  outline:
    'bg-transparent text-ink border border-[#C9CEC6] hover:border-botanical hover:bg-ivory/80 hover:text-botanical',
  light:
    'bg-[#FAFAF7] text-ink border border-[#FAFAF7] hover:bg-[#F3F2EC] hover:-translate-y-[1px]',
  'ghost-light':
    'bg-transparent text-[#FAFAF7] border border-[#FAFAF7]/40 hover:bg-[#FAFAF7]/10 hover:border-[#FAFAF7]/70',
};

const sizes: Record<Size, string> = {
  md: 'px-6 py-3',
  lg: 'px-7 py-3.5 text-[15px]',
};

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  external?: boolean;
  state?: Record<string, unknown>;
  ariaLabel?: string;
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  withArrow = false,
  external = false,
  state,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {withArrow && <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />}
    </>
  );

  if (external || to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:')) {
    return (
      <a
        href={to}
        className={`${classes} group`}
        aria-label={ariaLabel}
        {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={to} state={state} className={`${classes} group`} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

interface TextLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  state?: Record<string, unknown>;
}

export function TextLink({ to, children, className = '', state }: TextLinkProps) {
  return (
    <Link
      to={to}
      state={state}
      className={`group inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-botanical transition-colors hover:text-ink ${className}`}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-100 bg-botanical/40 transition-transform duration-300 group-hover:bg-botanical" />
      </span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />
    </Link>
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  withArrow = false,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
}) {
  return (
    <button type={type} className={`${base} group ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      <span>{children}</span>
      {withArrow && <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />}
    </button>
  );
}
