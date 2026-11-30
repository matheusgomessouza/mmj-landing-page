import { useI18n } from '@/i18n'

export default function Testimonials() {
  const { t } = useI18n()

  const testimonials = [
    {
      name: t('landing.testimonialName1'),
      role: t('landing.testimonialRole1'),
    },
    {
      name: t('landing.testimonialName2'),
      role: t('landing.testimonialRole2'),
    },
    {
      name: t('landing.testimonialName3'),
      role: t('landing.testimonialRole3'),
    },
  ]

  return (
    <div className="py-12 bg-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-brand-deep dark:text-brand-accent font-semibold tracking-wide uppercase">
            {t('landing.testimonialsKicker')}
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-primary sm:text-4xl">
            {t('landing.testimonialsTitle')}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              className="testimonial-card p-6 rounded-lg shadow-md border border-line bg-surface"
              key={testimonial.name}
            >
              <div className="flex items-center">
                <div>
                  <div className="text-sm font-medium text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted">{testimonial.role}</div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-secondary italic">
                  &rdquo;{t('landing.testimonialQuote')}&quot;
                </p>
              </div>
              <div className="mt-4 flex" aria-label={t('landing.testimonialStars')}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={`fas fa-star text-brand-accent ${star > 1 ? 'ml-1' : ''}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
