import {
  Paintbrush,
  Home,
  Bath,
  UtensilsCrossed,
  Layers,
  Palette,
} from 'lucide-react'

const services = [
  {
    icon: Layers,
    title: 'Cabinet Painting',
    description:
      'Transform your kitchen with professional cabinet refinishing. A fraction of the cost of replacing — with stunning results.',
    featured: true,
  },
  {
    icon: UtensilsCrossed,
    title: 'Kitchen Remodel',
    description:
      'Complete kitchen renovations including countertops, cabinetry, backsplash, lighting, and layout optimization.',
  },
  {
    icon: Bath,
    title: 'Bathroom Remodel',
    description:
      'Modern bathroom transformations with tile work, vanities, fixtures, and custom finishes.',
  },
  {
    icon: Paintbrush,
    title: 'Interior Painting',
    description:
      'Flawless interior painting with premium paints and meticulous prep work for a lasting, beautiful finish.',
  },
  {
    icon: Home,
    title: 'Exterior Painting',
    description:
      'Protect and beautify your home&apos;s exterior with weather-resistant coatings and expert application.',
  },
  {
    icon: Palette,
    title: 'Color Consultation',
    description:
      'Free color consultations to help you choose the perfect palette for your home and style.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 animate-fade-in-up">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4 animate-fade-in-up delay-100">
            <span className="font-[var(--font-display)]">Services</span> We Offer
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto animate-fade-in-up delay-200">
            With 35+ years of experience, we deliver exceptional craftsmanship
            on every project, big or small.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const delayClass = `delay-${((index % 3) + 1) * 100}`
            return (
              <div
                key={service.title}
                className={`group relative bg-white rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-stone-100 hover:border-primary/10 animate-scale-in ${delayClass} ${
                  service.featured ? 'ring-2 ring-primary/20 shadow-md' : ''
                }`}
              >
                {service.featured && (
                  <span className="absolute -top-3 left-6 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{service.title}</h3>
                <p className="text-text-secondary leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
