import { useI18n } from '@/i18n'

export default function Features() {
  const { t } = useI18n()

  const features = [
    {
      icon: 'fas fa-chart-line',
      title: t('landing.featuresVisual'),
      body: t('landing.featuresVisualBody'),
    },
    {
      icon: 'fas fa-bullseye',
      title: t('landing.featuresGoals'),
      body: t('landing.featuresGoalsBody'),
    },
    {
      icon: 'fas fa-robot',
      title: t('landing.featuresAI'),
      body: t('landing.featuresAIBody'),
    },
    {
      icon: 'fas fa-shield-alt',
      title: t('landing.featuresSecurity'),
      body: t('landing.featuresSecurityBody'),
    },
  ]

  return (
    <div className="py-12 bg-app">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-brand-deep dark:text-brand-accent font-semibold tracking-wide uppercase">
            {t('landing.featuresKicker')}
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-primary sm:text-4xl">
            {t('landing.featuresTitle')}
          </p>
          <p className="mt-4 max-w-2xl text-xl text-secondary lg:mx-auto">
            {t('landing.featuresSubtitle')}
          </p>
        </div>

        <div className="mt-10">
          <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {features.map((feature) => (
              <div
                className="relative feature-card p-6 rounded-lg border border-line bg-surface transition-all duration-300"
                key={feature.title}
              >
                <div className="flex justify-center h-12 w-12 rounded-md gradient-bg text-white items-center">
                  <i className={`${feature.icon} text-xl`} aria-hidden="true" />
                </div>
                <div className="mt-4">
                  <h3 className="text-lg leading-6 font-medium text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base text-secondary">{feature.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
