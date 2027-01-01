import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { CaseCards, CheckList, ContactBand, IndustriesGrid, PageHero, Process, Reveal } from "../components/sections";
import { Button, Card, Eyebrow, SectionTitle } from "../components/ui";
import { services } from "../data";

export function About() {
  return <>
    <PageHero eyebrow="ABOUT DRUAXIS" title="Insight is only valuable when it moves you forward." description="We believe the best analytics work starts with curiosity, earns trust through rigor, and ends in a decision someone can act on." imageSrc="/financial-intelligence.jpg" imageAlt="Illustrative business analytics dashboard displayed on a laptop" visualLabel="Business context behind every insight" />
    <section className="section"><div className="container about-intro"><div><Eyebrow>OUR POINT OF VIEW</Eyebrow><h2>Data is everywhere.<br /><em>Clarity takes intention.</em></h2></div><div><p>DRUAXIS is a data analytics and business intelligence consultancy built around a simple idea: better decisions begin when complex information becomes clear, relevant, and connected to the work people do every day.</p><p>We bring together analytical thinking, practical technology, and business context to help teams ask stronger questions, build confidence in their numbers, and focus on what comes next.</p><p>We are careful not to promise outcomes before we understand the challenge. Every engagement begins with listening.</p></div></div></section>
    <section className="section values-section"><div className="container"><SectionTitle eyebrow="HOW WE THINK" title="A grounded approach to a data-rich world." body="Our principles shape how we explore, explain, and put insight to work." centered /><div className="values-grid">{[["Curiosity", "Ask better questions before reaching for familiar answers."], ["Rigor", "Be transparent about sources, assumptions, and limitations."], ["Relevance", "Keep analysis connected to a decision that matters."], ["Partnership", "Make the work collaborative, understandable, and useful."]].map(([title, text], i) => <Reveal key={title}><Card className="value-card"><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></Card></Reveal>)}</div></div></section>
    <section className="section"><div className="container process-section-inner"><SectionTitle eyebrow="HOW WE WORK" title="Small steps. Shared understanding." body="A clear, collaborative process helps turn a broad question into a useful outcome." /><Process /></div></section>
    <ContactBand />
  </>;
}

export function Workflow() {
  const outcomes = [
    ["Clear scope", "Agree on the decision, success criteria, and practical constraints before analysis begins."],
    ["Trusted inputs", "Trace important measures to their sources and make assumptions visible."],
    ["Useful outputs", "Shape the findings around the people and decisions they need to support."],
    ["Shared handoff", "Leave your team with clear documentation, context, and next steps."],
  ];

  return <>
    <PageHero eyebrow="OUR WORKFLOW" title="A clear path from business question to useful action." description="We work in focused, collaborative steps—so every analysis stays connected to a real decision and the people who will use it." imageSrc="/inventory-intelligence.jpg" imageAlt="Warehouse storage and inventory operations" visualLabel="From connected operations to clear next steps" />
    <section className="section workflow-process" id="process">
      <div className="container process-section-inner">
        <SectionTitle eyebrow="FOUR PRACTICAL STEPS" title="Make the complex feel manageable." body="We align on the question, understand the data, build the insight, and help your team use it." />
        <Process />
      </div>
    </section>
    <section className="section values-section">
      <div className="container">
        <SectionTitle eyebrow="WHAT TO EXPECT" title="A thoughtful process, from the first conversation." body="Clear communication and useful context at every step—without unnecessary complexity." centered />
        <div className="values-grid workflow-outcomes">{outcomes.map(([title, text], index) => <Reveal key={title}><Card className="value-card"><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></Card></Reveal>)}</div>
      </div>
    </section>
    <ContactBand />
  </>;
}

export function Services() {
  return <>
    <PageHero eyebrow="OUR SERVICES" title="A clearer way to put your data to work." description="From a first analysis to a modern data foundation, we connect the right expertise to the question your business needs to answer." imageSrc="/production-intelligence.jpg" imageAlt="Automated vehicle assembly line in a manufacturing facility" visualLabel="Turn shop-floor signals into useful insight" />
    <section className="section"><div className="container"><SectionTitle eyebrow="CAPABILITIES" title="The right work, for the right question." body="Each engagement is shaped around your goals, existing tools, and the people who will use the result." /><div className="services-grid services-grid-full">{services.map((service, index) => { const Icon = service.icon; return <Reveal key={service.title}><Card className="service-detail-card"><div className="service-detail-head"><span className="service-icon"><Icon size={20} /></span><span className="service-index">0{index + 1}</span></div><h3>{service.title}</h3><p>{service.short}</p><div className="service-value"><strong>Business value</strong><span>{service.value}</span></div><div className="service-lists"><div><strong>Typical deliverables</strong><CheckList items={service.deliverables} /></div><div><strong>Relevant technologies</strong><div className="tech-tags">{service.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div></div><Link to="/contact" className="card-link">Discuss this service <ArrowRight size={15} /></Link></Card></Reveal>})}</div></div></section>
    <ContactBand />
  </>;
}

export function Industries() {
  return <>
    <PageHero eyebrow="INDUSTRIES" title="Your context matters as much as your data." description="We apply a flexible, business-first analytics approach to the questions organizations face across a range of sectors." visualLabel="Analytics shaped around your operating context" />
    <section className="section"><div className="container"><SectionTitle eyebrow="AREAS OF FOCUS" title="Different industries. A shared need for clarity." body="The industries below represent areas where our capabilities may be relevant. They are target sectors, not claimed client experience." /><IndustriesGrid /><div className="industry-disclaimer">We do not claim prior experience or client results in these sectors. Each potential engagement begins with an honest conversation about fit, context, and capabilities.</div></div></section>
    <ContactBand />
  </>;
}

export function CaseStudies() {
  return <>
    <PageHero eyebrow="ILLUSTRATIVE CASE STUDIES" title="A practical picture of what's possible." description="These fictional scenarios are examples of the questions and approaches that analytics work can support. They are not client engagements, testimonials, or verified business results." visualLabel="Illustrative examples, clearly identified" />
    <section className="section"><div className="container"><div className="illustrative-banner"><span>DEMO CONTENT</span><p>Every scenario on this page is illustrative. Metrics are descriptive examples, not measured outcomes.</p></div><CaseCards /></div></section>
    <ContactBand />
  </>;
}

const articles = [
  { category: "DATA STRATEGY", date: "A practical guide", title: "Start with the decision, not the dashboard", summary: "A useful analytics brief begins with the action someone needs to take. Here are a few questions to make that first conversation more focused.", read: "4 min read" },
  { category: "BUSINESS INTELLIGENCE", date: "Principles to consider", title: "What makes a KPI genuinely useful?", summary: "A metric is most valuable when teams understand its definition, context, and connection to a decision—not just the number itself.", read: "5 min read" },
  { category: "DATA FOUNDATIONS", date: "A thoughtful checklist", title: "A clearer start to your data quality conversation", summary: "Before selecting tools, map where critical information comes from and what confidence your team needs to act.", read: "3 min read" },
];

export function Insights() {
  return <>
    <PageHero eyebrow="INSIGHTS" title="A little more clarity for the questions that matter." description="Practical perspectives on analytics, business intelligence, and building a more thoughtful relationship with your data." visualLabel="Ideas that connect analysis to action" />
    <section className="section"><div className="container"><SectionTitle eyebrow="IDEAS TO TAKE WITH YOU" title="Useful thinking, without the noise." body="Short, practical editorial pieces to help your team ask better questions about data." /><div className="insights-grid">{articles.map((article, i) => <Reveal key={article.title}><Card className="article-card"><div className={`article-art art-${i + 1}`}><span>{article.category.replace(/ /g, " · ")}</span><div className="art-lines"><i /><i /><i /></div></div><div className="article-content"><div className="article-meta"><span>{article.category}</span><span>{article.read}</span></div><p className="article-date">{article.date}</p><h3>{article.title}</h3><p>{article.summary}</p><Link className="card-link" to="/contact">Discuss this idea <ArrowRight size={15} /></Link></div></Card></Reveal>)}</div></div></section>
    <section className="section newsletter-section"><div className="container newsletter-inner"><div><Eyebrow>NO HYPE. JUST USEFUL PERSPECTIVES.</Eyebrow><h2>Good questions are worth sharing.</h2><p>Have a topic you'd like us to explore? Let us know what your team is thinking about.</p></div><Button to="/contact" variant="secondary">Suggest a topic <ArrowRight size={16} /></Button></div></section>
    <ContactBand />
  </>;
}

type FormValues = { name: string; email: string; company: string; message: string; consent: boolean };
const initialValues: FormValues = { name: "", email: "", company: "", message: "", consent: false };

export function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (values.message.trim().length < 20) next.message = "Please share a little more (at least 20 characters).";
    if (!values.consent) next.consent = "Please confirm we may use these details to respond.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = encodeURIComponent(`Consultation request from ${values.name.trim()}`);
    const body = encodeURIComponent(`Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nCompany: ${values.company.trim() || "Not provided"}\n\n${values.message.trim()}`);
    window.location.href = `mailto:hello@druaxis.com?subject=${subject}&body=${body}`;
    setStatus("success");
  }

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
    setStatus("idle");
  }

  return <>
    <PageHero eyebrow="CONTACT DRUAXIS" title="Let's start with what you need to solve." description="Tell us a little about the question behind your data. We'll take it from there—with a thoughtful first conversation, not a hard sell." visualLabel="Start with a thoughtful conversation" visualIcon={Mail} />
    <section className="section contact-page"><div className="container contact-layout">
      <div className="contact-aside"><Eyebrow>A GOOD PLACE TO BEGIN</Eyebrow><h2>Tell us what<br /><em>you're thinking.</em></h2><p>Whether you're exploring a new idea or trying to make sense of existing reports, we're happy to talk it through.</p><div className="contact-detail"><span><Mail size={18} /></span><div><small>EMAIL</small><a href="mailto:hello@druaxis.com">hello@druaxis.com</a></div></div><div className="contact-detail"><span><Phone size={18} /></span><div><small>FIRST CONVERSATION</small><p>By appointment</p></div></div><div className="contact-detail"><span><MapPin size={18} /></span><div><small>WORKING STYLE</small><p>Remote and collaborative</p></div></div><div className="contact-aside-note"><span />No obligation. Just a clear first conversation.</div></div>
      <Card className="contact-form-card">
        <h2>Start a conversation</h2><p>Fields marked with <span className="required">*</span> are required.</p>
        {status === "success" && <div className="form-success" role="status"><CheckCircle2 size={19} /><span>Your email app should open with a draft addressed to DRUAXIS. If it didn't, write to <a href="mailto:hello@druaxis.com">hello@druaxis.com</a>.</span></div>}
        <form onSubmit={submit} noValidate>
          <div className="form-row"><label htmlFor="contact-name">Your name <span>*</span><input id="contact-name" name="name" autoComplete="name" value={values.name} onChange={(e) => update("name", e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder="Jane Smith" />{errors.name && <small id="name-error" className="field-error">{errors.name}</small>}</label><label htmlFor="contact-email">Work email <span>*</span><input id="contact-email" name="email" type="email" autoComplete="email" value={values.email} onChange={(e) => update("email", e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} placeholder="jane@company.com" />{errors.email && <small id="email-error" className="field-error">{errors.email}</small>}</label></div>
          <label htmlFor="contact-company">Company <span className="optional">(optional)</span><input id="contact-company" name="company" autoComplete="organization" value={values.company} onChange={(e) => update("company", e.target.value)} placeholder="Your organization" /></label>
          <label htmlFor="contact-message">What would you like to explore? <span>*</span><textarea id="contact-message" name="message" rows={4} value={values.message} onChange={(e) => update("message", e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} placeholder="Share a little about the decision, challenge, or opportunity on your mind..." />{errors.message && <small id="message-error" className="field-error">{errors.message}</small>}</label>
          <label className="consent-label"><input type="checkbox" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} /><span>It's okay for DRUAXIS to use these details to respond to my inquiry. <Link to="/privacy">Privacy policy</Link>.</span></label>{errors.consent && <small id="consent-error" className="field-error consent-error">{errors.consent}</small>}
          <button className="button button-primary form-submit" type="submit">Prepare email <Send size={16} /></button>
          <p className="form-privacy">Your message is prepared in your email app; this site does not store or transmit form submissions.</p>
        </form>
      </Card>
    </div></section>
  </>;
}

export function Privacy() {
  return <>
    <PageHero eyebrow="PRIVACY" title="Your information deserves care." description="A plain-language overview of how this website handles information and what to expect when you get in touch." visualLabel="Clear information. Thoughtful handling." visualIcon={CheckCircle2} />
    <section className="section legal-section"><div className="container legal-content"><p className="legal-updated">Last updated: October 2026</p><p>This draft privacy notice describes the current behavior of the DRUAXIS website. It should be reviewed and adapted to the organization's actual operating location, legal obligations, analytics configuration, and contact process before publication.</p><h2>Information you choose to provide</h2><p>The contact form validates your entries in your browser and prepares an email addressed to hello@druaxis.com using your device's email application. The website itself does not submit or store that message. Your email provider may process it under its own privacy terms.</p><h2>Website usage, fonts, and cookies</h2><p>This starter website does not intentionally set advertising or analytics cookies. It requests font files from Google Fonts; Google may receive technical information such as your IP address when delivering them, subject to Google's own privacy terms. Hosting infrastructure may also process basic technical information such as request logs; consult your hosting provider's privacy documentation for details.</p><h2>How information may be used</h2><p>If you contact DRUAXIS by email, the information you provide may be used to respond to your inquiry and manage follow-up. Do not include sensitive personal, health, financial, or confidential information in an initial inquiry.</p><h2>Your choices and questions</h2><p>For questions about an inquiry or a request concerning your personal information, email <a href="mailto:hello@druaxis.com">hello@druaxis.com</a>. The applicable rights and response process depend on your location and the organization's legal obligations.</p><h2>Updates to this notice</h2><p>This notice may be updated as the website or business practices change. The date above indicates when this draft was last reviewed.</p><div className="legal-review-note">Before going live, replace this draft with a privacy notice reviewed for your jurisdiction and actual data practices.</div></div></section>
  </>;
}

export function Terms() {
  return <>
    <PageHero eyebrow="TERMS & CONDITIONS" title="A few important things to know." description="These draft website terms explain the intended informational nature of the content and should be reviewed before commercial launch." visualLabel="Transparent terms for this website" visualIcon={CheckCircle2} />
    <section className="section legal-section"><div className="container legal-content"><p className="legal-updated">Last updated: October 2026</p><p>This draft is provided as a starting point, not legal advice. Have qualified counsel review and adapt it to the business, governing law, and services actually offered.</p><h2>Website information</h2><p>Content on this website is for general informational purposes. It does not constitute professional, financial, legal, or technical advice, and does not create a consulting relationship.</p><h2>Illustrative examples</h2><p>Scenarios identified as illustrative are fictional demonstrations only. They are not client engagements, independently verified results, guarantees, or representations of previous performance.</p><h2>Services and engagements</h2><p>Any consulting services, scope, fees, deliverables, timing, confidentiality, and responsibilities must be agreed separately in a written agreement. Nothing on this website is an offer to provide a particular service.</p><h2>Intellectual property</h2><p>Unless stated otherwise, original website content and design are intended for DRUAXIS. You may not reproduce or commercially reuse content without permission. Third-party names and marks belong to their respective owners.</p><h2>External links and availability</h2><p>This website may link to third-party services for convenience. DRUAXIS does not control their content or availability. The site is provided on an informational basis and may be changed or unavailable from time to time.</p><h2>Questions</h2><p>Questions about these draft terms may be sent to <a href="mailto:hello@druaxis.com">hello@druaxis.com</a>.</p><div className="legal-review-note">Have these terms reviewed for your jurisdiction and actual business arrangements before launch.</div></div></section>
  </>;
}
