import { Paintbrush, UtensilsCrossed, Bath, Home } from 'lucide-react'

const projects = [
  {
    title: 'Kitchen Cabinet Refresh',
    category: 'Cabinet Painting',
    icon: Paintbrush,
    color: 'bg-emerald-500',
    description: 'Dark oak cabinets transformed to modern white with soft-close hardware upgrade.',
  },
  {
    title: 'Modern Kitchen Remodel',
    category: 'Kitchen Remodel',
    icon: UtensilsCrossed,
    color: 'bg-amber-500',
    description: 'Complete kitchen renovation with quartz countertops, new cabinetry, and subway tile backsplash.',
  },
  {
    title: 'Spa-Style Bathroom',
    category: 'Bath Remodel',
    icon: Bath,
    color: 'bg-sky-500',
    description: 'Master bathroom transformation with walk-in shower, floating vanity, and heated floors.',
  },
  {
    title: 'Whole-Home Exterior',
    category: 'Exterior Painting',
    icon: Home,
    color: 'bg-rose-500',
    description: 'Full exterior repaint with weather-resistant coating, trim detail, and deck staining.',
  },
  {
    title: 'Living Room Transformation',
    category: 'Interior Painting',
    icon: Paintbrush,
    color: 'bg-violet-500',
    description: 'Accent wall with custom color matching, ceiling refresh, and crown molding paint.',
  },
  {
    title: 'Condo Kitchen Makeover',
    category: 'Cabinet Painting',
    icon: Paintbrush,
    color: 'bg-teal-500',
    description: 'Budget-friendly cabinet refinishing that gave this condo kitchen a brand-new look.',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 animate-fade-in-up">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4 animate-fade-in-up delay-100">
            <span className="font-[var(--font-display)]">Project</span> Showcase
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto animate-fade-in-up delay-200">
            Browse some of our recent transformations across San Diego homes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon
            const delayClass = `delay-${((index % 3) + 1) * 100}`
            return (
              <div
                key={project.title}
                className={`group bg-white rounded-2xl overflow-hidden border border-stone-100 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 animate-scale-in ${delayClass}`}
              >
                <div className={`h-48 ${project.color} relative flex items-center justify-center`}>
                  <Icon className="w-16 h-16 text-white/30" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-text-primary mb-2">{project.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
