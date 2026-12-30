import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";
import Approach from "./pages/Approach";
import Engines from "./pages/Engines";
import EngineFamilyDetail from "./pages/EngineFamilyDetail";
import Dimensions from "./pages/Dimensions";
import DimensionDetail from "./pages/DimensionDetail";
import FieldGuides from "./pages/FieldGuides";
import Labs from "./pages/Labs";
import Compass from "./pages/Compass";
import Ignite from "./pages/Ignite";
import S3Transformation from "./pages/S3Transformation";
import Quiz from "./pages/Quiz";
import Newsletter from "./pages/Newsletter";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Analog from "./pages/guides/Analog";
import Harvest from "./pages/guides/Harvest";
import Audit from "./pages/guides/Audit";
import FieldGuideAccess from "./pages/guides/FieldGuideAccess";
import AuditAssessment from "./pages/AuditAssessment";
import BenchmarkSurvey from "./pages/BenchmarkSurvey";
import CaseStudies from "./pages/CaseStudies";
import PST from "./pages/case-studies/PST";
import Optimist from "./pages/case-studies/Optimist";
import PreEngagementIntake from "./pages/PreEngagementIntake";
import PostEngagementReview from "./pages/PostEngagementReview";
import Reviews from "./pages/Reviews";
import ProposalApprove from "./pages/ProposalApprove";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />

          {/* Doctrine + Library */}
          <Route path="/approach" element={<Approach />} />
          <Route path="/engines" element={<Engines />} />
          <Route path="/engines/:familySlug" element={<EngineFamilyDetail />} />
          <Route path="/dimensions" element={<Dimensions />} />
          <Route path="/dimensions/:dimensionSlug" element={<DimensionDetail />} />

          {/* Offer stack */}
          <Route path="/field-guides" element={<FieldGuides />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/compass" element={<Compass />} />
          <Route path="/ignite" element={<Ignite />} />
          <Route path="/s3" element={<S3Transformation />} />

          {/* Field guide detail pages */}
          <Route path="/field-guides/analog" element={<Analog />} />
          <Route path="/field-guides/analog/access" element={<FieldGuideAccess guideSlug="analog" />} />
          <Route path="/field-guides/harvest" element={<Harvest />} />
          <Route path="/field-guides/harvest/access" element={<FieldGuideAccess guideSlug="harvest" />} />
          <Route path="/field-guides/:slug/access" element={<FieldGuideAccess />} />
          <Route path="/field-guides/audit" element={<Audit />} />

          {/* Audit Assessment Tool */}
          <Route path="/audit/assessment" element={<AuditAssessment />} />
          <Route path="/audit" element={<AuditAssessment />} />
          <Route path="/field-guides/audit/assessment" element={<AuditAssessment />} />

          {/* Executive Operations Benchmark / Survey */}
          <Route path="/benchmark" element={<BenchmarkSurvey />} />
          <Route path="/survey" element={<BenchmarkSurvey />} />
          <Route path="/midwest-benchmark" element={<BenchmarkSurvey />} />

          {/* Case studies */}
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/pst" element={<PST />} />
          <Route path="/case-studies/optimist" element={<Optimist />} />

          {/* Pre-engagement diagnostic intake */}
          <Route path="/intake" element={<PreEngagementIntake />} />
          <Route path="/pre-survey" element={<PreEngagementIntake />} />

          {/* Client proposal UETA clickwrap approval & Stripe checkout redirect */}
          <Route path="/approve/:token" element={<ProposalApprove />} />

          {/* Post-engagement review & referral collector */}
          <Route path="/review" element={<PostEngagementReview />} />
          <Route path="/feedback" element={<PostEngagementReview />} />
          <Route path="/post-survey" element={<PostEngagementReview />} />

          {/* Client Reviews & Verified Telemetry */}
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/client-results" element={<Reviews />} />

          {/* Standard */}
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />

          {/* Retired Strategy Session & Legacy redirects -> Audit by Lumina entryway */}
          <Route path="/strategy-session" element={<Navigate to="/field-guides/audit" replace />} />
          <Route path="/pear" element={<Navigate to="/field-guides/audit" replace />} />
          <Route path="/diagnostic" element={<Navigate to="/field-guides/audit" replace />} />
          <Route path="/waypoints/ai-literacy" element={<Navigate to="/engines" replace />} />
          <Route path="/waypoints/system-integration" element={<Navigate to="/engines" replace />} />
          <Route path="/waypoints/s3" element={<Navigate to="/s3" replace />} />
          <Route path="/products/lumina-labs" element={<Navigate to="/labs" replace />} />
          <Route path="/products/lumina-compass" element={<Navigate to="/compass" replace />} />
          <Route path="/products/lumina-ignite" element={<Navigate to="/ignite" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
