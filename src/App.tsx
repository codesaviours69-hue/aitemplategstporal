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

const AppContent: React.FC = () => {
  const { currentView } = useApp();

  React.useEffect(() => {
    const titles: Record<string, string> = {
      home: 'AITemplate.in — Worldwide Tax & Invoicing SaaS Platform',
      tools: 'Tax Calculators & Compliance Engines | AITemplate.in',
      countries: 'Country Tax Hubs & Statutory Rules | AITemplate.in',
      'country-detail': 'Country Tax Guide & Indirect Tax Slabs | AITemplate.in',
      blog: 'Tax Insights, E-Invoicing & Statutory Guides | AITemplate.in',
      'blog-post': 'Tax Knowledge Article | AITemplate.in',
      guides: 'Tax Architecture & Compliance Manuals | AITemplate.in',
      faq: 'Tax FAQs & Frequently Asked Questions | AITemplate.in',
      support: 'Support Desk & Engineering Contact | AITemplate.in',
      about: 'About Us — Precision Tax Infrastructure | AITemplate.in',
      contact: 'Contact Us — Global Tax Support Engineering | AITemplate.in',
      'legal-privacy': 'Privacy Policy & Google AdSense Disclosures | AITemplate.in',
      'legal-terms': 'Terms of Service & SaaS Agreement | AITemplate.in',
      'legal-disclaimer': 'Statutory Tax & YMYL Legal Disclaimer | AITemplate.in',
      'legal-cookies': 'Cookie Policy & Storage Preferences | AITemplate.in',
      'legal-editorial': 'Editorial Integrity & Peer-Review Policy | AITemplate.in',
      dashboard: 'Workspace Overview & Financial Analytics | AITemplate.in',
      invoices: 'Tax Invoice Management Ledger | AITemplate.in',
      'invoice-new': 'Create New Statutory Tax Invoice | AITemplate.in',
      'invoice-detail': 'Invoice Detail View | AITemplate.in',
      customers: 'Customer Directory & B2B Tax Ledger | AITemplate.in',
      products: 'Products & Tax Tariff Catalog | AITemplate.in',
      expenses: 'Expense Tracker & Input Tax Credits | AITemplate.in',
      payments: 'Payment Gateways & Ledger Settlements | AITemplate.in',
      reports: 'Statutory Tax Liability Reports | AITemplate.in',
      team: 'Team Access & Security Permissions | AITemplate.in',
      settings: 'Workspace & AdSense Publisher Settings | AITemplate.in',
      admin: 'System Admin & AdSense Verification Hub | AITemplate.in',
      'client-portal': 'Client Portal & Self-Service Invoicing | AITemplate.in',
    };
    document.title = titles[currentView] || 'AITemplate.in — Worldwide Tax & Invoicing SaaS';
  }, [currentView]);

  const renderCurrentView = () => {
    switch (currentView) {
      // Home & Core Tax Tools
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
      case 'privacy':
      case 'legal-privacy':
        return <PrivacyPolicyView />;
      case 'terms':
      case 'legal-terms':
        return <TermsView />;
      case 'tax-disclaimer':
      case 'legal-disclaimer':
        return <TaxDisclaimerView />;
      case 'cookies':
      case 'legal-cookies':
        return <CookiePolicyView />;
      case 'editorial':
      case 'legal-editorial':
        return <EditorialPolicyView />;

      // Invoicing, Ledger & Workspace Management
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

      default:
        return <HomeView />;
    }
  };

  const { isSecurityModalOpen, setIsSecurityModalOpen, isComplianceWizardOpen, setIsComplianceWizardOpen } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Universal Top Navigation Header */}
      <Navbar />

      {/* Main View Area */}
      <main className="flex-1 w-full">
        {renderCurrentView()}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Universal Modals & Overlays (Hidden when printing) */}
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

export default function App() {
  return (
    <AppContextProvider>
      <AppContent />
    </AppContextProvider>
  );
}
