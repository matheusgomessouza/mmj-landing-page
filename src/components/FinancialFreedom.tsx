import { useI18n } from '@/i18n'

export default function FinancialFreedom() {
  const { t } = useI18n()

  const items = [
    {
      icon: 'fas fa-piggy-bank',
      title: t('landing.freedomSave'),
      body: t('landing.freedomSaveBody'),
    },
    {
      icon: 'fas fa-chart-pie',
      title: t('landing.freedomSpend'),
      body: t('landing.freedomSpendBody'),
    },
    {
      icon: 'fas fa-rocket',
      title: t('landing.freedomGrow'),
      body: t('landing.freedomGrowBody'),
    },
  ]

  return (
    <div className="bg-brand py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-brand-accent font-semibold tracking-wide uppercase">
            {t('landing.freedomKicker')}
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            {t('landing.freedomTitle')}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div className="text-center" key={item.title}>
              <div className="flex justify-center h-12 w-12 rounded-md bg-brand-accent text-on-brand-accent items-center mx-auto">
                <i className={`${item.icon} text-xl`} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-base text-brand-accent">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
