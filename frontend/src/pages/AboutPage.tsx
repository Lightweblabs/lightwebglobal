
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Coins,
  Laptop,
  Users,
  Globe2,
  Target,
  Eye,
  ShieldCheck,
  Lightbulb,
  Award,
  Handshake,
  ClipboardCheck,
  Sparkles,
  Leaf,
  GraduationCap,
  Sprout,
  Network,
  Landmark,
} from "lucide-react";

const divisions = [
  {
    number: "01",
    title: "Real Estate & Estate Development",
    tagline: "Building Opportunities. Creating Value. Developing Spaces.",
    description:
      "Our Real Estate division focuses on property opportunities, land acquisition and marketing, estate development, property management, and strategic real estate partnerships.",
    details:
      "We seek to connect individuals, investors, property owners, developers, and partners through organized property initiatives. Our interests extend to innovative approaches to estate development and emerging construction technologies.",
    items: [
      "Land and property opportunities",
      "Estate development initiatives",
      "Real estate marketing",
      "Property and estate management",
      "Strategic development partnerships",
      "Innovative construction solutions",
    ],
    icon: Building2,
  },
  {
    number: "02",
    title: "Finance",
    tagline: "Connecting Resources. Empowering Participation. Developing Financial Opportunities.",
    description:
      "Our Finance division focuses on financial initiatives, investment-related projects, financial education, and strategic financial development.",
    details:
      "We believe financial understanding and responsible participation are important foundations for sustainable economic growth. Our activities include financial education, training and certification initiatives, and educational engagement with financial instruments such as shares, bonds, and treasury securities.",
    items: [
      "Financial education and training",
      "Investment-related projects",
      "Financial development initiatives",
      "Educational engagement with financial instruments",
    ],
    icon: Coins,
  },
  {
    number: "03",
    title: "Technology",
    tagline: "Innovating Solutions. Connecting Possibilities. Building the Future.",
    description:
      "Our Technology division focuses on digital solutions, technology education, software development, and technological services for businesses and individuals.",
    details:
      "We recognize technology as a major instrument for organizational growth, innovation, and global connectivity.",
    items: [
      "Website design and development",
      "Digital platforms and applications",
      "Business technology solutions",
      "Digital transformation",
      "Technology learning and educational resources",
      "UI/UX design and digital product development",
      "Technology agency services",
    ],
    icon: Laptop,
  },
];

const financialInitiatives = [
  {
    acronym: "LIGAP",
    name: "Lightweb Global Agricultural Port",
    description:
      "LIGAP is an agricultural-financial initiative focused on connecting agricultural production with structured financial participation.",
    projects: [
      "LIGAP Palm",
      "LIGAP Rice Production",
      "More in the future",
    ],
    icon: Sprout,
  },
  {
    acronym: "LIGCN",
    name: "Power House",
    description:
      "LIGCN Power House is a financial initiative within Lightweb Global associated with cryptocurrency and digital financial activities. It represents part of our interest in emerging financial technologies and digital asset ecosystems.",
    icon: Coins,
  },
  {
    acronym: "KFN",
    name: "Kingdom Finance Network",
    description:
      "KFN is a Network of Financial persons founded and led by the President Victor Zion O. Oluwatuyise. It is a sustained internal financial network associated with Lightweb Global, bringing together officials and lead representatives for financial discussions, coordination, project-related engagement, and financial development globally, with a global impact vision.",
    extra:
      "It is the body in which SFA — SION FINANCE ACADEMY is founded, a financial institution and academy to teach, train, and equip people with financial insight, practical knowledge, and professional skills required to build and develop finance and systems.",
    icon: Network,
  },
];

const coreValues = [
  {
    title: "Integrity",
    description:
      "We believe trust is the foundation of every meaningful business relationship. We value honesty, transparency, and responsible conduct.",
    icon: ShieldCheck,
  },
  {
    title: "Innovation",
    description:
      "We embrace creative thinking, technology, and progressive approaches to solving problems.",
    icon: Lightbulb,
  },
  {
    title: "Excellence",
    description:
      "We pursue quality, professionalism, continuous improvement, and responsible execution.",
    icon: Award,
  },
  {
    title: "Collaboration",
    description:
      "We believe meaningful achievements are strengthened through partnerships, teamwork, and shared knowledge.",
    icon: Handshake,
  },
  {
    title: "Accountability",
    description:
      "We value responsibility, proper documentation, and ownership of decisions and actions.",
    icon: ClipboardCheck,
  },
  {
    title: "Opportunity",
    description:
      "We seek to create pathways for individuals, businesses, investors, and partners to participate in meaningful initiatives.",
    icon: Sparkles,
  },
  {
    title: "Sustainability",
    description:
      "We recognize the importance of building initiatives with long-term relevance and responsible development in mind.",
    icon: Leaf,
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-container about-hero__inner">
          <span className="about-eyebrow">
            GET TO KNOW US
          </span>

          <h1>
            About <span>Lightweb Global</span>
          </h1>

          <p className="about-hero__tagline">
            People <span>•</span> Technology <span>•</span> Prosperity
          </p>

          <p className="about-hero__description">
            Connecting people, resources, expertise, investments, and
            innovation to create meaningful opportunities and sustainable
            prosperity.
          </p>

          <div className="about-hero__actions">
            <a href="#who-we-are" className="about-btn about-btn--gold">
              Discover Our Story <ArrowRight size={17} />
            </a>
            <Link to="/community" className="about-btn about-btn--outline">
              Explore Our Community
            </Link>
          </div>

          <div className="about-hero__bottom">
            <span>INNOVATION</span>
            <span>DEVELOPMENT</span>
            <span>GLOBAL IMPACT</span>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-section" id="who-we-are">
        <div className="about-container about-intro">
          <div className="about-section-heading">
            <span className="about-eyebrow">OUR IDENTITY</span>
            <h2>Who We Are</h2>
            <span className="about-heading-line" />
          </div>

          <div className="about-intro__content">
            <p className="about-lead">
              Lightweb Global is an innovative, solution-driven enterprise
              operating across three interconnected business divisions:
              <strong> Real Estate, Finance, and Technology.</strong>
            </p>

            <p>
              We are built on the vision received and divinely given with the
              understanding that sustainable development requires more than
              one industry working independently.
            </p>

            <p className="about-faith-statement">
              In God we Dwell.
            </p>

            <div className="about-pillars">
              <div>
                <Building2 size={25} />
                <h3>Real Estate</h3>
                <p>Creates tangible assets and opportunities.</p>
              </div>
              <div>
                <Coins size={25} />
                <h3>Finance</h3>
                <p>Enables development and participation.</p>
              </div>
              <div>
                <Laptop size={25} />
                <h3>Technology</h3>
                <p>Creates possibilities and connects ideas.</p>
              </div>
            </div>

            <p>
              By bringing these three industries together, Lightweb Global
              seeks to establish an integrated ecosystem that connects people,
              resources, expertise, investments, and innovation.
            </p>

            <p>
              We are committed to developing solutions, building strategic
              partnerships, and creating opportunities that contribute to
              economic participation, business development, and sustainable
              prosperity.
            </p>

            <div className="about-inline-quote">
              <span>OUR PHILOSOPHY IS SIMPLE</span>
              <h3>Together We Build. We Grow. We Impact.</h3>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS DIVISIONS */}
      <section className="about-section about-section--soft" id="divisions">
        <div className="about-container">
          <div className="about-section-heading about-section-heading--center">
            <span className="about-eyebrow">WHAT WE DO</span>
            <h2>Our Three Business Divisions</h2>
            <p>
              Three interconnected industries working together to create
              opportunities and sustainable development.
            </p>
            <span className="about-heading-line" />
          </div>

          <div className="about-division-grid">
            {divisions.map((division) => {
              const Icon = division.icon;

              return (
                <article className="about-division-card" key={division.number}>
                  <div className="about-division-card__top">
                    <span>{division.number}</span>
                    <Icon size={30} />
                  </div>

                  <h3>{division.title}</h3>
                  <h4>{division.tagline}</h4>

                  <p>{division.description}</p>
                  <p>{division.details}</p>

                  <div className="about-division-card__focus">
                    <strong>Our focus includes:</strong>
                    <ul>
                      {division.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* FINANCIAL INITIATIVES */}
          <div className="about-finance">
            <div className="about-finance__heading">
              <span className="about-eyebrow">WITHIN OUR FINANCE DIVISION</span>
              <h3>Specialized Financial Initiatives</h3>
              <p>
                Our Finance division also accommodates specialized initiatives
                within the wider Lightweb Global ecosystem.
              </p>
            </div>

            <div className="about-finance-grid">
              {financialInitiatives.map((initiative) => {
                const Icon = initiative.icon;

                return (
                  <article className="about-finance-card" key={initiative.acronym}>
                    <div className="about-finance-card__icon">
                      <Icon size={24} />
                    </div>

                    <span className="about-finance-card__acronym">
                      {initiative.acronym}
                    </span>

                    <h4>{initiative.name}</h4>
                    <p>{initiative.description}</p>

                    {initiative.projects && (
                      <div className="about-finance-card__projects">
                        <strong>Project interests include:</strong>
                        <ul>
                          {initiative.projects.map((project) => (
                            <li key={project}>{project}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {initiative.extra && (
                      <p className="about-finance-card__extra">
                        {initiative.extra}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="about-sfa">
              <GraduationCap size={25} />
              <div>
                <strong>SFA — SION FINANCE ACADEMY</strong>
                <p>
                  A financial institution and academy founded within KFN,
                  focused on financial insight, practical knowledge, training,
                  and professional skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY EDUCATION */}
      <section className="about-section">
        <div className="about-container about-tech">
          <div className="about-tech__content">
            <span className="about-eyebrow">OUR TECHNOLOGY ECOSYSTEM</span>
            <h2>Technology for a Connected World</h2>

            <p>
              We also support technology education through an expanding
              collection of learning resources and digital learning
              initiatives. We partner with companies globally as tech agency
              partners, building and sustaining tech systems for developments.
            </p>

            <p>
              Our objective is to make technology more accessible while
              helping individuals and organizations participate in an
              increasingly digital world.
            </p>

            <a
              href="https://lightwebiansclass.com"
              target="_blank"
              rel="noopener noreferrer"
              className="about-text-link"
            >
              Visit lightwebiansclass.com <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-tech__visual">
            <div className="about-tech__icon">
              <Laptop size={54} />
            </div>
            <span>LIGHTWEB LABS</span>
            <h3>Ideas into Digital Solutions.</h3>
            <p>Technology. Education. Innovation.</p>
          </div>
        </div>
      </section>

      {/* INTEGRATED ECOSYSTEM */}
      <section className="about-section about-section--dark">
        <div className="about-container">
          <div className="about-section-heading about-section-heading--center about-section-heading--light">
            <span className="about-eyebrow">HOW WE CONNECT</span>
            <h2>Our Integrated Ecosystem</h2>
            <p>
              What distinguishes Lightweb Global is the relationship between
              its three divisions.
            </p>
            <span className="about-heading-line" />
          </div>

          <p className="about-ecosystem-intro">
            We do not view Real Estate, Finance, and Technology as isolated
            operations. We see them as interconnected drivers of development.
          </p>

          <div className="about-ecosystem-grid">
            <div>
              <Laptop size={32} />
              <h3>Technology</h3>
              <p>
                Provides the digital infrastructure and innovation.
              </p>
            </div>

            <div>
              <Coins size={32} />
              <h3>Finance</h3>
              <p>
                Provides financial knowledge, initiatives, and
                resource-development opportunities.
              </p>
            </div>

            <div>
              <Building2 size={32} />
              <h3>Real Estate</h3>
              <p>
                Provides tangible development opportunities and
                property-related activities.
              </p>
            </div>
          </div>

          <p className="about-ecosystem-closing">
            Together, they form the foundation of our integrated business
            philosophy.
          </p>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="about-section">
        <div className="about-container about-purpose-grid">
          <article className="about-purpose-card">
            <div className="about-purpose-card__icon">
              <Eye size={28} />
            </div>
            <span className="about-eyebrow">WHERE WE ARE GOING</span>
            <h2>Our Vision</h2>
            <p>
              To establish a globally connected enterprise that creates
              meaningful opportunities through the integration of Real Estate,
              Finance, and Technology.
            </p>
            <p>
              We aspire to become a recognized platform for innovation,
              strategic partnerships, sustainable development, and global
              business participation.
            </p>
          </article>

          <article className="about-purpose-card about-purpose-card--gold">
            <div className="about-purpose-card__icon">
              <Target size={28} />
            </div>
            <span className="about-eyebrow">WHAT DRIVES US</span>
            <h2>Our Mission</h2>
            <p>
              To develop practical solutions, connect opportunities, empower
              people, and create sustainable value through innovative business
              initiatives, financial development, real estate opportunities,
              and technological advancement.
            </p>
          </article>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-section about-section--soft">
        <div className="about-container">
          <div className="about-section-heading about-section-heading--center">
            <span className="about-eyebrow">WHAT GUIDES US</span>
            <h2>Our Core Values</h2>
            <p>
              The principles that shape our culture, decisions, and
              relationships.
            </p>
            <span className="about-heading-line" />
          </div>

          <div className="about-values-grid">
            {coreValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <article className="about-value-card" key={value.title}>
                  <div className="about-value-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <Icon size={27} />
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLOBAL COMMUNITY */}
      <section className="about-section">
        <div className="about-container about-community">
          <div className="about-community__icon">
            <Users size={42} />
          </div>

          <div>
            <span className="about-eyebrow">PEOPLE AND PARTNERSHIPS</span>
            <h2>Our Global Community</h2>

            <p>
              Lightweb Global is more than a business platform.
            </p>

            <p>
              We are building a community of individuals, investors,
              innovators, professionals, and strategic partners who share an
              interest in development, opportunity, and collaboration.
            </p>

            <p>
              Through our digital platform, members can establish their
              profiles, participate in relevant community activities, access
              permitted information, and connect with the different areas of
              the Lightweb Global ecosystem.
            </p>

            <p>
              Our community is built around participation, professionalism,
              knowledge, and shared progress.
            </p>
          </div>
        </div>
      </section>

      {/* DIGITAL ECOSYSTEM */}
      <section className="about-section about-section--soft">
        <div className="about-container about-digital">
          <div className="about-digital__heading">
            <span className="about-eyebrow">CONNECTIVITY AND ACCESS</span>
            <h2>Our Digital Ecosystem</h2>
            <p>
              LIGAP and Lightweb Global Platform
            </p>
          </div>

          <div className="about-digital__content">
            <div>
              <Globe2 size={29} />
              <h3>Lightweb Global Platform</h3>
              <p>
                Our digital infrastructure is designed to improve connectivity,
                information accessibility, and user engagement.
              </p>
              <p>
                The Lightweb Global platform provides a central interface for
                community registration, member profiles, investor information,
                and access to relevant company initiatives.
              </p>
            </div>

            <div>
              <Sprout size={29} />
              <h3>LIGAP</h3>
              <p>
                LIGAP serves as a connected application within our wider
                ecosystem, supporting its dedicated agricultural-financial
                initiatives.
              </p>
            </div>
          </div>

          <p className="about-digital__closing">
            We believe digital accessibility and organized information
            systems are important to the future of business development.
          </p>
        </div>
      </section>

      {/* PHILOSOPHY / CLOSING */}
      <section className="about-closing">
        <div className="about-container">
          <span className="about-eyebrow">THE LIGHTWEB GLOBAL PHILOSOPHY</span>

          <h2>
            We are not defined by one industry.
            <span> We are defined by the possibilities we create.</span>
          </h2>

          <p>
            We believe that the future belongs to those who can connect ideas,
            people, resources, and innovation. We are an innovative, creative,
            solution- and impact-driven company.
          </p>

          <p>
            We are committed to building an enterprise where different
            industries work together to create opportunities and meaningful
            impact.
          </p>

          <div className="about-closing__brand">
            <span>LIGHTWEB GLOBAL</span>
            <h3>People. Technology. Prosperity.</h3>
            <p>Together We Build.</p>
            <p>We Grow.</p>
            <p>We Impact.</p>
          </div>

          <Link to="/community" className="about-btn about-btn--gold">
            Become Part of Our Community <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
