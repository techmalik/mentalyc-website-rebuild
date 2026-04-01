import { cn } from '@/lib/utils';

export default function SectionHeading({ label, title, subtitle, className }) {
  return (
    <div className={cn('text-center', className)}>
      {label && (
        <span className="uppercase text-sm tracking-wide text-gray-500">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mt-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mt-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}
