import { Phone, Star, Shield, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-20 sm:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-surface-dark" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMC0zMHY2aDZ2LTZoLTZ6bTAgMTJ2NmgtNnYtNmg2em0tMTIgMHY2aC02di02aDZ6bTI0IDB2Nmg2di02aC02em0tMTIgMTJ2Nmg2di02aC02em0tMTIgMHY2aC02di02aDZ6bTI0IDB2Nmg2di02aC02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
            <Award className="w-4 h-4 text-accent-light" />
            35+ Years of Experience in San Diego
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up delay-100">
            <span className="font-[var(--font-display)]">Premium Painting</span>
            <br />
            <span className="text-accent-light">&amp; Remodeling</span>
          </h1>

          <p className="text-lg sm:text-xl text-emerald-100 mb-8 max-w-2xl leading-relaxed animate-fade-in-up delay-200">
            Expert cabinet painting, kitchen &amp; bathroom remodels, and
            interior &amp; exterior painting. San Diego&apos;s trusted name in
            home transformation for over three decades.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up delay-300">
            <a
              href="tel:8585385688"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-amber-900/25"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors border border-white/20"
            >
              Get a Free Estimate
            </a>
          </div>

          <div className="flex flex-wrap gap-6 animate-fade-in-up delay-400">
            <div className="flex items-center gap-2 text-emerald-100">
              <div className="flex -space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent-light fill-accent-light" />
                ))}
              </div>
              <span className="text-sm font-medium">5-Star Rated</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-100">
              <Award className="w-4 h-4 text-accent-light" />
              <span className="text-sm font-medium">35+ Years</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-100">
              <Shield className="w-4 h-4 text-accent-light" />
              <span className="text-sm font-medium">Licensed &amp; Insured</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
    </section>
  )
}
