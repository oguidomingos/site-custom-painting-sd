import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(858) 538-5688',
    href: 'tel:8585385688',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'lduquette48@yahoo.com',
    href: 'mailto:lduquette48@yahoo.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'San Diego, CA & Surrounding Areas',
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat: 7am – 5pm',
    href: undefined,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 animate-fade-in-up">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4 animate-fade-in-up delay-100">
            <span className="font-[var(--font-display)]">Start Your</span> Project Today
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto animate-fade-in-up delay-200">
            Ready to transform your home? Contact us for a free estimate.
            We&apos;ll discuss your vision and provide a detailed, no-obligation quote.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {contactInfo.map((item) => {
              const Icon = item.icon
              const Wrapper = item.href ? 'a' : 'div'
              const wrapperProps = item.href ? { href: item.href } : {}
              return (
                <Wrapper
                  key={item.label}
                  {...wrapperProps}
                  className="flex items-center gap-4 bg-white rounded-xl p-5 border border-stone-100 hover:shadow-md hover:border-primary/10 transition-all duration-200 animate-fade-in-up"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-light">{item.label}</p>
                    <p className="font-semibold text-text-primary">{item.value}</p>
                  </div>
                </Wrapper>
              )
            })}
          </div>

          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 sm:p-12 text-center text-white animate-fade-in-up delay-300">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Free Estimates &amp; Color Consultations
            </h3>
            <p className="text-emerald-100 mb-8 max-w-lg mx-auto">
              Whether you&apos;re dreaming of a fresh coat of paint or a complete
              kitchen transformation, we&apos;re here to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:8585385688"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (858) 538-5688
              </a>
              <a
                href="mailto:lduquette48@yahoo.com"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors border border-white/20"
              >
                <Mail className="w-5 h-5" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
