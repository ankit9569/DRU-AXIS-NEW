import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Calculator, Pause, Play, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { FlowCanvas } from "../components/FlowCanvas";
import { Faq } from "../components/sections";
import { Button } from "../components/ui";
import { illustrativeCases, industries, processSteps, services } from "../data";

const techTools = [
  { name: "Microsoft Excel", logo: "excel" },
  { name: "SQL", logo: "sql" },
  { name: "Python", logo: "python" },
  { name: "Power BI", logo: "powerbi" },
  { name: "Power Query", logo: "powerquery" },
  { name: "Tableau", logo: "tableau" },
  { name: "Microsoft Fabric", logo: "fabric" },
  { name: "Azure Data Factory", logo: "azure" },
  { name: "Dynamics 365", logo: "dynamics" },
];

const plantStats = [
  { label: "Production", value: "12,480", note: "of 14,500 planned" },
  { label: "Revenue", value: "₹ 42.6L", note: "↑ 3.2%", improving: true },
  { label: "Utilization", value: "89.2%", note: "↑ 2.1%", improving: true },
  { label: "Quality (FPY)", value: "98.2%", note: "Healthy", improving: true },
  { label: "Rejection", value: "1.8%", note: "↓ 0.3%", improving: true },
  { label: "Inventory", value: "4,820", note: "units, stable" },
];

const intelligenceAreas = [
  { title: "Production Intelligence", description: "Production, capacity, and efficiency.", image: "/production-intelligence.jpg", alt: "Robotic vehicle assembly line in a modern manufacturing plant", context: "India manufacturing" },
  { title: "Financial Intelligence", description: "Revenue, margins, and profitability.", image: "/financial-intelligence.jpg", alt: "Business analytics dashboard displayed on a laptop", context: "INR reporting" },
  { title: "Inventory Intelligence", description: "Stock aging and working capital.", image: "/inventory-intelligence.jpg", alt: "Large distribution warehouse filled with inventory", context: "India supply chain" },
  { title: "Sales Intelligence", description: "Customer, dealer, and market performance.", image: "/sales-intelligence.jpg", alt: "Business team collaborating around a sales workspace", context: "India markets" },
];

const expertiseAreas = [
  { title: "Chartered Accountancy Expertise", description: "Financial control, taxation, compliance, and governance.", icon: Calculator },
  { title: "CFO & Finance Leadership", description: "Strategic finance, profitability, budgeting, and business performance.", icon: BriefcaseBusiness },
  { title: "Data Analytics & MNC Experience", description: "Advanced analytics, MIS, AI, and manufacturing intelligence.", icon: BarChart3 },
  { title: "Legal & Compliance Advisory", description: "Corporate legal guidance, regulatory compliance, and risk management.", icon: Scale },
];

const impactSteps = [
  { title: "Data", text: "Connected and prepared" },
  { title: "Insights", text: "Patterns that matter" },
  { title: "Decisions", text: "Backed by evidence" },
  { title: "Impact", text: "Progress made visible" },
];

const reasons = [
  { title: "Business before buzzwords", text: "We start with the decision you need to make, not a tool we want to sell." },
  { title: "Clarity you can trust", text: "Transparent assumptions and thoughtful analysis make the findings easier to use." },
  { title: "Built around your team", text: "Practical outputs help your people carry the insight forward." },
];

const TREND = "M0 78 C28 72 35 62 61 66 S99 54 122 58 S158 40 181 49 S218 34 244 38 S280 19 302 28 S337 12 360 8";

function TechLogo({ name }: { name: string }) {
  return (
    <span aria-hidden="true">
      {name === "excel" && <svg viewBox="0 0 40 40"><path fill="#21a366" d="M5 4h30a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H5z" /><path fill="#107c41" d="M3 9h15v22H3z" /><path fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="2.8" d="m7 15 7 10m0-10-7 10" /><path fill="#33c481" d="M22 11h11v3H22zm0 7h11v3H22zm0 7h11v3H22z" /></svg>}
      {name === "sql" && <svg viewBox="0 0 40 40"><ellipse cx="20" cy="9" rx="14" ry="5" fill="#1486b8" /><path fill="#1486b8" d="M6 9v20c0 3 6 6 14 6s14-3 14-6V9c0 3-6 6-14 6S6 12 6 9" /><path d="M6 19c0 3 6 6 14 6s14-3 14-6M6 28c0 3 6 6 14 6s14-3 14-6" fill="none" stroke="#d8f3ff" strokeWidth="1.5" /></svg>}
      {name === "python" && <svg viewBox="0 0 40 40"><path fill="#3776ab" d="M19 3c-9 0-9 4-9 9v5h13v2H7c-5 0-6 4-6 9s2 9 7 9h4v-6c0-4 3-7 7-7h9c3 0 5-2 5-5v-8c0-5-5-8-14-8m-5 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4" /><path fill="#ffd343" d="M21 37c9 0 9-4 9-9v-5H17v-2h16c5 0 6-4 6-9s-2-9-7-9h-4v6c0 4-3 7-7 7h-9c-3 0-5 2-5 5v8c0 5 5 8 14 8m5-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4" /></svg>}
      {name === "powerbi" && <svg viewBox="0 0 40 40"><path fill="#f2c811" d="M4 23h7v13H4zm10-9h7v22h-7zm10-8h7v30h-7zm10 13h4v17h-4z" /></svg>}
      {name === "powerquery" && <svg viewBox="0 0 40 40"><path fill="#217346" d="M4 6h25a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H4z" /><path fill="#fff" d="M10 12h16v3H10zm0 6h6v3h-6zm0 6h6v3h-6zm10 0 9 9m0-9-9 9" /></svg>}
      {name === "tableau" && <svg viewBox="0 0 40 40"><path fill="#1f4e79" d="M18 3h4v12h-4zm0 22h4v12h-4zM3 18h12v4H3zm22 0h12v4H25z" /><path fill="#5b9bd5" d="M7 8h4v4H7zm22 0h4v4h-4zm0 20h4v4h-4zM7 28h4v4H7zM18 17h4v6h-4z" /></svg>}
      {name === "fabric" && <svg viewBox="0 0 40 40"><path fill="#f35325" d="M5 8h11v11H5z" /><path fill="#81bc06" d="M18 8h11v11H18z" /><path fill="#05a6f0" d="M5 21h11v11H5z" /><path fill="#ffba08" d="M18 21h11v11H18z" /><path fill="#744da9" d="M31 12h4v17h-4z" /></svg>}
      {name === "azure" && <svg viewBox="0 0 40 40"><path fill="#0078d4" d="M17 4h9L12 36H3z" /><path fill="#50e6ff" d="M26 4 38 36H17l4-8h5l-6-15z" /></svg>}
      {name === "dynamics" && <svg viewBox="0 0 40 40"><path fill="#4a53c7" d="M4 7h14v12H4zm18 0h14v12H22zM4 21h14v12H4z" /><path fill="#7c4dcc" d="M22 21h14v12H22z" /><path fill="#b9bdf4" d="M7 10h8v6H7zm18 0h8v6h-8zM7 24h8v6H7z" /></svg>}
    </span>
  );
}

function SectionHead({ label, title, text, id }: { label: string; title: string; text: string; id?: string }) {
  return (
    <>
      <p className="home-label">{label}</p>
      <h2 className="home-title" id={id}>{title}</h2>
      <p className="home-lead">{text}</p>
    </>
  );
}

function PlantPanel() {
  return (
    <section className="plant-panel" aria-labelledby="plant-title">
      <div className="plant-head"><strong id="plant-title">Plant performance</strong><span>Illustrative data, India, INR</span></div>
      <div className="plant-main">
        <div className="plant-oee">
          <span>Overall equipment effectiveness</span>
          <strong>83.6%</strong>
          <span className="plant-up">↑ 3.2% this month</span>
        </div>
        <figure className="plant-chart">
          <figcaption>Production trend</figcaption>
          <svg viewBox="0 0 360 100" preserveAspectRatio="none" role="img" aria-label="Illustrative production trend rising steadily">
            <defs><linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0b7be8" stopOpacity=".32" /><stop offset="1" stopColor="#0b7be8" stopOpacity="0" /></linearGradient></defs>
            <path d={`${TREND} V100 H0Z`} fill="url(#trend-fill)" />
            <path d={TREND} vectorEffect="non-scaling-stroke" />
          </svg>
        </figure>
      </div>
      <dl className="plant-stats">
        {plantStats.map((stat) => (
          <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd><dd className={stat.improving ? "plant-up" : undefined}>{stat.note}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export default function Home() {
  const [motionPaused, setMotionPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    page.classList.add("home-motion-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    page.querySelectorAll<HTMLElement>(".home-reveal, .home-reveal-item").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="home-page-motion">
      <section className="home-hero home-reveal">
        <FlowCanvas paused={motionPaused} />
        <div className="container home-hero-grid">
          <div className="home-hero-copy home-reveal-item">
            <p className="home-hero-note">Better manufacturing starts with a better question</p>
            <h1>What do you wish you could make better about your manufacturing business?</h1>
            <p className="home-hero-answer">DRUAXIS probably solves it.</p>
            <p className="home-hero-text">We connect manufacturing expertise, financial leadership, and advanced analytics to help you find a practical path to better performance.</p>
            <div className="home-hero-actions">
              <Button to="/contact" className="button-gold">Book a Plant Discovery Session</Button>
              <Button to="/services" variant="secondary" className="button-outline">Explore Our Solutions</Button>
            </div>
          </div>
          <div className="home-reveal-item"><PlantPanel /></div>
        </div>
        <button className="motion-toggle" type="button" aria-label={motionPaused ? "Play background animation" : "Pause background animation"} onClick={() => setMotionPaused(!motionPaused)}>
          {motionPaused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </section>

      <div className="container home-tools-section home-reveal">
        <div className="home-tools-marquee" role="region" aria-label="Data and business tools">
          <div className="home-tools-track">
            {[false, true].map((isDuplicate) => (
              <ul className="home-tools" aria-hidden={isDuplicate || undefined} key={String(isDuplicate)}>
                {techTools.map((tool) => (
                  <li className={isDuplicate ? undefined : "home-reveal-item"} key={tool.name}>
                    <TechLogo name={tool.logo} />{tool.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <section className="home-section home-reveal" aria-labelledby="intelligence-title">
        <div className="container">
          <div className="home-head"><SectionHead id="intelligence-title" label="Connected business intelligence" title="A clearer view of what moves your business." text="Bring operational and financial signals together to make the next decision with confidence." /></div>
          <div className="area-grid">
            {intelligenceAreas.map((area) => (
              <Link to="/services" className="area-card home-reveal-item" key={area.title}>
                <img src={area.image} alt={area.alt} loading="lazy" />
                <small>{area.context}</small>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-advantage home-reveal" aria-labelledby="advantage-title">
        <div className="container advantage-layout">
          <div className="advantage-intro">
            <SectionHead id="advantage-title" label="The DRUAXIS advantage" title="Multi-disciplinary expertise. Real business impact." text="A seasoned team combining manufacturing domain knowledge, financial leadership, MNC-grade analytics, and legal expertise to solve complex business challenges end-to-end." />
          </div>
          <div className="advantage-details">
            <ul className="home-advantage-expertise">
              {expertiseAreas.map(({ title, description, icon: Icon }) => (
                <li className="home-reveal-item" key={title}><Icon size={28} strokeWidth={1.8} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ul>
            <p className="advantage-years"><strong>27+ <span>Years</span></strong><span>of Combined Professional Experience</span></p>
          </div>
        </div>
      </section>

      <section className="home-chain home-reveal" aria-label="How data becomes business impact">
        <div className="container">
          <ol>
            {impactSteps.map((step, index) => (
              <li className="home-reveal-item" key={step.title}><h2>{step.title}</h2><p>{step.text}</p>{index < impactSteps.length - 1 && <ArrowRight size={28} aria-hidden="true" />}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section home-reveal">
        <div className="container split">
          <div className="split-intro">
            <SectionHead label="What we do" title="From complex data to a clearer next step." text="The right insight can change the conversation. We bring the strategy, analysis, and tools to make it useful." />
            <Link to="/services" className="home-link">All services <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ul className="service-list">
            {services.slice(0, 4).map(({ title, short, icon: Icon }) => (
              <li className="home-reveal-item" key={title}>
                <Link to="/services" className="service-row">
                  <span><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{short}</p></div>
                  <ArrowUpRight size={24} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section home-industries home-reveal">
        <div className="container">
          <div className="home-head"><SectionHead label="Who we support" title="Insight for the way your industry works." text="Every sector has its own questions. We bring a flexible, business-first approach to the data challenges behind them." /></div>
          <ul className="industry-list">
            {industries.map(({ name, description, icon: Icon }) => (
              <li className="home-reveal-item" key={name}><Icon size={28} strokeWidth={1.8} aria-hidden="true" /><h3>{name}</h3><p>{description}</p></li>
            ))}
          </ul>
          <p className="home-footnote">These are target industries where our capabilities may be relevant—not a representation of past client engagements.</p>
        </div>
      </section>

      <section className="home-section home-reveal">
        <div className="container">
          <div className="home-head"><SectionHead label="A practical partnership" title="Good work starts with the right question." text="A thoughtful process makes the complex feel manageable—and keeps every analysis connected to a real decision." /></div>
          <ol className="step-list">
            {processSteps.map((step) => <li className="home-reveal-item" key={step.number}><span aria-hidden="true">{Number(step.number)}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="home-section home-cases home-reveal">
        <div className="container">
          <div className="home-head">
            <div><SectionHead label="Possibilities, made practical" title="See what clearer data can unlock." text="Illustrative scenarios show how a focused analytics engagement can bring teams and information together." /></div>
            <Link to="/case-studies" className="home-link">Explore examples <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="scenario-grid">
            {illustrativeCases.slice(0, 2).map((study) => (
              <article className="scenario home-reveal-item" key={study.title}>
                <div className="scenario-meta"><span>{study.sector}</span><span>Illustrative</span></div>
                <h3>{study.title}</h3>
                <p className="scenario-metric">{study.metric}</p>
                <dl>
                  <dt>The question</dt><dd>{study.challenge}</dd>
                  <dt>The approach</dt><dd>{study.approach}</dd>
                  <dt>What it enables</dt><dd>{study.outcome}</dd>
                </dl>
                <small>{study.note}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-why home-reveal">
        <div className="container split">
          <div>
            <h2 className="home-title">Good analytics is not more dashboards. <strong>It's more direction.</strong></h2>
            <p className="home-lead">We connect rigorous thinking with the reality of how your business operates—so insight doesn't stop at a chart.</p>
            <Button to="/about" variant="secondary" className="button-outline">Get to know us</Button>
          </div>
          <ul className="why-list">
            {reasons.map((reason) => <li className="home-reveal-item" key={reason.title}><h3>{reason.title}</h3><p>{reason.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="home-section home-faq home-reveal">
        <div className="container split">
          <div><SectionHead label="Good to know" title="A few questions, answered." text="If you're wondering about something else, let's talk it through." /></div>
          <div><Faq /><Link to="/contact" className="home-link">Still have a question? Get in touch <ArrowRight size={18} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="home-hero home-close home-reveal">
        <FlowCanvas paused={motionPaused} />
        <div className="container home-close-copy">
          <p className="home-label">Your next good decision starts here</p>
          <h2 className="home-title">Let's make your data work harder.</h2>
          <p className="home-lead">Tell us what you're trying to solve. We'll help you find a clear place to start.</p>
          <Button to="/contact" className="button-gold">Book a consultation</Button>
        </div>
      </section>
    </div>
  );
}
