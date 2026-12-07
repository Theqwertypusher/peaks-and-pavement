import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-button font-display uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-accent-700 text-on-accent hover:bg-accent-600',
  secondary: 'bg-highlight text-ink hover:bg-highlight-strong',
  outline: 'border border-border text-ink hover:bg-highlight',
};

const sizes: Record<Size, string> = {
  md: 'px-4 py-2.5 text-label-lg',
  lg: 'px-6 py-3 text-headline-sm tracking-wider',
};

interface ButtonStyle {
  variant?: Variant;
  size?: Size;
  fill?: boolean;
}

export function buttonClass({ variant = 'primary', size = 'md', fill = false }: ButtonStyle = {}): string {
  return `${base} ${variants[variant]} ${sizes[size]}${fill ? ' w-full flex-1' : ''}`;
}

interface CommonProps extends ButtonStyle {
  children: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
}

interface ActionProps extends CommonProps {
  href?: undefined;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function Button(props: LinkProps | ActionProps) {
  const className = buttonClass(props);
  if (props.href !== undefined) {
    return (
      <a className={className} href={props.href}>
        {props.children}
      </a>
    );
  }
  return (
    <button className={className} type={props.type ?? 'button'} disabled={props.disabled ?? false}>
      {props.children}
    </button>
  );
}
