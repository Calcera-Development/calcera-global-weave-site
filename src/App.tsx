import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import ScrollToTop from "./components/site/ScrollToTop";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import ServicesHub from "./pages/ServicesHub";
import Portfolio from "./pages/Portfolio";
import ContentPage from "./pages/ContentPage";
import Insights from "./pages/Insights";
import ArticlePage from "./pages/Article";
import ClientReview from "./pages/ClientReview";

/* the routes, shared by the browser (App) and the build's prerender (entry-server.tsx). A new page also needs its head in src/seo/heads.ts */
export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/index.html" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Portfolio />} />
      <Route path="/projects/:projectId" element={<ProjectDetail />} />
      {/* service and industry pages: one entry each in src/content/pages.ts */}
      <Route path="/services" element={<ServicesHub />} />
      <Route path="/services/:slug" element={<ContentPage kind="service" />} />
      <Route path="/industries/:slug" element={<ContentPage kind="industry" />} />
      <Route path="/compare/:slug" element={<ContentPage kind="compare" />} />
      <Route path="/tools/:slug" element={<ContentPage kind="tool" />} />
      {/* Insights articles: one entry each in src/content/articles.ts */}
      <Route path="/insights" element={<Insights />} />
      <Route path="/insights/:slug" element={<ArticlePage />} />
      {/* sent to clients by link only, never linked from the site */}
      <Route path="/client-review" element={<ClientReview />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

const App = () => (
  <>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    <Analytics />
  </>
);

export default App;
