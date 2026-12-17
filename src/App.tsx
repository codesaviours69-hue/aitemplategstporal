import React from 'react';
import { AppContextProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { OnboardingModal } from './components/modals/OnboardingModal';
import { CookieConsentModal } from './components/modals/CookieConsentModal';
import { SearchModal } from './components/modals/SearchModal';
import { SecurityTrustModal } from './components/modals/SecurityTrustModal';
import { ComplianceWizardModal } from './components/modals/ComplianceWizardModal';
import { getRouteSeoMetadata } from './utils/seo';

// Public & Main Views
import { HomeView } from './views/HomeView';
import { ToolsView } from './views/ToolsView';
import { CountriesView } from './views/CountriesView';
import { CountryDetailView } from './views/CountryDetailView';
import { BlogView } from './views/BlogView';
import { BlogPostView } from './views/BlogPostView';
import { GuidesView } from './views/GuidesView';
import { FAQView } from './views/FAQView';
import { SupportView } from './views/SupportView';
import {
  AboutView,
  ContactView,
  PrivacyPolicyView,
  TermsView,
  TaxDisclaimerView,
  CookiePolicyView,
  EditorialPolicyView,
} from './views/AboutContactLegalViews';

// Invoicing & Workspace Management Views
import { DashboardOverview } from './views/dashboard/DashboardOverview';
import { InvoicesView } from './views/dashboard/InvoicesView';
import { InvoiceEditorView } from './views/dashboard/InvoiceEditorView';
import { InvoiceDetailView } from './views/dashboard/InvoiceDetailView';
import { CustomersView } from './views/dashboard/CustomersView';
import { ProductsView } from './views/dashboard/ProductsView';
import { ExpensesView } from './views/dashboard/ExpensesView';
import { PaymentsView } from './views/dashboard/PaymentsView';
import { ReportsView } from './views/dashboard/ReportsView';
import { TeamView } from './views/dashboard/TeamView';
import { SettingsView } from './views/dashboard/SettingsView';
import { AdminView } from './views/dashboard/AdminView';
import { ClientPortalView } from './views/ClientPortalView';
import { NotFoundView } from './views/NotFoundView';

const AppContent: React.FC = () => {
  const {
    currentView,
    selectedCountryCode,
    selectedBlogSlug,
    blogPosts,
    isSecurityModalOpen,
    setIsSecurityModalOpen,
    isComplianceWizardOpen,
    setIsComplianceWizardOpen,
  } = useApp();

  React.useEffect(() => {
    const seo = getRouteSeoMetadata(currentView, {
      countryCode: selectedCountryCode,
      blogSlug: selectedBlogSlug,
      blogPosts,
    });

    document.title = seo.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const match = selector.match(/\[(name|property)="([^"]+)"\]/);
        if (match) el.setAttribute(match[1], match[2]);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[name="robots"]', 'content', seo.robots);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[property="og:url"]', 'content', seo.canonical);
    setMeta('meta[property="og:type"]', 'content', seo.ogType);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', seo.canonical);
  }, [currentView, selectedCountryCode, selectedBlogSlug, blogPosts]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'tools':
        return <ToolsView />;
      case 'countries':
        return <CountriesView />;
      case 'country-detail':
        return <CountryDetailView />;
      case 'blog':
        return <BlogView />;
      case 'blog-post':
        return <BlogPostView />;
      case 'guides':
        return <GuidesView />;
      case 'faq':
        return <FAQView />;
      case 'support':
        return <SupportView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'legal-privacy':
        return <PrivacyPolicyView />;
      case 'legal-terms':
        return <TermsView />;
      case 'legal-disclaimer':
        return <TaxDisclaimerView />;
      case 'legal-cookies':
        return <CookiePolicyView />;
      case 'legal-editorial':
        return <EditorialPolicyView />;

      case 'dashboard':
        return <DashboardOverview />;
      case 'invoices':
        return <InvoicesView />;
      case 'invoice-new':
        return <InvoiceEditorView />;
      case 'invoice-detail':
        return <InvoiceDetailView />;
      case 'customers':
        return <CustomersView />;
      case 'products':
        return <ProductsView />;
      case 'expenses':
        return <ExpensesView />;
      case 'payments':
        return <PaymentsView />;
      case 'reports':
        return <ReportsView />;
      case 'team':
        return <TeamView />;
      case 'settings':
        return <SettingsView />;
      case 'admin':
        return <AdminView />;
      case 'client-portal':
        return <ClientPortalView />;
      case 'not-found':
        return <NotFoundView />;

      default:
        return <NotFoundView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-1 w-full">
        {renderCurrentView()}
      </main>

      <Footer />

      <div className="print:hidden">
        <OnboardingModal />
        <CookieConsentModal />
        <SearchModal />
        <SecurityTrustModal isOpen={isSecurityModalOpen} onClose={() => setIsSecurityModalOpen(false)} />
        <ComplianceWizardModal isOpen={isComplianceWizardOpen} onClose={() => setIsComplianceWizardOpen(false)} />
        <ToastContainer />
      </div>
    </div>
  );
};

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <AppContextProvider initialPath={initialPath}>
      <AppContent />
    </AppContextProvider>
  );
}
