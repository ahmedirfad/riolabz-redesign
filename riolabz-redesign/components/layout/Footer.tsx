import Link from "next/link";

const columns = [
  {
    heading: "Services",
    links: [
      { href: "/services/web-design-and-development", label: "Web design & development" },
      { href: "/services/ecommerce-website-development", label: "Ecommerce development" },
      { href: "/services/mobile-application-development", label: "Mobile app dev" },
      { href: "/services/hosting-and-server-management", label: "Hosting & server" },
      { href: "/services/seo-digital-marketing", label: "SEO & marketing" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { href: "/solutions/offshore-web-development-company", label: "Offshore web dev" },
      { href: "/solutions/remote-software-development-team", label: "Remote dev teams" },
      { href: "/solutions/startup-software-development", label: "Startup software dev" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/who-we-are", label: "Who we are" },
      { href: "/board-of-directors", label: "Board of Directors" },
      { href: "/team", label: "Our team" },
      { href: "/clients", label: "Clients" },
      { href: "/testimonials", label: "Testimonials" },
    ],
  },
];

const offices = [
  {
    country: "KERALA",
    address: "Second Floor Malikayal Towers, N.H. Bypass, AKG Vayanashala Rd, Chakkaraparambu, Ernakulam District, Vennala",
    phones: ["+917034448855", "+919746754664"],
  },
  {
    country: "USA",
    address: "340 S LEMON AVE #7160 WALNUT, CA 91789 UNITED STATES",
    phones: ["+19252391299"],
  },
  {
    country: "UK",
    address: "P.O.Box 316 Ashton-Under-Lyne Manchester UK- OL6 0GR",
    phones: ["+447475939216"],
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/RioLabz/",
    icon: (
      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3h-4V6.5c0-.8.2-1 1-1h3V1H13c-3.7 0-5 1.8-5 4.5V8z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com/riolabz",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.2 2.4h3.3L14.3 11l8.5 11.3h-6.7L11 15.6l-6 6.7H1.6l7.7-8.8L1.3 2.4h6.9l4.6 6.1zm-1.2 17.5h1.8L7.1 4.2H5.1z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/riolabz4u/",
    icon: (
      <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/riolabz",
    icon: (
      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/riolabz/",
    icon: (
      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.4 7.63 11.16-.1-.95-.2-2.4.04-3.43.22-.93 1.4-5.93 1.4-5.93s-.36-.72-.36-1.77c0-1.66.96-2.9 2.17-2.9 1.02 0 1.51.77 1.51 1.69 0 1.03-.65 2.56-.99 3.98-.28 1.18.59 2.15 1.75 2.15 2.1 0 3.72-2.22 3.72-5.42 0-2.84-2.04-4.82-4.94-4.82-3.37 0-5.35 2.53-5.35 5.14 0 1.02.39 2.11.88 2.7.1.11.11.21.08.32-.09.38-.3 1.23-.34 1.39-.06.24-.2.32-.46.2-1.7-.79-2.76-3.27-2.76-5.26 0-4.29 3.12-8.23 8.99-8.23 4.72 0 8.38 3.36 8.38 7.84 0 4.69-2.95 8.46-7.05 8.46-1.38 0-2.67-.72-3.11-1.57 0 0-.68 2.59-.85 3.23-.3.12-.68.27-1.12.39C8.83 23.82 10.37 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" />
      </svg>
    ),
  },
  {
    name: "Yelp",
    href: "https://www.yelp.com/biz/riolabz-walnut",
    icon: (
      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.96 15.11v4.75c0 .35-.15.48-.48.48h-1.04c-.33 0-.48-.13-.48-.48v-8.86c0-.35.15-.48.48-.48h1.04c.33 0 .48.13.48.48v4.11zm1.26-1.92l4.11 2.38c.31.18.36.35.13.59l-.74.74c-.23.23-.4.18-.7-.01l-4.11-2.38c-.31-.18-.36-.35-.13-.59l.74-.74c.23-.23.4-.18.7.01zm-3.26-.59l-4.11 2.38c-.31.18-.48.13-.7-.1l-.74-.74c-.23-.23-.18-.4.13-.59l4.11-2.38c.31-.18.48-.13.7.1l.74.74c.23.23.18.4-.13.59zm1.09-2.22V5.63c0-.35.15-.48.48-.48h1.04c.33 0 .48.13.48.48V10.4c0 .35-.15.48-.48.48h-1.04c-.33 0-.48-.13-.48-.48z" />
      </svg>
    ),
  },
  {
    name: "Blogspot",
    href: "https://riolabz.blogspot.com/",
    icon: (
      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16.2 0H7.8C3.5 0 0 3.5 0 7.8v8.4C0 20.5 3.5 24 7.8 24h8.4c4.3 0 7.8-3.5 7.8-7.8V7.8C24 3.5 20.5 0 16.2 0zm-2.4 15.6H9.6c-.7 0-1.2-.5-1.2-1.2v-1.2c0-.7.5-1.2 1.2-1.2h4.2c.7 0 1.2.5 1.2 1.2v1.2c0 .7-.5 1.2-1.2 1.2zm0-4.8H9.6c-.7 0-1.2-.5-1.2-1.2V8.4c0-.7.5-1.2 1.2-1.2h4.2c.7 0 1.2.5 1.2 1.2v1.2c0 .7-.5 1.2-1.2 1.2z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@riolabztechnologies9379?si=FxH4G7M76mjK4y_z",
    icon: (
      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.5 6.2c-.3-1.1-1.1-1.9-2.2-2.2C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.3.5c-1.1.3-1.9 1.1-2.2 2.2C0 8.2 0 12 0 12s0 3.8.5 5.8c.3 1.1 1.1 1.9 2.2 2.2 2 1 9.3 1 9.3 1s7.3 0 9.3-1c1.1-.3 1.9-1.1 2.2-2.2.5-2 .5-5.8.5-5.8s0-3.8-.5-5.8zM9.5 15.5V8.5l6.5 3.5-6.5 3.5z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-16 bg-paper font-sans">
      {/* Upper Footer section */}
      <div className="mx-auto max-w-6xl px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1.6fr_1fr] gap-12 pb-12 border-b border-line/55">
        {/* Brand Details & Social Media */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="group flex items-center transition-opacity duration-200 active:opacity-85">
            <img
              src="/images/logo.png"
              alt="riolabz logo"
              className="h-[26px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
          <p className="text-sm text-slate max-w-xs leading-relaxed">
            Riolabz delivers scalable software design, web development, and cloud services for global business growth.
          </p>
          {/* Social icons grid (4 up, 4 down) */}
          <div className="grid grid-cols-4 gap-2.5 w-fit mt-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8.5 w-8.5 rounded-full border border-line bg-paper-2/15 flex items-center justify-center text-slate hover:text-indigo hover:border-indigo/50 transition-all duration-300"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links Navigation Column Grid (Services and Solutions) */}
        <div className="grid grid-cols-3 gap-6">
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col">
              <h4 className="mb-4.5 text-[10px] font-mono font-bold text-ink tracking-wider">
                {col.heading.toUpperCase()}
              </h4>
              <div className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="block text-sm text-slate hover:text-indigo transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Offices Addresses Stacked Down to Down (Vertically) */}
        <div className="flex flex-col gap-7 lg:pl-4 border-t border-line/45 pt-8 lg:border-t-0 lg:pt-0">
          {offices.map((office) => (
            <div key={office.country} className="flex flex-col border-l border-line/50 pl-3.5">
              <h4 className="mb-1.5 text-[9.5px] font-mono font-bold text-indigo tracking-wider uppercase">
                {office.country}
              </h4>
              <p className="text-[13px] text-slate leading-relaxed mb-1.5">
                {office.address}
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                {office.phones.map((phone, index) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="text-[11.5px] font-mono text-ink hover:text-indigo transition-colors duration-200"
                  >
                    {phone}{index < office.phones.length - 1 ? " ·" : ""}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lower Footer copyright */}
      <div className="mx-auto mt-10 max-w-6xl px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-2">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <span>© {new Date().getFullYear()} Riolabz. All rights reserved.</span>
          <span className="text-[11px] text-slate-2">
            Redesigned by{" "}
            <a
              href="https://www.linkedin.com/in/ahmedirfad/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo hover:underline font-semibold"
            >
              Ahmed Irfad
            </a>{" "}
            (7736919863)
          </span>
        </div>
        <div className="flex gap-4 font-mono text-[9px] uppercase tracking-wider">
          <span>Kerala</span>
          <span>·</span>
          <span>United Kingdom</span>
          <span>·</span>
          <span>United States</span>
        </div>
      </div>
    </footer>
  );
}
