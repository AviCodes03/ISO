import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface EditorialLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  active?: boolean;
}

/**
 * Minimal luxury link with a subtle gold hairline underline that expands on hover.
 */
export function EditorialLink({
  children,
  className = '',
  active = false,
  ...props
}: EditorialLinkProps) {
  return (
    <a
      className={`group relative inline-flex items-center py-1 font-sans text-[0.6875rem] font-normal tracking-[0.22em] text-iso-ivory/85 uppercase transition-colors duration-300 hover:text-iso-ivory focus-visible:text-iso-ivory ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute right-0 bottom-0 left-0 h-px origin-left bg-iso-gold/80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
        }`}
      />
    </a>
  );
}
