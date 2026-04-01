import { cn } from '@/lib/utils';

export default function ComplianceBadges({ className }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <img
        src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69676f746420690a1d8a9399_security-logos.svg"
        alt="Security compliance logos"
        className="h-8"
      />
      <span className="text-sm text-gray-500">
        HIPAA, PHIPA, and SOC 2 Type II compliant
      </span>
    </div>
  );
}
