import Head from 'next/head'
import dynamic from 'next/dynamic'

import Hero from '@/components/Hero'
import { useI18n } from '@/i18n'

// Dynamic imports for better initial bundle size
const FinancialFreedom = dynamic(() => import('@/components/FinancialFreedom'))
const Features = dynamic(() => import('@/components/Features'))
const Stats = dynamic(() => import('@/components/Stats'))
const Testimonials = dynamic(() => import('@/components/Testimonials'))
const CTA = dynamic(() => import('@/components/CTA'))

export default function Home() {
  const { t } = useI18n()

  return (
    <>
      <Head>
        <title>{t('common.appName')}</title>
        <meta name="description" content={t('landing.heroSubtitle')} />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
      </Head>
      <Hero />
      <FinancialFreedom />
      <Features />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  )
}
