import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import './identity-overrides.css'
import './hero-stats-overrides.css'
import './about-overrides.css'
import './contact-overrides.css'
import './section-kicker-overrides.css'
import './header-overrides.css'
import './github-button-overrides.css'
import './project-preview-overrides.css'
import './liste-real-preview.css'
import './liste-app-preview.css'
import './liste-app-single-phone.css'
import './liste-closed-state-overrides.css'
import './preview-harmony-overrides.css'
import './mobile-project-preview-overrides.css'
import './letreiro-keyboard-layout-overrides.css'
import './logo-overrides.css'
import './privacy.css'
import './commercial-recruiter.css'
import './commercial-recruiter-refinements.css'
import './commercial-recruiter-visual-fixes.css'
import './hero-orbit-icons.css'
import './apoie.css'
import './editorial-projects.css'
import './editorial-visual-v2.css'
import './mobile-editorial-carousel.css'
import './home-endcap.css'
import './home-spacing-cleanup.css'
import './coming-soon-projects.css'
import './projects-static-scroll.css'
import './hero-light-scroll.css'
import './hero-full-bleed.css'
import './home-intro-header-v2.css'
import './home-one-viewport.css'
import './public-detail-pages.css'
import './project-preview-carousel.css'
import App from './App'
import { AboutPage } from './AboutPage'
import { ApoiePage } from './ApoiePage'
import { PrivacyPage } from './PrivacyPage'
import { ProjectCasePage } from './ProjectCasePage'
import { ProjectsPage } from './ProjectsPage'
import { RecruiterPage } from './RecruiterPage'
import { ServicesPage } from './ServicesPage'
import { resolvePortfolioRoute } from './seo'

const { pathname, project, seo } = resolvePortfolioRoute(window.location.pathname)

const setMetaByName = (name: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute('name', name)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

const setMetaByProperty = (property: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute('property', property)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

const setCanonical = (href: string) => {
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }

  canonical.setAttribute('href', href)
}

document.title = seo.title
setMetaByName('description', seo.description)
setMetaByName('robots', seo.robots)
setCanonical(seo.canonicalUrl)
setMetaByProperty('og:title', seo.title)
setMetaByProperty('og:description', seo.description)
setMetaByProperty('og:url', seo.canonicalUrl)
setMetaByName('twitter:title', seo.title)
setMetaByName('twitter:description', seo.description)

const page = project
  ? <ProjectCasePage project={project} />
  : pathname === '/projetos'
    ? <ProjectsPage />
    : pathname === '/servicos'
      ? <ServicesPage />
      : pathname === '/sobre'
        ? <AboutPage />
        : pathname === '/privacidade'
      ? <PrivacyPage />
      : pathname === '/recrutadores'
        ? <RecruiterPage />
        : pathname === '/apoie'
          ? <ApoiePage />
          : <App />

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {page}
  </StrictMode>,
)
