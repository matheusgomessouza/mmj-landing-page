import Link from 'next/link'

import { useI18n } from '@/i18n'

export default function Footer() {
  const { t } = useI18n()

  const columns = [
    {
      title: t('footer.product'),
      links: [
        { key: 'footer.productFeatures' as const, href: '#' },
        { key: 'footer.productPricing' as const, href: '#' },
        { key: 'footer.productSecurity' as const, href: '#' },
        { key: 'footer.productIntegrations' as const, href: '#' },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { key: 'footer.companyAbout' as const, href: '#' },
        { key: 'footer.companyBlog' as const, href: '#' },
        { key: 'footer.companyCareers' as const, href: '#' },
        { key: 'footer.companyPress' as const, href: '#' },
      ],
    },
    {
      title: t('footer.resources'),
      links: [
        { key: 'footer.resourceDocs' as const, href: '#' },
        { key: 'footer.resourceGuides' as const, href: '#' },
        { key: 'footer.resourceSupport' as const, href: '#' },
        { key: 'footer.resourceCommunity' as const, href: '#' },
      ],
    },
    {
      title: t('footer.legal'),
      links: [
        {
          key: 'legal.privacyPolicy' as const,
          href: 'https://mmjourney.vercel.app/privacy',
        },
        {
          key: 'legal.termsOfUse' as const,
          href: 'https://mmjourney.vercel.app/terms',
        },
        {
          key: 'legal.refundPolicy' as const,
          href: 'https://mmjourney.vercel.app/refund',
        },
      ],
    },
  ]

  const social = [
    { icon: 'fab fa-facebook-f', key: 'footer.socialFacebook' as const },
    { icon: 'fab fa-instagram', key: 'footer.socialInstagram' as const },
    { icon: 'fab fa-twitter', key: 'footer.socialTwitter' as const },
    { icon: 'fab fa-linkedin-in', key: 'footer.socialLinkedIn' as const },
  ]

  return (
    <footer className="bg-brand">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-brand-accent tracking-wider uppercase">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-4">
                {column.links.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      className="text-base text-white hover:text-brand-accent"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-brand-accent/40 pt-8 md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            {social.map((item) => (
              <Link
                key={item.key}
                href="#"
                aria-label={t(item.key)}
                className="text-brand-accent hover:text-white"
              >
                <i className={item.icon} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="mt-8 text-base text-brand-accent md:mt-0 md:order-1">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}
