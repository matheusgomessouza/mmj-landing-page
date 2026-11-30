import type { Locale } from './types'

/**
 * Catálogo da landing. Chaves em inglês, valores em PT-BR/EN.
 * Os rótulos jurídicos do footer são idênticos nas duas línguas: foram
 * aprovados texto-a-texto e não devem ser traduzidos nesta frente.
 */
const ptBR = {
  common: {
    appName: 'My Money Journey',
    language: 'Idioma',
    currency: 'Moeda',
    localePTBR: 'PT-BR',
    localeEN: 'EN',
    currencyBRL: 'BRL (R$)',
    currencyUSD: 'USD ($)',
    selectLanguage: 'Selecionar idioma',
    selectCurrency: 'Selecionar moeda',
    switchToLight: 'Mudar para o tema claro',
    switchToDark: 'Mudar para o tema escuro',
  },
  nav: {
    features: 'Funcionalidades',
    pricing: 'Planos',
    resources: 'Materiais',
    about: 'Sobre',
    login: 'Entrar',
    getStarted: 'Começar grátis',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  legal: {
    // Textos aprovados: preservados em PT-BR e EN, sem tradução.
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    refundPolicy: 'Refund Policy',
  },
  landing: {
    heroTitleLine1: 'Assuma o controle da',
    heroTitleLine2: 'sua jornada financeira',
    heroSubtitle:
      'O My Money Journey ajuda você a visualizar, planejar e alcançar suas metas financeiras com ferramentas intuitivas e insights personalizados.',
    heroCtaTrial: 'Começar teste grátis',
    heroCtaDemo: 'Ver demonstração',
    heroNote: 'Sem cartão de crédito. 14 dias de teste grátis.',
    heroImageAlt: 'Painel financeiro do My Money Journey',
    freedomKicker: 'Liberdade financeira',
    freedomTitle: 'Alcance suas metas mais rápido',
    freedomSave: 'Economize mais',
    freedomSaveBody:
      'Nossos algoritmos inteligentes ajudam a identificar oportunidades de economia que você não conhecia.',
    freedomSpend: 'Gaste com mais inteligência',
    freedomSpendBody:
      'Insights de gastos em tempo real ajudam você a tomar melhores decisões todos os dias.',
    freedomGrow: 'Faça seu dinheiro crescer',
    freedomGrowBody:
      'Recomendações personalizadas de investimentos alinhadas ao seu perfil de risco e às suas metas.',
    featuresKicker: 'Funcionalidades',
    featuresTitle: 'Uma forma melhor de cuidar do seu dinheiro',
    featuresSubtitle:
      'Tudo o que você precisa para assumir o controle das suas finanças em uma interface bonita.',
    featuresVisual: 'Gastos visuais',
    featuresVisualBody:
      'Veja exatamente para onde vai o seu dinheiro com gráficos bonitos e fáceis de entender.',
    featuresGoals: 'Acompanhamento de metas',
    featuresGoalsBody:
      'Defina metas financeiras e acompanhe seu progresso com marcos e lembretes personalizados.',
    featuresAI: 'Insights de IA',
    featuresAIBody:
      'Receba recomendações inteligentes com base nos seus padrões e hábitos de gasto.',
    featuresSecurity: 'Segurança de nível bancário',
    featuresSecurityBody:
      'Criptografia de 256 bits e autenticação em múltiplos fatores mantêm seus dados financeiros protegidos.',
    statsKicker: 'Confiado por milhares de pessoas',
    statsTitle: 'Nossos usuários amam o My Money Journey',
    statsPending: 'TBD',
    statsSatisfaction: 'Satisfação dos clientes',
    statsActive: 'Usuários ativos',
    statsAssets: 'Patrimônio gerenciado',
    statsRating: 'Nota na App Store',
    testimonialsKicker: 'Depoimentos',
    testimonialsTitle: 'O que dizem nossos usuários',
    testimonialQuote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque reprehenderit, at obcaecati corrupti dignissimos ipsa nesciunt inventore recusandae ut unde quibusdam repellat consectetur totam. Ratione laudantium dolores odit aliquam accusamus?',
    testimonialName1: 'Sarah Johnson',
    testimonialRole1: 'Diretora de Marketing',
    testimonialName2: 'Michael Chen',
    testimonialRole2: 'Engenheiro de Software',
    testimonialName3: 'David Wilson',
    testimonialRole3: 'Pequeno empresário',
    testimonialStars: '5 de 5 estrelas',
    ctaTitleLine1: 'Pronto para assumir o controle das suas finanças?',
    ctaTitleLine2: 'Comece seu teste grátis hoje.',
    ctaPrimary: 'Começar agora',
    ctaSecondary: 'Saiba mais',
  },
  footer: {
    product: 'Produto',
    company: 'Empresa',
    resources: 'Materiais',
    legal: 'Jurídico',
    productFeatures: 'Funcionalidades',
    productPricing: 'Planos',
    productSecurity: 'Segurança',
    productIntegrations: 'Integrações',
    companyAbout: 'Sobre',
    companyBlog: 'Blog',
    companyCareers: 'Carreiras',
    companyPress: 'Imprensa',
    resourceDocs: 'Documentação',
    resourceGuides: 'Guias',
    resourceSupport: 'Suporte',
    resourceCommunity: 'Comunidade',
    copyright: '© 2023 My Money Journey. Todos os direitos reservados.',
    socialFacebook: 'Facebook',
    socialInstagram: 'Instagram',
    socialTwitter: 'Twitter',
    socialLinkedIn: 'LinkedIn',
  },
} as const

type MessageTree<T> = {
  [K in keyof T]: T[K] extends string ? string : MessageTree<T[K]>
}

const en: MessageTree<typeof ptBR> = {
  common: {
    appName: 'My Money Journey',
    language: 'Language',
    currency: 'Currency',
    localePTBR: 'PT-BR',
    localeEN: 'EN',
    currencyBRL: 'BRL (R$)',
    currencyUSD: 'USD ($)',
    selectLanguage: 'Select language',
    selectCurrency: 'Select currency',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
  },
  nav: {
    features: 'Features',
    pricing: 'Pricing',
    resources: 'Resources',
    about: 'About',
    login: 'Log in',
    getStarted: 'Get Started',
    openMenu: 'Open mobile menu',
    closeMenu: 'Close mobile menu',
  },
  legal: {
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    refundPolicy: 'Refund Policy',
  },
  landing: {
    heroTitleLine1: 'Take Control of',
    heroTitleLine2: 'Your Financial Journey',
    heroSubtitle:
      'My Money Journey helps you visualize, plan, and achieve your financial goals with intuitive tools and personalized insights.',
    heroCtaTrial: 'Start Free Trial',
    heroCtaDemo: 'See Demo',
    heroNote: 'No credit card required. 14-day free trial.',
    heroImageAlt: 'My Money Journey financial dashboard',
    freedomKicker: 'Financial Freedom',
    freedomTitle: 'Achieve your money goals faster',
    freedomSave: 'Save More',
    freedomSaveBody:
      "Our smart algorithms help identify savings opportunities you didn't know existed.",
    freedomSpend: 'Spend Smarter',
    freedomSpendBody:
      'Real-time spending insights help you make better financial decisions daily.',
    freedomGrow: 'Grow Wealth',
    freedomGrowBody:
      'Personalized investment recommendations tailored to your risk profile and goals.',
    featuresKicker: 'Features',
    featuresTitle: 'A better way to manage money',
    featuresSubtitle:
      'Everything you need to take control of your finances in one beautiful interface.',
    featuresVisual: 'Visual Spending',
    featuresVisualBody:
      'See exactly where your money goes with beautiful, easy-to-understand charts and graphs.',
    featuresGoals: 'Goal Tracking',
    featuresGoalsBody:
      'Set financial goals and track your progress with personalized milestones and reminders.',
    featuresAI: 'AI Insights',
    featuresAIBody:
      'Get smart recommendations based on your spending patterns and financial habits.',
    featuresSecurity: 'Bank-Level Security',
    featuresSecurityBody:
      '256-bit encryption and multi-factor authentication keep your financial data safe.',
    statsKicker: 'Trusted by thousands',
    statsTitle: 'Our users love My Money Journey',
    statsPending: 'TBD',
    statsSatisfaction: 'Customer satisfaction',
    statsActive: 'Active users',
    statsAssets: 'Assets managed',
    statsRating: 'App Store rating',
    testimonialsKicker: 'Testimonials',
    testimonialsTitle: 'What our users say',
    testimonialQuote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque reprehenderit, at obcaecati corrupti dignissimos ipsa nesciunt inventore recusandae ut unde quibusdam repellat consectetur totam. Ratione laudantium dolores odit aliquam accusamus?',
    testimonialName1: 'Sarah Johnson',
    testimonialRole1: 'Marketing Director',
    testimonialName2: 'Michael Chen',
    testimonialRole2: 'Software Engineer',
    testimonialName3: 'David Wilson',
    testimonialRole3: 'Small Business Owner',
    testimonialStars: '5 out of 5 stars',
    ctaTitleLine1: 'Ready to take control of your finances?',
    ctaTitleLine2: 'Start your free trial today.',
    ctaPrimary: 'Get started',
    ctaSecondary: 'Learn more',
  },
  footer: {
    product: 'Product',
    company: 'Company',
    resources: 'Resources',
    legal: 'Legal',
    productFeatures: 'Features',
    productPricing: 'Pricing',
    productSecurity: 'Security',
    productIntegrations: 'Integrations',
    companyAbout: 'About',
    companyBlog: 'Blog',
    companyCareers: 'Careers',
    companyPress: 'Press',
    resourceDocs: 'Documentation',
    resourceGuides: 'Guides',
    resourceSupport: 'Support',
    resourceCommunity: 'Community',
    copyright: '© 2023 My Money Journey. All rights reserved.',
    socialFacebook: 'Facebook',
    socialInstagram: 'Instagram',
    socialTwitter: 'Twitter',
    socialLinkedIn: 'LinkedIn',
  },
}

export type Messages = MessageTree<typeof ptBR>

export const catalogs: Record<Locale, Messages> = {
  'pt-BR': ptBR,
  en,
}

type DottedKeys<T> = T extends string
  ? never
  : {
      [K in keyof T & string]: T[K] extends string
        ? K
        : `${K}.${DottedKeys<T[K]>}`
    }[keyof T & string]

export type TranslationKey = DottedKeys<Messages>

export function translate(
  messages: Messages,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  const value = key
    .split('.')
    .reduce<unknown>(
      (current, part) =>
        current && typeof current === 'object'
          ? (current as Record<string, unknown>)[part]
          : undefined,
      messages,
    )

  if (typeof value !== 'string') return key

  return value.replace(/\{\{(\w+)\}\}|\{(\w+)\}/g, (_match, braces, simple) => {
    const name = (braces ?? simple) as string
    const replacement = vars?.[name]
    return replacement === undefined ? '' : String(replacement)
  })
}
