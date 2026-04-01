import { cn } from '@/lib/utils';

const variants = {
  primary:
    'bg-[#4d65ff] text-white hover:bg-[#3a50e6] font-medium',
  outline:
    'bg-transparent text-black border border-black hover:bg-black hover:text-white font-medium',
  ghost:
    'bg-transparent border-none text-[#4d65ff] hover:underline p-0',
};

export default function Button({
  variant = 'primary',
  children,
  href,
  className,
  ...rest
}) {
  const base =
    variant === 'ghost'
      ? 'inline-flex items-center justify-center transition-all duration-200 ease-in-out cursor-pointer'
      : 'inline-flex items-center justify-center rounded-full py-3 px-8 transition-all duration-200 ease-in-out cursor-pointer';

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
