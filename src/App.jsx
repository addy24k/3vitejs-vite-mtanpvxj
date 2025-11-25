import React, { useEffect, useState } from "react";
import {
  PhoneCall,
  Mail,
  Linkedin,
  Zap,
  Trophy,
  Rocket,
  LineChart,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const PersonalPortfolio = () => {
  const [profileOpen, setProfileOpen] = useState(true);
  const [skillsOpen, setSkillsOpen] = useState(true);
  const [experienceOpen, setExperienceOpen] = useState(true);
  const [educationOpen, setEducationOpen] = useState(true);

  useEffect(() => {
    const tailwindScript = document.createElement("script");
    tailwindScript.src = "https://cdn.tailwindcss.com";
    tailwindScript.async = true;
    document.head.appendChild(tailwindScript);

    const style = document.createElement("style");
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

      :root {
        --font-sans: 'Inter', sans-serif;
        --color-primary: #334155; /* slate-700 */
        --color-accent: #2563eb; /* blue-600 */
        --color-background: #f9fafb; /* gray-50 */
        --color-border: #e2e8f0; /* gray-300 */
        --color-text-primary: #1e293b; /* slate-800 */
        --color-text-secondary: #475569; /* slate-600 */
        --color-bubble-bg: white;
        --color-bubble-shadow: rgba(0, 0, 0, 0.05);
      }
      body {
        font-family: var(--font-sans);
        background-color: var(--color-background);
        color: var(--color-text-primary);
        min-height: 100vh;
        margin: 0;
      }
      h1, h2, h3 {
        color: var(--color-primary);
      }
      a {
        color: var(--color-accent);
        transition: color 0.3s ease;
      }
      a:hover {
        color: #1d4ed8;
        text-decoration: underline;
      }
      .skill-tag-minimal {
        background-color: var(--color-bubble-bg);
        color: var(--color-accent);
        font-size: 0.75rem;
        font-weight: 600;
        padding: 0.25rem 0.75rem;
        border-radius: 9999px;
        box-shadow: 0 1px 2px var(--color-bubble-shadow);
        border: 1px solid var(--color-border);
        cursor: pointer;
        transition: background-color 0.3s ease, box-shadow 0.3s ease;
        user-select: none;
      }
      .skill-tag-minimal:hover {
        background-color: var(--color-accent);
        color: white;
        box-shadow: 0 4px 12px var(--color-bubble-shadow);
      }
      .linkedin-icon-hover:hover {
        background-color: #2563eb22;
      }
      header, footer {
        background-color: white;
        border-color: var(--color-border);
        color: var(--color-text-secondary);
        box-shadow: 0 1px 3px var(--color-bubble-shadow);
      }
      footer p {
        color: var(--color-text-secondary);
      }
      .highlight-item-minimal {
        background-color: var(--color-bubble-bg);
        border: 1px solid var(--color-border);
        box-shadow: 0 1px 6px var(--color-bubble-shadow);
        padding: 1rem;
        border-radius: 1rem;
        color: var(--color-text-primary);
        transition: box-shadow 0.3s ease;
      }
      .highlight-item-minimal:hover {
        box-shadow: 0 8px 16px var(--color-bubble-shadow);
      }
      .bubble-card {
        background-color: var(--color-bubble-bg);
        border-radius: 1.5rem;
        box-shadow: 0 2px 12px var(--color-bubble-shadow);
        padding: 1.5rem;
        border: 1px solid var(--color-border);
        transition: box-shadow 0.3s ease;
      }
      .bubble-card:hover {
        box-shadow: 0 8px 20px var(--color-bubble-shadow);
      }
      .dropdown-header {
        cursor: pointer;
        user-select: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .dropdown-icon {
        transition: transform 0.3s ease;
      }
      .rotate-180 {
        transform: rotate(180deg);
      }
      .company-logo {
        width: 48px;
        height: 48px;
        border-radius: 9999px;
        background-color: white;
        border: 1.5px solid var(--color-border);
        padding: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 1px 4px var(--color-bubble-shadow);
      }
      .company-logo img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 9999px;
      }
      @media (max-width: 640px) {
        .flex-row-reverse-sm {
          flex-direction: column !important;
        }
        .company-logo {
          width: 40px;
          height: 40px;
          margin-top: 1rem;
        }
      }
      .text-red-400 {
        color: #fb7185;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(tailwindScript);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div>
      {/* Header & Hero Section */}
      <header className="border-b py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-serif font-extrabold text-primary tracking-tight">
              Adnan Kichlu
            </h1>
            <p className="mt-1 text-lg font-light text-text-secondary max-w-lg">
              Technology Sales Professional | AI, SaaS, & Enterprise Security
            </p>
          </div>
          <div className="text-right text-text-secondary space-y-2 text-sm self-start sm:self-auto">
            <ContactLine icon={<PhoneCall className="w-4 h-4 text-accent mr-2" />} text="+1 (647) 515-2339" href="tel:+16475152339" />
            <ContactLine icon={<Mail className="w-4 h-4 text-accent mr-2" />} text="adnan_ak@outlook.com" href="mailto:adnan_ak@outlook.com" />
            <div className="inline-flex items-center space-x-1 justify-end">
              <a
                href="https://www.linkedin.com/in/akichlu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="company-logo !bg-transparent border-0 p-0 hover:text-accent"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/akichlu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-accent font-semibold"
              >
                akichlu
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Professional Profile */}
      <section id="profile" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeader title="Professional Profile" open={profileOpen} setOpen={setProfileOpen} />
        {profileOpen && (
          <div className="bubble-card">
            <p className="text-text-secondary mb-4 leading-relaxed text-base">
              As an independent contributor for over 10 years, I have played a leading quarterback role for sales of emerging AI and SaaS solutions in the Enterprise Security and Building Technologies space.
            </p>
            <p className="font-semibold text-primary mb-3 text-lg">
              I enjoy the <strong>0-1 phase of growth</strong>, which includes:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Research and prospecting into named end-user accounts.</li>
              <li>Building a strategic pipeline from scratch.</li>
              <li>Nurturing opportunities with complex sales cycles to close.</li>
              <li>Identifying and developing partnerships with resellers, system integrators and technology partners to drive new revenue.</li>
              <li>Consistently testing new strategies to unlock stronger results.</li>
            </ul>
            <p className="italic text-text-secondary mt-6 text-sm">
              My resume is littered with achievements, along with a history of working in fast-paced scale-up roles, collaborating with global teams. My ideal match is an opportunity where I can commit long-term with an authentic team, put in exceptional work, and realize growth in an executive capacity.
            </p>
          </div>
        )}
      </section>

      {/* Core Competencies & Highlights */}
      <section id="skills" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-b border-border">
        <SectionHeader title="Core Expertise & Career Highlights" open={skillsOpen} setOpen={setSkillsOpen} />
        {skillsOpen && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-8">
            {/* Core Competencies */}
            <div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-6 border-b border-border pb-2">
                Core Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="skill-tag-minimal">SaaS Sales</span>
                <span className="skill-tag-minimal">Enterprise Security</span>
                <span className="skill-tag-minimal">AI Solutions</span>
                <span className="skill-tag-minimal">Pipeline Generation (0-1)</span>
                <span className="skill-tag-minimal">Strategic Partnerships</span>
                <span className="skill-tag-minimal">MEDDIC/Negotiation</span>
                <span className="skill-tag-minimal">Account-Based Prospecting</span>
                <span className="skill-tag-minimal">Building Technologies</span>
              </div>
            </div>

            {/* Career Highlights */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6 border-b border-border pb-2">
                Career Highlights
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {careerHighlightsData.map(({ Icon, title, description }, i) => (
                  <div key={i} className="highlight-item-minimal flex flex-col">
                    <h4 className="font-bold flex items-center mb-2 text-accent gap-2">
                      <Icon className="w-5 h-5" /> {title}
                    </h4>
                    <p className="text-text-secondary text-sm">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader title="Professional Experience" open={experienceOpen} setOpen={setExperienceOpen} />
        {experienceOpen && (
          <div className="space-y-8 mt-8">
            {experienceData.map((exp, i) => (
              <ExperienceItem key={i} {...exp} />
            ))}
          </div>
        )}
      </section>

      {/* Education Section */}
      <section id="education" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <SectionHeader title="Education & Certifications" open={educationOpen} setOpen={setEducationOpen} />
  {educationOpen && (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
      {educationData.map(({ icon, title, subtitle }, i) => (
        <EducationItem key={i} icon={icon} title={title} subtitle={subtitle} />
      ))}
    </div>
  )}
</section>

      {/* Footer */}
      <footer className="border-t border-border py-6 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-text-secondary text-sm select-none">
          <p>© 2025 Adnan Kichlu. Portfolio built with Tailwind CSS & Lucide.</p>
        </div>
      </footer>
    </div>
  );
};

const SectionHeader = ({ title, open, setOpen }) => (
  <div
    className="dropdown-header border-b border-border pb-3 mb-6 text-lg font-semibold text-primary select-none cursor-pointer"
    onClick={() => setOpen(!open)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter") setOpen(!open);
    }}
  >
    {title}
    <span className={`dropdown-icon ${open ? "rotate-180" : ""}`}>
      {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
    </span>
  </div>
);

const ContactLine = ({ icon, text, href }) => (
  <a href={href} className="flex items-center hover:text-accent transition-colors">
    {icon}
    <span>{text}</span>
  </a>
);

const ExperienceItem = ({
  timeframe,
  location,
  title,
  company,
  companyLogo,
  description,
  highlights,
  badgeText,
  badgeColor,
  IconWrapper,
  iconColor,
}) => {
  const badgeClasses =
    badgeColor === "amber"
      ? "inline-block bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded mb-4 border border-amber-300 font-medium"
      : "inline-block bg-accent bg-opacity-20 text-accent text-xs px-2 py-1 rounded mb-4 border border-accent font-medium";

  return (
    <div className="bubble-card max-w-xl mx-auto p-6 flex flex-col gap-4">
      {/* Top line: logo, company name bold, timeframe */}
      <div className="flex items-center gap-4">
        <div className="company-logo flex-shrink-0 w-14 h-14 rounded-full bg-bubble-bg border border-border shadow-inner flex items-center justify-center overflow-hidden">
          {IconWrapper ? (
            <IconWrapper />
          ) : (
            <img
              src={companyLogo}
              alt={`${company} Logo`}
              className="max-w-12 max-h-12 object-contain rounded-full"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  company
                )}&background=ffffff&color=ef4444&bold=true&size=128`;
              }}
            />
          )}
        </div>
        <h4 className="font-semibold text-primary flex flex-wrap items-center gap-3 text-lg">
          <span className="truncate font-bold">{company}</span>
          <span className="text-red-400 text-sm whitespace-nowrap italic">
            {timeframe}
            {location ? ` | ${location}` : ""}
          </span>
        </h4>
      </div>

      {/* Job Title */}
      <h5 className="text-accent font-semibold text-lg">{title}</h5>

      {/* Company Description large font */}
      {description && (
        <p className="text-primary font-medium text-base leading-relaxed">{description}</p>
      )}

      {/* Badge if present */}
      {badgeText && <span className={badgeClasses}>{badgeText}</span>}

      {/* Highlights */}
      {highlights && (
        <ul className="list-disc list-inside text-text-secondary space-y-2 text-sm">
          {highlights.map((highlight, idx) => (
            <li key={idx} className="flex items-start">
              <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 mr-2 flex-shrink-0" />
              <span className="flex-1" dangerouslySetInnerHTML={{ __html: highlight }} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const EducationItem = ({ icon, title, subtitle }) => (
  <div className="flex items-center gap-5 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-default">
    <div className="flex-shrink-0 text-accent bg-accent bg-opacity-20 rounded-full p-4">
      {icon}
    </div>
    <div>
      <div className="text-lg font-semibold text-primary">{title}</div>
      <div className="text-sm text-text-secondary mt-1">{subtitle}</div>
    </div>
  </div>
);

const careerHighlightsData = [
  {
    Icon: Zap,
    title: "Poppy (Startup Growth)",
    description:
      "Prospected and closed the first major Canadian logo (Oxford Properties REIT) for the early-stage startup.",
  },
  {
    Icon: Trophy,
    title: "Ainsworth (Top Performance)",
    description: "First recipient of the 'Ring the Bell' award for exceptional performance in 2023.",
  },
  {
    Icon: Rocket,
    title: "Eduro.ai (Techstars Acceptance)",
    description:
      "Closed agreements with new major accounts, leading to their acceptance to the Techstars '2021 accelerator'.",
  },
  {
    Icon: LineChart,
    title: "AnyVision (Pipeline Generation)",
    description:
      "Built a $3.2M pipeline from scratch (targeting a $1M quota) and closed 3 new major enterprise logos in 9 months.",
  },
  {
    Icon: TrendingUp,
    title: "Brivo (ARR Growth)",
    description:
      "Increased net new ARR by 130% in Year 1 and 30% in Year 2, earning Top Ranked Sales Rep distinction.",
  },
  {
    Icon: ShieldCheck,
    title: "Safran Morpho / IDEMIA (Impact)",
    description:
      "Achieved national sales revenue growth of 150% by year end 2013 and was appointed the Privacy by Design Ambassador.",
  },
];

const experienceData = [
  {
    timeframe: "Feb '25 - Nov '25",
    location: "Toronto, CA",
    title: "Director, Building Energy Partnerships",
    company: "Poppy",
    companyLogo: "https://logo.clearbit.com/poppy.com",
    description:
      "Silicon Valley-founded startup transforming building ventilation with unique 'real-time air tracing technology'.",
    highlights: [
      "Prospected and closed the first major Canadian logo (Oxford Properties REIT) in October.",
      "Collaborated directly with founders on Sales and Targeted Customer Acquisition strategies.",
    ],
  },
  {
    timeframe: "Sep '22 - Feb '25",
    location: "Toronto, CA",
    title: "Manager, Business Development",
    company: "Ainsworth Inc. (GDI Group)",
    companyLogo: "https://logo.clearbit.com/ainsworth.com",
    description:
      "Scaled the Integrated Security Systems offering, managing the full sales cycle for deals up to $1.4M. Achieved 110% to quota in Year 2.",
    highlights: [
      "Secured Mt. Sinai Hospital ($1.2M) for Rip/Replace of legacy Access Control systems.",
      "Closed a $1.8M Design-assist project for Maple Villa LTC (Access Control, CCTV, Nurse Call).",
    ],
    badgeText: "First recipient of 'Ring the Bell' award (2023)",
    badgeColor: "amber",
  },
  {
    timeframe: "Jul '20 - May '22",
    location: "Toronto, CA",
    title: "Investor/Advisor - Sales and Business Development",
    company: "Eduro.ai",
    companyLogo: "https://logo.clearbit.com/eduro.ai",
    description: "Early-stage startup building digital infrastructure for manufacturing supply chains.",
    highlights: [
      "Worked closely with the CEO to implement strategies for customer acquisition, sales operations, and product pricing.",
      "Managed the full sales cycle - prospecting to qualifying leads, building the sales funnel, to negotiating and closing deals.",
      "Initiated account-based prospecting campaigns, using tools for lead generation on LinkedIn.",
      "Closed agreements with new major accounts, leading to their acceptance to the Techstars '2021 accelerator.",
    ],
  },
  {
    timeframe: "Mar '19 - Apr '20",
    location: "Canada/Remote",
    title: "Regional Sales Manager",
    company: "AnyVision (Microsoft-backed AI)",
    companyLogo: "https://logo.clearbit.com/oosto.com",
    description: "Advanced facial recognition & video analytics startup.",
    highlights: [
      "Generated $3M+ pipeline (targeting a $1M quota) and closed 3 major enterprise logos in the first 9 months.",
      "Aggressively identified and targeted high value opportunities in healthcare, retail, and casinos.",
    ],
  },
  {
    timeframe: "Dec '16 - Mar '19",
    location: "Eastern Canada",
    title: "Regional Sales Manager",
    company: "Brivo",
    companyLogo: "https://logo.clearbit.com/brivo.com",
    description: "SaaS leader in cloud-based access control and video surveillance.",
    highlights: [
      "Top ranked sales rep. Increased net new ARR by 130% in Year 1 and 30% in Year 2.",
      "Closed the company's first Enterprise deal with a Canadian Crown Corp.",
    ],
  },
  {
    timeframe: "Apr '16 - Nov '16",
    location: "Canada",
    title: "Business Executive, Commercial Segment",
    company: "ADT Security",
    companyLogo: "https://logo.clearbit.com/adt.com",
    description: "Managed channel sales initiatives.",
    highlights: ["Increased channel sales by 102% within the first 12 months."],
  },
  {
    timeframe: "Nov '10 - Feb '16",
    location: "Canada / MEA",
    title: "Canadian Sales Manager / Regional Account Rep (MEA)",
    company: "Safran Morpho / IDEMIA (Two roles)",
    companyLogo: "https://logo.clearbit.com/idemia.com",
    highlights: [
      "Led sales with critical public sector accounts (like CATSA) to successfully increase national sales revenue (approx.) by 100% in the first 6 months and an overall growth of 150% by year end 2013.",
      "Appointed as the Privacy by Design Ambassador by the Ontario Privacy Commissioner.",
      "Responsible for a 200% increase in revenues in the assigned part of the territory.",
      "Successfully surpassed the regional sales target of $2.7M for 2011.",
      "Increased sales of biometric security products in Africa by 200% over the previous year.",
      "Maintained a healthy pipeline of $4M in opportunities through Salesforce CRM.",
    ],
  },
];

const educationData = [
  {
    icon: <GraduationCap />,
    title: "Negotiation Mastery",
    subtitle: "Harvard Business School Online (Oct 2021)",
  },
  {
    icon: <Award />,
    title: "AWS Cloud Practitioner Certification",
    subtitle: "Amazon Web Services (Jul 2020)",
  },
  {
    icon: <Briefcase />,
    title: "MEDDIC Sales Training",
    subtitle: "(Nov 2019)",
  },
  {
    icon: <BookOpen />,
    title: "Bachelor's Degree, Marketing",
    subtitle: "(Jun 2007)",
  },
];

export default PersonalPortfolio;
