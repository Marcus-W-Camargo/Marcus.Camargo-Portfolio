import { findProjectBySlug } from './data/projects'

export const CANONICAL_HOSTNAME = 'marcuscamargo-portfolio.com.br'
const SITE_URL = `https://${CANONICAL_HOSTNAME}`
const PROJECT_PREFIX = '/projetos/'

type SeoPage = {
  title: string
  description: string
  index: boolean
}

const seoPages: Record<string, SeoPage> = {
  '/': {
    title: 'Marcus Camargo | Portfólio',
    description:
      'Marcus Camargo — desenvolvimento de sites, aplicações web e mobile, integrações, automações e chatbots.',
    index: true,
  },
  '/projetos': {
    title: 'Projetos | Marcus Camargo',
    description:
      'Explore projetos de Marcus Camargo e conheça o contexto, a solução e a experiência construída em cada trabalho.',
    index: true,
  },
  '/servicos': {
    title: 'Serviços | Marcus Camargo',
    description:
      'Sites, sistemas sob medida, agendamento, automações, integrações e aplicações web e mobile desenvolvidas por Marcus Camargo.',
    index: true,
  },
  '/sobre': {
    title: 'Sobre | Marcus Camargo',
    description:
      'Conheça a trajetória, experiência prática, projetos e tecnologias com as quais Marcus Camargo trabalha.',
    index: true,
  },
  '/recrutadores': {
    title: 'Para recrutadores | Marcus Camargo',
    description:
      'Conheça a experiência, os projetos, as competências técnicas e a forma de trabalho de Marcus Camargo.',
    index: true,
  },
  '/privacidade': {
    title: 'Política de Privacidade | Marcus Camargo',
    description:
      'Consulte a Política de Privacidade do portfólio de Marcus Camargo e saiba como os dados são tratados.',
    index: true,
  },
  '/apoie': {
    title: 'Apoie | Marcus Camargo',
    description:
      'Conheça formas de apoiar os projetos independentes desenvolvidos por Marcus Camargo.',
    index: true,
  },
}

const fallbackSeo: SeoPage = {
  title: 'Marcus Camargo | Portfólio',
  description:
    'Projetos reais, soluções digitais e evolução técnica em desenvolvimento web e mobile.',
  index: false,
}

const getProjectSlug = (pathname: string) => {
  if (!pathname.startsWith(PROJECT_PREFIX)) return null

  try {
    return decodeURIComponent(pathname.slice(PROJECT_PREFIX.length))
  } catch {
    return null
  }
}

export const resolvePortfolioRoute = (rawPathname: string) => {
  const pathname = rawPathname.replace(/\/+$/, '') || '/'
  const slug = getProjectSlug(pathname)
  const project = slug ? findProjectBySlug(slug) : undefined
  const page = seoPages[pathname]
  const seo = project
    ? {
        title: `${project.title} | Projetos de Marcus Camargo`,
        description: project.description,
        index: !project.comingSoon,
      }
    : page ?? fallbackSeo

  const canonicalPath = project ? `${PROJECT_PREFIX}${project.slug}` : page ? pathname : '/'

  return {
    pathname,
    project,
    seo: {
      title: seo.title,
      description: seo.description,
      robots: seo.index ? 'index, follow' : 'noindex, nofollow',
      canonicalUrl: `${SITE_URL}${canonicalPath}`,
    },
  }
}
