import { Link } from "react-router-dom";

const footerColumns = [
  {
    title: "COMPANY",
    links: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Affiliate Program", to: "/affiliate-program" },
      { label: "Reviews", to: "/customer-success-stories" },
    ],
  },
  {
    title: "PRODUCT",
    links: [
      { label: "AI Note Taker", to: "/ai-note-taker" },
      { label: "Alliance Genie\u2122", to: "/alliance-genie" },
      { label: "AI Treatment Planner", to: "/ai-treatment-planner" },
      { label: "For Group Practices", to: "/group-practice" },
      { label: "Mentalyc & EHR", to: "/ehr-integration" },
      { label: "Pricing", to: "/pricing" },
      { label: "Security", to: "/security" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Blog", href: "https://www.mentalyc.com/blog/" },
      { label: "Client Consent Template", to: "/client-consent" },
      {
        label: "Worksheets and Cheatsheets",
        to: "/worksheets-and-cheatsheets",
      },
      { label: "Note Examples", to: "/note-examples" },
      { label: "ICD-10 Codes", to: "/icd-10-codes" },
      { label: "ROI Calculator", to: "/roi-calculator" },
    ],
  },
  {
    title: "HELP",
    links: [
      { label: "Help Articles", to: "/help-articles" },
      { label: "FAQs", to: "/faqs" },
      { label: "Contact Support", to: "/help-and-contact" },
    ],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Mentalyc/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mentalyc_inc/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/mentalyc/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@mentalyc",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/mentalyc",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

const linkClasses =
  "text-gray-600 hover:text-black transition-colors duration-200 text-sm";

function FooterLink({ link }) {
  if (link.href) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClasses}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link to={link.to} className={linkClasses}>
      {link.label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        {/* Top: Logo + Compliance Badges */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
          <Link to="/" className="shrink-0">
            <img
              src="https://cdn.prod.website-files.com/68f24c8a82dcfe5c619e3ccb/68f73ceb9d13fb2cbccb9b70_final%20logo.svg"
              alt="Mentalyc"
              className="h-8"
            />
          </Link>
          <div className="flex items-center gap-4">
            <img
              src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6832fd5ee88b12bfc3079301_HIPAA.png"
              alt="HIPAA Compliant"
              className="h-12"
            />
            <img
              src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6832fd5fcdf5812f1adc06fb_PHIPA.png"
              alt="PHIPA Compliant"
              className="h-12"
            />
            <img
              src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/68c2d1d1ed97045ce2b177e8_SOC%20II%20for%20footer.svg"
              alt="SOC 2 Compliant"
              className="h-12"
            />
          </div>
        </div>

        {/* Middle: Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-4">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Legal Links */}
          <div className="flex flex-wrap items-center gap-1 text-sm text-gray-600">
            <Link
              to="/privacy-policy"
              className="hover:text-black transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <span className="mx-1">&middot;</span>
            <Link
              to="/terms-of-use"
              className="hover:text-black transition-colors duration-200"
            >
              Terms of Use
            </Link>
            <span className="mx-1">&middot;</span>
            <Link
              to="/business-associate-agreement"
              className="hover:text-black transition-colors duration-200"
            >
              Business Associate Agreement
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            Copyright &copy; 2026 Mentalyc Inc. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-500 hover:text-black transition-colors duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
