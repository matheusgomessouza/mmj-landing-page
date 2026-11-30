import { useI18n } from '@/i18n'

export default function Stats() {
  const { t } = useI18n()

  const stats = [
    { label: t('landing.statsSatisfaction') },
    { label: t('landing.statsActive') },
    { label: t('landing.statsAssets') },
    { label: t('landing.statsRating') },
  ]

  return (
    <div className="bg-brand py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-brand-accent font-semibold tracking-wide uppercase">
            {t('landing.statsKicker')}
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            {t('landing.statsTitle')}
          </p>
        </div>
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div className="text-center" key={stat.label}>
                <p className="text-5xl font-extrabold text-white tabular-nums">
                  {t('landing.statsPending')}
                </p>
                <p className="mt-2 text-base text-brand-accent">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
