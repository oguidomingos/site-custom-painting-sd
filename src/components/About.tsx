import { CheckCircle, Award, Shield, Users, Clock } from 'lucide-react'

const stats = [
  { value: '35+', label: 'Years Experience', icon: Award },
  { value: '1000+', label: 'Projects Completed', icon: CheckCircle },
  { value: '100%', label: 'Satisfaction Rate', icon: Users },
  { value: '5.0', label: 'Star Rating', icon: Shield },
]

const reasons = [
  'Over 35 years of painting and remodeling expertise',
  'Premium materials and meticulous surface preparation',
  'Detailed written estimates — no surprises',
  'Clean, professional, and respectful of your space',
  'Licensed, bonded, and fully insured',
  'Free color consultation included with every project',
]

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-in-up">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-6">
              <span className="font-[var(--font-display)]">Craftsmanship</span> You Can Trust
            </h2>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              I&apos;m Larry Duquette, owner of Custom Painting Unlimited. For over 35 years,
              I&apos;ve been transforming San Diego homes with expert painting and remodeling
              services. What started as a passion for creating beautiful spaces has grown into
              one of San Diego&apos;s most trusted painting companies.
            </p>
            <p className="text-text-secondary mb-8 leading-relaxed">
              Every project receives the same attention to detail — whether it&apos;s a single
              room refresh or a complete kitchen renovation. I believe in doing the job right
              the first time, using only premium materials and proven techniques.
            </p>

            <ul className="space-y-3 mb-8">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-text-secondary">{reason}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 text-text-light">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">
                Serving San Diego since 1990
              </span>
            </div>
          </div>

          <div className="animate-fade-in-up delay-200">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="bg-surface rounded-2xl p-6 text-center border border-stone-100 hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-3xl font-extrabold text-primary mb-1">{stat.value}</div>
                    <p className="text-sm font-medium text-text-secondary">{stat.label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
