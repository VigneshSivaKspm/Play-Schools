import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import { THEME_TOKENS } from './config/theme';
import { BRAND_CONFIG } from './config/brand';
import { useReducedMotion } from './hooks/useReducedMotion';
import InformationStrip from './components/InformationStrip';
import Header from './components/Header';
import Hero from './sections/Hero';
import ParentReassurance from './sections/ParentReassurance';
import LearningProgrammeFinder from './sections/LearningProgrammeFinder';
import LearningProgrammes from './sections/LearningProgrammes';
import AboutPlaySchool from './sections/AboutPlaySchool';
import PlayBasedPhilosophy from './sections/PlayBasedPhilosophy';
import GardensOfDiscovery from './sections/GardensOfDiscovery';
import LearningActivityExplorer from './sections/LearningActivityExplorer';
import MontessoriInspiredLearning from './sections/MontessoriInspiredLearning';
import LanguageAndStorytelling from './sections/LanguageAndStorytelling';
import EarlyNumeracy from './sections/EarlyNumeracy';
import CreativeExpression from './sections/CreativeExpression';
import NatureAndPhysicalLearning from './sections/NatureAndPhysicalLearning';
import DailyRoutine from './sections/DailyRoutine';
import ChildSafetyWellbeing from './sections/ChildSafetyWellbeing';
import SettlingIn from './sections/SettlingIn';
import LearningSpaces from './sections/LearningSpaces';
import EducatorsAndCareTeam from './sections/EducatorsAndCareTeam';
import ParentPartnership from './sections/ParentPartnership';
import LearningObservationPortfolio from './sections/LearningObservationPortfolio';
import ExtendedCare from './sections/ExtendedCare';
import MealsHygieneAndCare from './sections/MealsHygieneAndCare';
import SchoolReadiness from './sections/SchoolReadiness';
import Celebrations from './sections/Celebrations';
import ProgrammeSchedulesPackages from './sections/ProgrammeSchedulesPackages';
import BilingualLearning from './sections/BilingualLearning';
import WhyChooseLEO from './sections/WhyChooseLEO';
import ParentResources from './sections/ParentResources';
import ChildhoodGallery from './sections/ChildhoodGallery';
import ParentPerspectives from './sections/ParentPerspectives';
import AdmissionJourney from './sections/AdmissionJourney';
import AdmissionEnquiry from './sections/AdmissionEnquiry';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProgrammeDialog from './components/ProgrammeDialog';
import InformationDialog from './components/InformationDialog';
import DemoNotice from './components/DemoNotice';
import { PROGRAMMES } from './data/programmes';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy — Demo',
    subtitle: 'Child & Family Data Protection',
    body: [
      'LEO Play School is a frontend-only demonstration website created for portfolio and presentation purposes.',
      'This website does not collect, process, transmit or store any personal information belonging to children, parents, guardians or families. All personal identity fields in the admission preview are disabled, and no cookies, tracking pixels, localStorage records or analytics scripts are used.',
    ],
  },
  terms: {
    title: 'Terms & Conditions — Demo',
    subtitle: 'Demonstration Scope & Non-Commercial Terms',
    body: [
      'All programmes, age ranges, sample fees, schedules, learning descriptions, facilities, educator characters and contact placeholders presented on this website are fictional illustrations.',
      'Nothing on this website constitutes a confirmed preschool offer, childcare contract, educational accreditation or verified institutional commitment.',
    ],
  },
  safeguarding: {
    title: 'Child Safeguarding Information — Demo',
    subtitle: 'Illustrative Safeguarding Principles',
    body: [
      'Sections covering arrival handover, authorised pickup, supervision awareness, hygiene and emergency preparedness illustrate topics families may wish to verify with a real early childhood education provider.',
      'This demonstration website does not represent certified child-protection policies, verified staff background checks or operational safety audits. Always verify real-world safeguarding arrangements directly with an operating preschool.',
    ],
  },
};

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeProgrammeDialog, setActiveProgrammeDialog] = useState(null);
  const [selectedAdmissionProgramme, setSelectedAdmissionProgramme] = useState('');
  const [legalDialogKey, setLegalDialogKey] = useState('');

  useEffect(() => {
    AOS.init({
      duration: prefersReducedMotion ? 0 : THEME_TOKENS.aos.duration,
      easing: THEME_TOKENS.aos.easing,
      offset: THEME_TOKENS.aos.offset,
      once: THEME_TOKENS.aos.once,
      mirror: THEME_TOKENS.aos.mirror,
      disable: prefersReducedMotion,
    });
  }, [prefersReducedMotion]);

  const handleSelectProgrammeById = (programmeId) => {
    const found = PROGRAMMES.find((p) => p.id === programmeId);
    if (found) {
      setActiveProgrammeDialog(found);
    }
  };

  const handlePreviewAdmission = (programmeName) => {
    setSelectedAdmissionProgramme(programmeName);
    const el = document.getElementById('admission-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const activeLegal = legalDialogKey ? LEGAL_CONTENT[legalDialogKey] : null;

  return (
    <div className="leo-page-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to Main Content
      </a>

      <InformationStrip />
      <Header onSelectProgramme={handleSelectProgrammeById} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ParentReassurance />
        <LearningProgrammeFinder onOpenProgramme={setActiveProgrammeDialog} />
        <LearningProgrammes onOpenProgramme={setActiveProgrammeDialog} />
        <AboutPlaySchool />
        <PlayBasedPhilosophy />
        <GardensOfDiscovery />
        <LearningActivityExplorer />
        <MontessoriInspiredLearning />
        <LanguageAndStorytelling />
        <EarlyNumeracy />
        <CreativeExpression />
        <NatureAndPhysicalLearning />
        <DailyRoutine />
        <ChildSafetyWellbeing />
        <SettlingIn />
        <LearningSpaces />
        <EducatorsAndCareTeam />
        <ParentPartnership />
        <LearningObservationPortfolio />
        <ExtendedCare />
        <MealsHygieneAndCare />
        <SchoolReadiness />
        <Celebrations />
        <ProgrammeSchedulesPackages
          onSelectPackagePreference={handlePreviewAdmission}
        />
        <BilingualLearning />
        <WhyChooseLEO />
        <ParentResources />
        <ChildhoodGallery />
        <ParentPerspectives />
        <AdmissionJourney />
        <AdmissionEnquiry selectedProgrammeName={selectedAdmissionProgramme} />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer onOpenLegal={setLegalDialogKey} />
      <ScrollToTop />

      <ProgrammeDialog
        programme={activeProgrammeDialog}
        onClose={() => setActiveProgrammeDialog(null)}
        onPreviewAdmission={handlePreviewAdmission}
      />

      <InformationDialog
        isOpen={Boolean(activeLegal)}
        onClose={() => setLegalDialogKey('')}
        title={activeLegal?.title || ''}
        subtitle={activeLegal?.subtitle || ''}
      >
        {activeLegal && (
          <div className="space-y-4">
            {activeLegal.body.map((para, idx) => (
              <p key={idx} className="text-[15px] text-[#483A33] leading-relaxed m-0">
                {para}
              </p>
            ))}
            <DemoNotice>{BRAND_CONFIG.disclaimers.institutional}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </div>
  );
}
