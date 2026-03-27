import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Patricia K.',
    location: 'La Jolla, CA',
    text: 'Larry and his team painted our entire home — inside and out. The attention to detail was incredible. Our house looks brand new. Worth every penny!',
    rating: 5,
  },
  {
    name: 'David & Susan W.',
    location: 'Poway, CA',
    text: 'We had our kitchen cabinets repainted and it was like getting a whole new kitchen at a fraction of the cost. Larry is a true craftsman.',
    rating: 5,
  },
  {
    name: 'Michael R.',
    location: 'Rancho Bernardo, CA',
    text: 'After 35 years in business, you can see why Larry has such a great reputation. Professional, honest, and the results speak for themselves.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 animate-fade-in-up">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4 animate-fade-in-up delay-100">
            <span className="font-[var(--font-display)]">Client</span> Testimonials
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto animate-fade-in-up delay-200">
            See why San Diego homeowners trust Custom Painting Unlimited
            for their painting and remodeling needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => {
            const delayClass = `delay-${(index + 1) * 100}`
            return (
              <div
                key={testimonial.name}
                className={`bg-surface rounded-2xl p-6 sm:p-8 border border-stone-100 hover:shadow-lg hover:shadow-primary/5 transition-shadow duration-300 animate-fade-in-up ${delayClass}`}
              >
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-text-secondary leading-relaxed mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="border-t border-stone-200 pt-4">
                  <p className="font-semibold text-text-primary">{testimonial.name}</p>
                  <p className="text-sm text-text-light">{testimonial.location}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
