import type { LucideIcon } from "lucide-react";
import {
  Activity, BarChart3, BriefcaseBusiness, Building2, ChartNoAxesCombined,
  Database, HeartPulse, Lightbulb, LineChart, Package, ShoppingBag,
  Truck, GraduationCap, Cloud,
} from "lucide-react";

export type Service = {
  title: string;
  short: string;
  value: string;
  deliverables: string[];
  technologies: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Data Analytics & Statistical Analysis",
    short: "Find the signal in your data and understand what is really driving performance.",
    value: "Make decisions grounded in evidence, not instinct alone.",
    deliverables: ["Exploratory data analysis", "Forecasts and statistical models", "Decision-ready recommendations"],
    technologies: ["Python", "SQL", "R", "Jupyter"],
    icon: ChartNoAxesCombined,
  },
  {
    title: "Business Intelligence & Power BI",
    short: "Give every team a clear, trusted view of the numbers that matter.",
    value: "Replace fragmented reporting with one shared picture of performance.",
    deliverables: ["Power BI dashboards", "KPI frameworks", "Self-service reporting"],
    technologies: ["Power BI", "Tableau", "Looker", "SQL"],
    icon: BarChart3,
  },
  {
    title: "Data Engineering & ETL Pipelines",
    short: "Build dependable foundations that bring your data together and keep it flowing.",
    value: "Spend less time reconciling spreadsheets and more time acting on insight.",
    deliverables: ["Warehouse design", "Automated pipelines", "Data quality checks"],
    technologies: ["Azure", "AWS", "dbt", "Airflow"],
    icon: Database,
  },
  {
    title: "Market & Customer Intelligence",
    short: "Understand customer needs, market shifts, and the moments that shape loyalty.",
    value: "Find opportunities to serve customers better and grow with confidence.",
    deliverables: ["Segmentation analysis", "Customer journey insights", "Market sizing"],
    technologies: ["SQL", "Python", "CRM data", "Survey data"],
    icon: Activity,
  },
  {
    title: "Sales & Revenue Analytics",
    short: "Bring focus to pipeline health, conversion, retention, and revenue performance.",
    value: "Help teams prioritize the activities most likely to move revenue forward.",
    deliverables: ["Sales performance reporting", "Pipeline analysis", "Retention cohorts"],
    technologies: ["Salesforce", "HubSpot", "Power BI", "SQL"],
    icon: LineChart,
  },
  {
    title: "Financial & Operational Reporting",
    short: "Connect operational activity to the financial outcomes behind it.",
    value: "Improve visibility into costs, capacity, margins, and service levels.",
    deliverables: ["Management reporting", "Variance analysis", "Operational scorecards"],
    technologies: ["Excel", "Power BI", "ERP data", "SQL"],
    icon: BriefcaseBusiness,
  },
  {
    title: "Predictive Analytics & Machine Learning",
    short: "Use historical patterns to explore what may happen next—and why.",
    value: "Plan proactively with transparent models built around real decisions.",
    deliverables: ["Forecasting models", "Model evaluation", "Deployment guidance"],
    technologies: ["Python", "scikit-learn", "Azure ML", "Jupyter"],
    icon: Activity,
  },
  {
    title: "Data Strategy & Consulting",
    short: "Turn business priorities into a practical roadmap for better use of data.",
    value: "Invest in the right capabilities, in the right order, with clear ownership.",
    deliverables: ["Data maturity assessment", "Roadmap and governance", "Architecture guidance"],
    technologies: ["Cloud platforms", "Data catalogues", "BI ecosystems"],
    icon: Lightbulb,
  },
];

export const industries: { name: string; description: string; icon: LucideIcon }[] = [
  { name: "Retail & e-commerce", description: "Merchandising, customer behavior, and inventory visibility.", icon: ShoppingBag },
  { name: "Financial services", description: "Clearer risk, performance, and customer reporting.", icon: Building2 },
  { name: "Healthcare", description: "Operational insight that supports better-informed planning.", icon: HeartPulse },
  { name: "Manufacturing", description: "Production, quality, and supply chain performance.", icon: Package },
  { name: "Logistics", description: "Fleet, delivery, and capacity analytics.", icon: Truck },
  { name: "Education", description: "Learner engagement, outcomes, and resource planning.", icon: GraduationCap },
  { name: "SaaS", description: "Product usage, recurring revenue, and retention metrics.", icon: Cloud },
  { name: "Professional services", description: "Project health, utilization, and profitable growth.", icon: BriefcaseBusiness },
];

export const illustrativeCases = [
  {
    sector: "Retail & e-commerce",
    title: "A clearer view of what moves the basket",
    challenge: "Sales, promotion, and inventory data lived in separate reports.",
    approach: "An illustrative unified dashboard connected weekly sales, product, and stock indicators.",
    outcome: "One decision-ready view for merchandising and inventory conversations.",
    metric: "3 data sources",
    note: "Illustrative example · not a client engagement or verified business result",
  },
  {
    sector: "SaaS",
    title: "Making retention signals easier to see",
    challenge: "Teams lacked a consistent way to discuss engagement and renewal health.",
    approach: "An illustrative cohort view connected account activity with renewal timelines.",
    outcome: "A shared framework for prioritizing customer-success conversations.",
    metric: "4 core signals",
    note: "Illustrative example · not a client engagement or verified business result",
  },
  {
    sector: "Manufacturing",
    title: "Bringing operational measures together",
    challenge: "Leaders had to reconcile multiple spreadsheets before reviewing operations.",
    approach: "An illustrative reporting model aligned production, downtime, and quality measures.",
    outcome: "A more consistent starting point for operational reviews.",
    metric: "1 shared view",
    note: "Illustrative example · not a client engagement or verified business result",
  },
];

export const faqs = [
  { question: "What kinds of organizations do you work with?", answer: "We are designed to support organizations that want to make better use of their data, from growing teams to established enterprises. Our industry list describes areas we can support, not a claim of past client experience." },
  { question: "Do we need a data warehouse to get started?", answer: "No. We begin with your goals and existing data. Depending on the opportunity, the first step might be a focused analysis, a reporting improvement, or a longer-term data foundation." },
  { question: "Which tools and platforms do you work with?", answer: "Our approach is tool-aware rather than tool-led. We commonly work with SQL, Power BI, Tableau, Python, and modern cloud data platforms, and recommend choices that fit your team's environment." },
  { question: "How does an engagement typically begin?", answer: "A first conversation is about your goals, current challenges, and what a useful outcome would look like. From there, we can agree a focused discovery or a practical scope together." },
  { question: "Is the information on this website based on client results?", answer: "No case study metrics or client outcomes are claimed here. Any example labeled illustrative is fictional and provided only to demonstrate the kind of work that may be useful." },
];

export const processSteps = [
  { number: "01", title: "Discover", text: "Align on your goals, questions, stakeholders, and available data." },
  { number: "02", title: "Analyze", text: "Explore the evidence, validate assumptions, and identify what matters." },
  { number: "03", title: "Visualize", text: "Make the insight understandable, useful, and easy to act on." },
  { number: "04", title: "Optimize", text: "Learn from use, refine the approach, and build momentum over time." },
];
