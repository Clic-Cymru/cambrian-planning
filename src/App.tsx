
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SEO from './components/SEO';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './index.css';

const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const HolidayLetPlanning = lazy(() => import('./pages/HolidayLetPlanning'));
const PlanningApplications = lazy(() => import('./pages/PlanningApplications'));
const ResidentialPlanning = lazy(() => import('./pages/ResidentialPlanning'));
const CommercialPlanning = lazy(() => import('./pages/CommercialPlanning'));
const AgriculturalTieRemoval = lazy(() => import('./pages/AgriculturalTieRemoval'));
const RuralEnterpriseDwellings = lazy(() => import('./pages/RuralEnterpriseDwellings'));
const ListedBuildingConsent = lazy(() => import('./pages/ListedBuildingConsent'));
const GreenInfrastructureStatements = lazy(() => import('./pages/GreenInfrastructureStatements'));
const DesignAndAccessStatements = lazy(() => import('./pages/DesignAndAccessStatements'));
const RetrospectivePlanning = lazy(() => import('./pages/RetrospectivePlanning'));
const PlanningAppeals = lazy(() => import('./pages/PlanningAppeals'));
const CertificatesOfLawfulness = lazy(() => import('./pages/CertificatesOfLawfulness'));
const Gwynedd = lazy(() => import('./pages/Gwynedd'));
const Conwy = lazy(() => import('./pages/Conwy'));
const BarnConversionsWales = lazy(() => import('./pages/BarnConversionsWales'));
const RemoveAgriculturalTie = lazy(() => import('./pages/RemoveAgriculturalTie'));
const NorthWales = lazy(() => import('./pages/NorthWales'));
const Denbighshire = lazy(() => import('./pages/Denbighshire'));
const Flintshire = lazy(() => import('./pages/Flintshire'));
const Wrexham = lazy(() => import('./pages/Wrexham'));
const Anglesey = lazy(() => import('./pages/Anglesey'));
const Eryri = lazy(() => import('./pages/Eryri'));
const Article4GwyneddExplained = lazy(() => import('./pages/Article4GwyneddExplained'));
const GreenInfrastructureStatementGuide = lazy(() => import('./pages/GreenInfrastructureStatementGuide'));
const AppealPedwWales = lazy(() => import('./pages/AppealPedwWales'));
const HolidayUsesPlanning = lazy(() => import('./pages/HolidayUsesPlanning'));
const NewHousesPlanning = lazy(() => import('./pages/NewHousesPlanning'));
const LostPlanningAppeal = lazy(() => import('./pages/LostPlanningAppeal'));
const PlansDrawn = lazy(() => import('./pages/PlansDrawn'));

function App() {
  return (
    <div className="app">
      <Header />
      <ScrollToTop />
      <main>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <Routes>
          <Route path="/" element={
            <>
              <SEO
                title="Planning & Development Consultants North Wales | Cambrian"
                description="Ex-Local Authority Principal Planner with 30+ years' experience in North Wales. Expert planning applications, housing, commercial & architectural plans."
                keywords="planning and development consultants North Wales, town planning North Wales, housing development consultant, residential planning permission, Cambrian Planning"
                canonicalPath="/"
              />
              <Hero />
              <Services />
              <Contact />
            </>
          } />
          {/* <Route path="/case-studies" element={<CaseStudies />} /> */}
          <Route path="/contact-us" element={<ContactPage />} />
          
          {/* Services */}
          <Route path="/services/residential-planning" element={<ResidentialPlanning />} />
          <Route path="/services/new-housing-developments-planning" element={<NewHousesPlanning />} />
          <Route path="/services/commercial-planning" element={<CommercialPlanning />} />
          <Route path="/services/holiday-let-planning-permission" element={<HolidayLetPlanning />} />
          <Route path="/services/holiday-accommodation-and-glamping-planning" element={<HolidayUsesPlanning />} />
          <Route path="/services/planning-applications" element={<PlanningApplications />} />
          <Route path="/services/plans-drawn" element={<PlansDrawn />} />
          <Route path="/plans-drawn" element={<PlansDrawn />} />
          <Route path="/services/agricultural-forestry-tie-removal" element={<AgriculturalTieRemoval />} />
          <Route path="/services/rural-enterprise-dwellings-tan-6" element={<RuralEnterpriseDwellings />} />
          <Route path="/services/listed-building-consent-conservation" element={<ListedBuildingConsent />} />
          <Route path="/services/green-infrastructure-statements" element={<GreenInfrastructureStatements />} />
          <Route path="/services/design-and-access-statements" element={<DesignAndAccessStatements />} />
          <Route path="/services/retrospective-planning-and-enforcement" element={<RetrospectivePlanning />} />
          <Route path="/services/planning-appeals" element={<PlanningAppeals />} />
          <Route path="/services/certificates-of-lawfulness" element={<CertificatesOfLawfulness />} />

          {/* Location Hubs */}
          <Route path="/areas-we-cover/north-wales" element={<NorthWales />} />
          <Route path="/areas-we-cover/gwynedd" element={<Gwynedd />} />
          <Route path="/areas-we-cover/conwy" element={<Conwy />} />
          <Route path="/areas-we-cover/denbighshire" element={<Denbighshire />} />
          <Route path="/areas-we-cover/flintshire" element={<Flintshire />} />
          <Route path="/areas-we-cover/wrexham" element={<Wrexham />} />
          <Route path="/areas-we-cover/isle-of-anglesey" element={<Anglesey />} />
          <Route path="/areas-we-cover/eryri-snowdonia-national-park" element={<Eryri />} />

          {/* Insights */}
          <Route path="/insights/article-4-direction-gwynedd-holiday-lets-explained" element={<Article4GwyneddExplained />} />
          <Route path="/insights/converting-a-barn-in-wales-why-class-q-doesnt-apply" element={<BarnConversionsWales />} />
          <Route path="/insights/how-to-remove-an-agricultural-tie-in-wales" element={<RemoveAgriculturalTie />} />
          <Route path="/insights/do-i-need-a-green-infrastructure-statement-wales" element={<GreenInfrastructureStatementGuide />} />
          <Route path="/insights/how-to-appeal-to-pedw-wales" element={<AppealPedwWales />} />
          <Route path="/lost-a-planning-appeal" element={<LostPlanningAppeal />} />
          <Route path="/insights/lost-a-planning-appeal" element={<LostPlanningAppeal />} />

            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
