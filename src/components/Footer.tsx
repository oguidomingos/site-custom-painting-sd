import { Paintbrush, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Paintbrush className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">Custom Painting</span>
                <span className="text-[10px] font-semibold text-accent-light leading-tight tracking-widest uppercase">
                  Unlimited
                </span>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              San Diego&apos;s trusted painting and remodeling company.
              35+ years of quality craftsmanship.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-400 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                'Cabinet Painting',
                'Interior Painting',
                'Exterior Painting',
                'Kitchen Remodel',
                'Bathroom Remodel',
                'Color Consultation',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-stone-300 hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '#' },
                { label: 'Services', href: '#services' },
                { label: 'About', href: '#about' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Reviews', href: '#testimonials' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:8585385688"
                  className="flex items-center gap-2 text-sm text-stone-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary-light" />
                  (858) 538-5688
                </a>
              </li>
              <li>
                <a
                  href="mailto:lduquette48@yahoo.com"
                  className="flex items-center gap-2 text-sm text-stone-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary-light" />
                  lduquette48@yahoo.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-stone-300">
                <MapPin className="w-4 h-4 text-primary-light flex-shrink-0" />
                San Diego, CA &amp; Surrounding Areas
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-400">
            &copy; {currentYear} Custom Painting Unlimited. All rights reserved.
          </p>
          <p className="text-xs text-stone-500">
            Licensed &amp; Insured | San Diego, CA | 35+ Years
          </p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HomeAndConstructionBusiness',
            name: 'Custom Painting Unlimited',
            telephone: '+1-858-538-5688',
            email: 'lduquette48@yahoo.com',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'San Diego',
              addressRegion: 'CA',
              addressCountry: 'US',
            },
            areaServed: {
              '@type': 'City',
              name: 'San Diego',
              containedInPlace: {
                '@type': 'State',
                name: 'California',
              },
            },
            priceRange: '$$',
            founder: {
              '@type': 'Person',
              name: 'Larry Duquette',
            },
            foundingDate: '1990',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '5',
              reviewCount: '75',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Painting & Remodeling Services',
              itemListElement: [
                'Cabinet Painting',
                'Interior Painting',
                'Exterior Painting',
                'Kitchen Remodel',
                'Bathroom Remodel',
                'Color Consultation',
              ],
            },
          }),
        }}
      />
    </footer>
  )
}
