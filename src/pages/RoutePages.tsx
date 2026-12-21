import {
  AboutPage,
  ContactPage,
  ExperimentsPage,
  NotFoundPage,
  NowPage,
  PrivacyPage,
  TermsPage,
  UsesPage,
  WritingPage,
} from './Pages'
import '../mobbin-style.css'
import './editorial-pages.css'

export default function RoutePages({ path }: { path: string }) {
  switch (path) {
    case '/about': return <AboutPage />
    case '/experiments': return <ExperimentsPage />
    case '/writing': return <WritingPage />
    case '/uses': return <UsesPage />
    case '/now': return <NowPage />
    case '/contact': return <ContactPage />
    case '/terms': return <TermsPage />
    case '/privacy': return <PrivacyPage />
    default: return <NotFoundPage />
  }
}
