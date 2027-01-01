import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Check, MoveUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { faqs, illustrativeCases, industries, processSteps, services } from "../data";
import { Button, Card, Eyebrow, SectionTitle } from "./ui";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("revealed");
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function PageHero({ eyebrow, title, description, imageSrc, imageAlt, visualLabel, visualIcon: VisualIcon = BarChart3 }: {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  visualLabel?: string;
  visualIcon?: LucideIcon;
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {imageSrc ? (
          <figure className="page-hero-visual page-hero-photo">
            <img src={imageSrc} alt={imageAlt ?? ""} />
            <figcaption><span>{visualLabel ?? "Business intelligence, made practical"}</span><ArrowUpRight size={18} aria-hidden="true" /></figcaption>
          </figure>
        ) : (
          <div className="page-hero-visual page-hero-illustration" aria-hidden="true">
            <div className="page-hero-illustration-head">
              <span className="page-hero-illustration-icon"><VisualIcon size={23} strokeWidth={1.8} /></span>
              <div><small>DRUAXIS BUSINESS INTELLIGENCE</small><strong>{visualLabel ?? "From data to decisions"}</strong></div>
              <span className="page-hero-status" />
            </div>
            <div className="page-hero-illustration-chart">
              <div><span>Connected business signals</span><strong>Clarity over time</strong></div>
              <svg viewBox="0 0 420 150" preserveAspectRatio="none">
                <path className="page-hero-chart-grid" d="M0 25H420M0 75H420M0 125H420" />
                <path className="page-hero-chart-fill" d="M0 125C45 117 48 93 92 101S150 68 190 82 247 53 280 66 345 22 420 29V150H0Z" />
                <path className="page-hero-chart-line" d="M0 125C45 117 48 93 92 101S150 68 190 82 247 53 280 66 345 22 420 29" />
              </svg>
            </div>
            <div className="page-hero-illustration-tags"><span>Connected data</span><ArrowRight size={15} /><span>Clear next steps</span></div>
          </div>
        )}
        <div className="page-hero-line" />
      </div>
    </section>
  );
}

export function Dashboard() {
  return (
    <div className="dashboard-wrap">
      <div className="dashboard-glow" />
      <section className="dashboard-card" aria-labelledby="dashboard-title">
        <div className="chart-card-heading">
          <div>
            <h2 id="dashboard-title">Revenue growth, last 12 months</h2>
            <strong className="growth-value">+38.4%</strong>
          </div>
          <span className="demo-flag"><span /> Illustrative data</span>
        </div>
        <div className="revenue-chart">
          <svg viewBox="0 0 560 220" preserveAspectRatio="none" role="img" aria-labelledby="revenue-chart-title revenue-chart-description">
            <title id="revenue-chart-title">Illustrative revenue growth over 12 months</title>
            <desc id="revenue-chart-description">Seven blue bars show a generally rising monthly revenue trend. A yellow line also trends upward, with one small dip.</desc>
            <g className="chart-gridlines">
              <line x1="0" y1="54" x2="560" y2="54" />
              <line x1="0" y1="126" x2="560" y2="126" />
              <line x1="0" y1="198" x2="560" y2="198" />
            </g>
            <g className="chart-bars">
              <rect x="28" y="150" width="31" height="62" />
              <rect x="98" y="128" width="31" height="84" />
              <rect x="168" y="136" width="31" height="76" />
              <rect x="238" y="105" width="31" height="107" />
              <rect x="308" y="86" width="31" height="126" />
              <rect x="378" y="67" width="31" height="145" />
              <rect x="448" y="41" width="31" height="171" />
            </g>
            <polyline className="revenue-trend" points="43,142 113,119 183,124 253,91 323,72 393,52 463,19" />
            <circle className="revenue-endpoint" cx="463" cy="19" r="8" />
          </svg>
        </div>
        <div className="kpi-grid">
          <div className="kpi"><strong>12.6k</strong><span>Orders</span></div>
          <div className="kpi"><strong>4.2%</strong><span>Churn</span></div>
          <div className="kpi"><strong>₹ 8.1 Cr</strong><span>Pipeline</span></div>
        </div>
      </section>
    </div>
  );
}

export function ServicesGrid({ limit }: { limit?: number }) {
  const items = limit ? services.slice(0, limit) : services;
  return <div className="services-grid">{items.map((service, index) => {
    const Icon = service.icon;
    return <Reveal key={service.title} className="service-reveal" ><Card className="service-card"><span className="service-icon"><Icon size={21} strokeWidth={1.8} /></span><span className="service-index">0{index + 1}</span><h3>{service.title}</h3><p>{service.short}</p><Link className="card-link" to="/services">Explore service <ArrowRight size={15} /></Link></Card></Reveal>;
  })}</div>;
}

export function IndustriesGrid() {
  return <div className="industries-grid">{industries.map((industry) => {
    const Icon = industry.icon;
    return <Reveal key={industry.name}><div className="industry-item"><span><Icon size={20} /></span><div><h3>{industry.name}</h3><p>{industry.description}</p></div><ArrowUpRight className="industry-arrow" size={16} /></div></Reveal>;
  })}</div>;
}

export function Process() {
  return <div className="process-grid">{processSteps.map((step) => <Reveal key={step.number}><div className="process-step"><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p><div className="process-rule" /></div></Reveal>)}</div>;
}

export function CaseCards({ limit }: { limit?: number }) {
  const cases = limit ? illustrativeCases.slice(0, limit) : illustrativeCases;
  return <div className="case-grid">{cases.map((study) => <Reveal key={study.title}><Card className="case-card"><div className="case-meta"><span>{study.sector}</span><span className="case-demo">ILLUSTRATIVE</span></div><h3>{study.title}</h3><div className="case-metric">{study.metric}</div><div className="case-detail"><strong>The question</strong><p>{study.challenge}</p></div><div className="case-detail"><strong>The approach</strong><p>{study.approach}</p></div><div className="case-detail"><strong>What it enables</strong><p>{study.outcome}</p></div><small>{study.note}</small></Card></Reveal>)}</div>;
}

export function Faq() {
  return <Accordion className="faq-list" type="single" collapsible defaultValue="faq-0">{faqs.map((faq, index) => <AccordionItem value={`faq-${index}`} key={faq.question}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent><p>{faq.answer}</p></AccordionContent></AccordionItem>)}</Accordion>;
}

export function ContactBand() {
  return <section className="contact-band"><div className="container contact-band-inner"><div><Eyebrow>YOUR NEXT GOOD DECISION STARTS HERE</Eyebrow><h2>Let's make your data<br /><em>work harder.</em></h2><p>Tell us what you're trying to solve. We'll help you find a clear place to start.</p></div><Button to="/contact" variant="secondary">Book a consultation <MoveUpRight size={16} /></Button></div><div className="band-orb" aria-hidden="true" /></section>;
}

export function SectionLink({ to, children = "View all services" }: { to: string; children?: string }) {
  return <Link className="section-link" to={to}>{children}<ArrowRight size={16} /></Link>;
}

export function CheckList({ items }: { items: string[] }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>;
}

export function ArrowHint() {
  return <ArrowDownRight className="arrow-hint" size={20} aria-hidden="true" />;
}

export function SectionIntro({ eyebrow, title, text, to, linkLabel }: { eyebrow: string; title: string; text: string; to: string; linkLabel: string }) {
  return <div className="section-intro-row"><SectionTitle eyebrow={eyebrow} title={title} body={text} /><SectionLink to={to}>{linkLabel}</SectionLink></div>;
}
