import { cn } from '@/lib/utils';

export default function TrustBar({ className }) {
  return (
    <div
      className={cn(
        'flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 py-6',
        className
      )}
    >
      {/* Trusted by */}
      <div className="flex items-center gap-3">
        <img
          src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/68c420c58efec9773f2e28cd_avatars.svg"
          alt="Therapist avatars"
          className="h-10"
        />
        <span className="text-sm text-gray-600 font-medium">
          Trusted by 30,000+ mental health professionals
        </span>
      </div>

      {/* Trustpilot */}
      <div className="flex items-center gap-2">
        <img
          src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6859d4f29b3b6d7e6f0b5cbf_d6dde54760a20b11fa2fa19ec0ee3619_Trustpilot.svg"
          alt="Trustpilot"
          className="h-6"
        />
        <span className="text-sm text-gray-600 font-medium">4.6/5</span>
      </div>

      {/* Capterra */}
      <div className="flex items-center gap-2">
        <img
          src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/683322f574d1d2ed56140554_Capterra.svg"
          alt="Capterra"
          className="h-6"
        />
        <span className="text-sm text-gray-600 font-medium">4.5/5</span>
      </div>
    </div>
  );
}
