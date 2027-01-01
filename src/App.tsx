import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/layout";
import { About, CaseStudies, Contact, Industries, Insights, Privacy, Services, Terms, Workflow } from "./pages/Pages";
import Home from "./pages/Home";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      else window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
    const metadata: Record<string, { title: string; description: string }> = {
      "/": { title: "DRUAXIS — Data Into Decisions", description: "DRUAXIS helps ambitious organizations turn complex data into clear business insight and better decisions." },
      "/about": { title: "About DRUAXIS | Data Into Decisions", description: "Learn about DRUAXIS and our thoughtful, business-first approach to data analytics and business intelligence." },
      "/services": { title: "Analytics & BI Services | DRUAXIS", description: "Explore DRUAXIS data analytics, Power BI, data engineering, market intelligence, and consulting services." },
      "/workflow": { title: "Our Workflow | DRUAXIS", description: "See how DRUAXIS moves from a business question to trusted data, practical insight, and a clear next step." },
      "/industries": { title: "Industries | DRUAXIS", description: "Explore the industries where DRUAXIS analytics and business intelligence capabilities may be relevant." },
      "/case-studies": { title: "Illustrative Case Studies | DRUAXIS", description: "Explore fictional, clearly labeled examples of how analytics can support business decisions." },
      "/insights": { title: "Insights | DRUAXIS", description: "Practical perspectives on data analytics, business intelligence, and building thoughtful data foundations." },
      "/contact": { title: "Contact DRUAXIS | Book a Consultation", description: "Start a conversation with DRUAXIS about your data, analytics, or business intelligence needs." },
      "/privacy": { title: "Privacy Policy | DRUAXIS", description: "Read the DRUAXIS website privacy notice draft and learn how this site handles contact inquiries." },
      "/terms": { title: "Terms & Conditions | DRUAXIS", description: "Read the DRUAXIS website terms and conditions draft." },
    };
    const page = metadata[pathname] ?? { title: "Page not found | DRUAXIS", description: "The requested DRUAXIS page could not be found." };
    document.title = page.title;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionTag) descriptionTag.content = page.description;
    const openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (openGraphTitle) openGraphTitle.content = page.title;
    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (openGraphDescription) openGraphDescription.content = page.description;
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return <section className="not-found"><div><span>404</span><h1>This page took a different turn.</h1><p>Let's get you back to something useful.</p><Link className="button button-primary" to="/">Back to home</Link></div></section>;
}

export default function App() {
  return <>
    <ScrollToTop />
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="workflow" element={<Workflow />} />
        <Route path="industries" element={<Industries />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="insights" element={<Insights />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </>;
}
