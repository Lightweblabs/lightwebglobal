
import { Link } from "react-router-dom";

type LegalSection = {
  heading: string;
  content?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  introduction: string;
  sections: LegalSection[];
  closing?: string;
};

function LegalPage({
  title,
  introduction,
  sections,
  closing,
}: LegalPageProps) {
  return (
    <main className="legal-page">
      <div className="legal-page__container">
        <Link to="/" className="legal-page__back">
          ← Back to Home
        </Link>

        <header className="legal-page__header">
          <p className="legal-page__eyebrow">LIGHTWEB GLOBAL</p>
          <h1>{title}</h1>
          <p>{introduction}</p>
        </header>

        <div className="legal-page__content">
          {sections.map((section, index) => (
            <section key={index} className="legal-page__section">
              <h2>{section.heading}</h2>

              {section.content?.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}

              {section.bullets && (
                <ul>
                  {section.bullets.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {closing && (
          <footer className="legal-page__closing">
            {closing}
          </footer>
        )}
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="LIGHTWEB GLOBAL PRIVACY POLICY"
      introduction="Effective Date: November 1st 2026 | Last Updated: Till Date"
      sections={[
        {
          heading: "1. INTRODUCTION",
          content: [
            "At Lightweb Global, we recognize that personal information is valuable and must be handled responsibly.",
            "We are committed to respecting the privacy of our users, community members, investors, partners, visitors, and other individuals who interact with our organization and digital platforms.",
            "This Privacy Policy explains how Lightweb Global collects, uses, stores, processes, protects, and shares personal information when individuals access our website, register on our platform, participate in our community, or use our services.",
            "Our privacy practices are guided by transparency, accountability, responsible data management, and applicable data protection laws, including the Nigeria Data Protection Act 2023 where applicable.",
            "By using our platform, you acknowledge that you have been provided with this Privacy Policy.",
          ],
        },
        {
          heading: "2. INFORMATION WE COLLECT",
          content: [
            "Depending on your relationship with Lightweb Global and the services you use, we may collect the following categories of information.",
            "A. PERSONAL IDENTIFICATION INFORMATION",
          ],
          bullets: [
            "Full name.",
            "Date of birth, where necessary.",
            "Country of residence.",
            "City or town.",
            "Occupation or profession.",
            "Company or business name.",
          ],
        },
        {
          heading: "B. CONTACT INFORMATION",
          bullets: [
            "Email address.",
            "Phone number.",
            "Communication preferences.",
          ],
        },
        {
          heading: "C. ACCOUNT INFORMATION",
          bullets: [
            "Account type.",
            "Membership identification number.",
            "Account registration date.",
            "Login and authentication information.",
            "Account status.",
            "Profile information.",
          ],
        },
        {
          heading: "D. INVESTMENT-RELATED INFORMATION",
          content: [
            "Where applicable to your account and participation, we may process:",
          ],
          bullets: [
            "Investment category.",
            "Investment reference numbers.",
            "Investment participation records.",
            "Relevant transaction information.",
            "Investment statements and supporting documents.",
            "Information required to administer a particular project or financial relationship.",
          ],
        },
        {
          heading: "E. VERIFICATION INFORMATION",
          content: [
            "Where identity verification is required, we may collect:",
          ],
          bullets: [
            "Government-issued identification documents.",
            "Verification results.",
            "Contact verification records.",
            "Other information reasonably required for identity and account verification.",
          ],
        },
        {
          heading: "F. TECHNICAL INFORMATION",
          content: [
            "When you use our digital platforms, we may collect:",
          ],
          bullets: [
            "IP address.",
            "Browser type.",
            "Device information.",
            "Operating system.",
            "Login timestamps.",
            "Platform interaction information.",
            "Cookies and similar technologies, where implemented.",
          ],
        },
        {
          heading: "3. WHY WE COLLECT YOUR INFORMATION",
          content: [
            "We collect and process personal information for legitimate operational purposes, including:",
          ],
          bullets: [
            "Creating and managing user accounts.",
            "Registering community members, investors, and partners.",
            "Verifying user identity and contact details.",
            "Maintaining accurate membership records.",
            "Administering relevant investment and project records.",
            "Providing access to authorized platform features.",
            "Communicating important company updates.",
            "Providing customer and technical support.",
            "Improving our website and digital services.",
            "Preventing fraud, impersonation, and unauthorized access.",
            "Meeting applicable legal and regulatory obligations.",
            "Maintaining operational and financial accountability.",
          ],
        },
        {
          heading: "4. LEGAL BASIS FOR PROCESSING",
          content: [
            "Depending on the circumstances, Lightweb Global may process personal information based on one or more lawful grounds, including:",
          ],
          bullets: [
            "Your consent.",
            "The performance of a contract or steps requested before entering into a contract.",
            "Compliance with legal obligations.",
            "Legitimate interests, where permitted by applicable law.",
            "Other lawful grounds recognized by applicable data protection legislation.",
          ],
        },
        {
          heading: "5. HOW WE USE YOUR INFORMATION",
          content: [
            "Your information may be used to:",
          ],
          bullets: [
            "Establish your identity on our platform.",
            "Manage your membership or investor profile.",
            "Maintain company records.",
            "Process registration applications.",
            "Administer relevant project participation.",
            "Provide account-related notifications.",
            "Respond to enquiries and complaints.",
            "Maintain platform security.",
            "Support authorized business operations.",
            "Improve the user experience.",
          ],
        },
        {
          heading: "6. INFORMATION SHARING AND THIRD PARTIES",
          content: [
            "Lightweb Global does not intend to make personal information available indiscriminately.",
            "Information may be shared with authorized parties where necessary for legitimate operational purposes, including:",
          ],
          bullets: [
            "Authorized company personnel.",
            "Relevant project administrators.",
            "Technology and hosting providers.",
            "Verification service providers.",
            "Communication service providers.",
            "Professional advisers.",
            "Regulators and government authorities where legally required.",
            "Other parties where you have given valid authorization or another lawful basis applies.",
          ],
        },
        {
          heading: "7. DATA SECURITY",
          content: [
            "We recognize the importance of protecting personal information against unauthorized access, disclosure, alteration, loss, or destruction.",
            "Lightweb Global seeks to maintain appropriate administrative, technical, and organizational safeguards.",
            "These may include:",
          ],
          bullets: [
            "Access controls.",
            "Account authentication.",
            "Restricted administrative permissions.",
            "Secure data transmission.",
            "Appropriate document access controls.",
            "Security monitoring.",
            "Backup and recovery procedures.",
            "Staff confidentiality responsibilities.",
          ],
        },
        {
          heading: "8. DATA RETENTION",
          content: [
            "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, subject to applicable legal, contractual, regulatory, and legitimate business requirements.",
            "Retention periods may differ depending on the type of information.",
            "For example:",
          ],
          bullets: [
            "Account information may be retained while an account remains active.",
            "Financial and project records may need to be retained for applicable statutory or contractual periods.",
            "Identity verification documents may be retained according to applicable verification and retention requirements.",
            "Communication records may be retained for support, accountability, or legal purposes.",
          ],
        },
        {
          heading: "9. COOKIES AND DIGITAL TECHNOLOGIES",
          content: [
            "Our website and digital platforms may use cookies and similar technologies to support functionality and improve user experience.",
            "These technologies may be used for:",
          ],
          bullets: [
            "Essential platform functionality.",
            "Session management.",
            "User preferences.",
            "Security.",
            "Website performance and analytics, where implemented.",
          ],
        },
        {
          heading: "10. INTERNATIONAL DATA TRANSFERS",
          content: [
            "As Lightweb Global seeks to serve a connected global community, certain services may involve technology providers or infrastructure located outside the user’s country.",
            "Where personal information is transferred internationally, appropriate safeguards and legal requirements will be observed.",
            "Users may request information about relevant international transfers through our official privacy contact.",
          ],
        },
        {
          heading: "11. YOUR PRIVACY RIGHTS",
          content: [
            "Subject to applicable law, you may have the right to:",
            "Right to Information: Know how and why your personal information is processed.",
            "Right of Access: Request access to personal information held about you.",
            "Right to Rectification: Request correction of inaccurate or incomplete information.",
            "Right to Erasure: Request deletion of personal information where applicable.",
            "Right to Object: Object to certain forms of processing.",
            "Right to Restrict Processing: Request restriction of certain processing activities.",
            "Right to Data Portability: Request a copy of qualifying personal information in an appropriate format.",
            "Right to Withdraw Consent: Withdraw consent where processing is based on consent.",
            "Rights Relating to Automated Decisions: Exercise applicable rights concerning decisions made solely through automated processing.",
            "You may also have the right to lodge a complaint with the relevant data protection authority.",
          ],
        },
        {
          heading: "12. CHILDREN’S PRIVACY",
          content: [
            "Our platform is not intended to knowingly collect personal information from children without the required parental or legal authorization.",
            "Where services are intended for minors, appropriate safeguards and consent requirements must be implemented in accordance with applicable law.",
            "If we become aware that personal information has been collected unlawfully from a child, appropriate corrective action will be taken.",
          ],
        },
        {
          heading: "13. THIRD-PARTY WEBSITES AND APPLICATIONS",
          content: [
            "Our platform may contain links to external websites, applications, and services, including LIGAP.",
            "External services may operate under their own privacy policies and data management practices.",
            "Lightweb Global is not automatically responsible for the privacy practices of independent third-party platforms.",
            "Users are encouraged to review the privacy policies of external services before providing personal information.",
          ],
        },
        {
          heading: "14. DATA BREACHES AND INCIDENT MANAGEMENT",
          content: [
            "Where a personal data breach occurs, Lightweb Global will assess the incident and take appropriate steps in accordance with applicable legal requirements.",
            "These steps may include:",
          ],
          bullets: [
            "Investigating the incident.",
            "Taking measures to contain and mitigate its effects.",
            "Restoring affected systems where necessary.",
            "Notifying affected individuals and relevant authorities where legally required.",
          ],
        },
        {
          heading: "15. CHANGES TO THIS PRIVACY POLICY",
          content: [
            "Lightweb Global may update this Privacy Policy to reflect changes in our services, technology, business operations, or applicable legal requirements.",
            "Updated versions will be published on our official platform with a revised update date.",
            "Where a material change requires additional notice or consent, appropriate steps will be taken.",
          ],
        },
        {
          heading: "16. CONTACT AND PRIVACY REQUESTS",
          content: [
            "For privacy questions, access requests, correction requests, deletion requests, or complaints, contact:",
            "Organization: Lightweb Global Assembly",
            "Privacy Contact: 07070704655",
            "Email: lightwebglobalassembly@gmail.com",
            "Address: Lightweb Global Glass House Yaba Lagos state",
            "Website: lightwebiansclass.com",
            "We will review privacy requests and respond in accordance with applicable legal requirements.",
          ],
        },
      ]}
      closing={
        "OUR PRIVACY COMMITMENT\n\nWe believe trust is built through responsibility.\n\nYour information is entrusted to us for defined purposes, and we recognize our responsibility to handle it with care, integrity, and accountability.\n\nAt Lightweb Global, we are committed to building not only opportunities, but also a culture of responsible information management.\n\nYour Trust. Our Responsibility."
      }
    />
  );
}


export function TermsPage() {
  return (
    <LegalPage
      title="LIGHTWEB GLOBAL TERMS AND CONDITIONS OF USE"
      introduction="Welcome to Lightweb Global."
      sections={[
        {
          heading: "1. INTRODUCTION",
          content: [
            "These Terms and Conditions govern your access to and use of the Lightweb Global website, digital platforms, registration portal, community services, investor interfaces, and other services made available under the Lightweb Global brand.",
            "By accessing our platform, registering an account, participating in our community, or using any of our services, you acknowledge that you have read, understood, and agreed to these Terms.",
            "Lightweb Global is an integrated enterprise operating across three interconnected business arms: Real Estate, Finance, and Technology.",
            "Our objective is to create opportunities, develop solutions, connect people, and build sustainable value through innovation, strategic partnerships, financial development, and technological advancement.",
          ],
        },
        {
          heading: "1. OUR CORPORATE IDENTITY AND OPERATING STRUCTURE",
          content: [
            "Lightweb Global operates through three interconnected business divisions:",
          ],
        },
        {
          heading: "A. REAL ESTATE AND ESTATE DEVELOPMENT",
          content: ["This division focuses on:"],
          bullets: [
            "Real estate development and property management.",
            "Land acquisition, marketing, and property opportunities.",
            "Estate development and related projects.",
            "Strategic property partnerships.",
            "Innovative property development solutions.",
          ],
        },
        {
          heading: "B. FINANCE",
          content: ["Our Finance division focuses on:"],
          bullets: [
            "Financial services and initiatives.",
            "Financial education and development.",
            "Investment-related projects and opportunities.",
            "Financial training and certification.",
            "Financial literacy covering shares, bonds, treasury instruments, and related financial subjects.",
          ],
        },
        {
          heading: "C. TECHNOLOGY",
          content: [
            "Our Technology division focuses on the following, represented and led by LIGHTWEB LABS, the technology evolutionary outmove of Lightweb Global Tech:",
          ],
          bullets: [
            "Digital transformation.",
            "Website design and development.",
            "Software and digital solutions.",
            "Technology education and learning resources.",
            "Business technology services.",
            "Digital innovation and technological partnerships.",
          ],
        },
        {
          heading: "1. REGISTRATION AND MEMBERSHIP",
          content: [
            "These three divisions operate as interconnected parts of the Lightweb Global ecosystem.",
            "Individuals may register on the Lightweb Global platform under the available account categories:",
          ],
          bullets: [
            "Investor.",
            "Community Member.",
            "Partner.",
          ],
        },
        {
          heading: "REGISTRATION REQUIREMENTS",
          content: ["By registering, you agree to:"],
          bullets: [
            "Provide accurate and truthful information.",
            "Maintain the confidentiality of your login credentials.",
            "Keep your account information updated.",
            "Avoid creating multiple accounts for fraudulent or misleading purposes.",
            "Use the platform responsibly and lawfully.",
          ],
        },
        {
          heading: "REGISTRATION REVIEW AND APPROVAL",
          content: [
            "Lightweb Global reserves the right to review, verify, approve, restrict, suspend, or decline registrations in accordance with its operational requirements and applicable laws.",
            "Registration does not automatically constitute an investment agreement, shareholder status, ownership interest, or entitlement to financial returns.",
          ],
        },
        {
          heading: "1. INVESTOR PARTICIPATION AND FINANCIAL ACTIVITIES",
          content: [
            "Lightweb Global provides access to information concerning its financial initiatives and relevant investment-related projects.",
            "Users must understand that:",
          ],
          bullets: [
            "Every investment opportunity is subject to its own terms, conditions, documentation, and applicable legal requirements.",
            "Investment participation must be governed by the relevant project agreement or transaction documentation.",
            "Investment values, performance information, and account balances displayed on the platform must be interpreted according to their stated dates and applicable records.",
            "Past performance does not guarantee future results.",
            "Financial participation involves risks, including possible loss of capital.",
            "No projected, estimated, or anticipated return should be interpreted as a guaranteed return.",
          ],
        },
        {
          heading: "INVESTMENT AVAILABILITY AND REGULATORY REQUIREMENTS",
          content: [
            "Lightweb Global does not represent that every service, financial initiative, or investment-related activity is available to every user.",
            "Where a particular activity requires regulatory authorization, it shall only be conducted by an appropriately authorized entity or person.",
            "Nothing in these general Terms constitutes an unconditional public offer of securities or a solicitation to invest.",
          ],
        },
        {
          heading: "1. LIGAP APPLICATION AND AGRICULTURAL INITIATIVES",
          content: [
            "LIGAP operates within the Finance arm of Lightweb Global.",
            "Its activities include agricultural-financial initiatives such as:",
          ],
          bullets: [
            "LIGAP Palm.",
            "LIGAP Rice Production.",
            "And more…",
          ],
        },
        {
          heading: "LIGAP PARTICIPATION",
          content: [
            "Participation in any LIGAP project is subject to the specific project documentation, eligibility requirements, participation terms, and applicable laws.",
            "Users must review the relevant project information before participating.",
            "Any commissions, referral arrangements, or partnership rewards must be governed by separately communicated and approved terms.",
          ],
        },
        {
          heading: "1. LIGCN POWER HOUSE AND DIGITAL FINANCIAL INITIATIVES",
          content: [
            "LIGCN (Lightweb Global Crypto Network) Power House is a financial initiative situated within the Finance arm of Lightweb Global.",
            "It is associated with digital financial and cryptocurrency-related activities.",
            "Any cryptocurrency-related information, digital asset holdings, mining activities, or associated initiatives are subject to applicable laws, operational verification, security requirements, and relevant risk disclosures.",
            "Users acknowledge that digital assets may experience substantial price volatility and that digital asset activities carry technological, financial, regulatory, and security risks.",
          ],
        },
        {
          heading: "1. COMMUNITY STANDARDS AND CONDUCT",
          content: [
            "Lightweb Global is committed to building a responsible, productive, collaborative, and opportunity-driven community.",
            "Every registered member is expected to demonstrate:",
          ],
          bullets: [
            "Integrity in communication and transactions.",
            "Respect for other members and company representatives.",
            "Professionalism in business engagements.",
            "Honesty in the presentation of information.",
            "Accountability for personal actions.",
            "Respect for intellectual property and confidential information.",
            "Responsible participation in company initiatives.",
          ],
        },
        {
          heading: "PROHIBITED PLATFORM ACTIVITIES",
          content: ["The platform must not be used for:"],
          bullets: [
            "Fraudulent activities.",
            "Impersonation or identity misrepresentation.",
            "Harassment, threats, or abusive communication.",
            "Distribution of misleading investment claims.",
            "Unauthorized fundraising or collection of funds.",
            "Unauthorized representation of Lightweb Global.",
            "Activities that violate applicable laws.",
          ],
        },
        {
          heading: "COMMUNITY MODERATION",
          content: [
            "Lightweb Global reserves the right to moderate community activities and restrict accounts involved in misconduct.",
          ],
        },
        {
          heading: "1. PARTNERSHIPS AND REPRESENTATION",
          content: [
            "No member, partner, promoter, agent, or representative may independently make binding commitments on behalf of Lightweb Global without appropriate authorization.",
            "All official partnerships, commercial agreements, referral arrangements, and promotional activities must operate within their approved terms.",
            "Individuals representing Lightweb Global must not:",
          ],
          bullets: [
            "Make unauthorized financial promises.",
            "Misrepresent company projects.",
            "Issue unofficial investment guarantees.",
            "Collect company funds through unauthorized channels.",
            "Use company branding for unauthorized commercial purposes.",
          ],
        },
        {
          heading: "1. INTELLECTUAL PROPERTY",
          content: [
            "All authorized Lightweb Global branding, logos, platform designs, original content, digital materials, and proprietary resources remain the property of their respective owners.",
            "Users may not reproduce, modify, distribute, or commercially exploit protected company materials without written permission, except where permitted by law.",
          ],
        },
        {
          heading: "1. PLATFORM ACCESS AND AVAILABILITY",
          content: [
            "Lightweb Global seeks to maintain accessible and reliable digital services.",
            "However, uninterrupted access cannot be guaranteed.",
            "The company may:",
          ],
          bullets: [
            "Update platform features.",
            "Modify the user interface.",
            "Introduce new services.",
            "Temporarily suspend features for maintenance.",
            "Restrict access where security or operational concerns arise.",
          ],
        },
        {
          heading: "PLATFORM CHANGES",
          content: [
            "Material changes to applicable terms will be communicated through appropriate channels.",
          ],
        },
        {
          heading: "1. USER INFORMATION AND PRIVACY",
          content: [
            "Personal information submitted through the platform shall be handled in accordance with the Lightweb Global Privacy Policy and applicable data protection laws.",
            "Users are responsible for ensuring that information submitted is accurate and that they have the necessary authority to provide information belonging to another person or organization.",
          ],
        },
        {
          heading: "1. LIMITATION OF LIABILITY",
          content: [
            "To the extent permitted by applicable law, Lightweb Global shall not be responsible for losses arising from:",
          ],
          bullets: [
            "Unauthorized access resulting from a user’s failure to protect their account.",
            "Misrepresentation by unauthorized third parties.",
            "Interruptions caused by external service providers.",
            "User misuse of the platform.",
            "Market movements and investment risks.",
            "Events beyond the company’s reasonable control.",
          ],
        },
        {
          heading: "LIMITATIONS UNDER APPLICABLE LAW",
          content: [
            "Nothing in these Terms excludes liability that cannot lawfully be excluded.",
            "Nothing in these Terms overrides any specific contractual obligation or consumer protection right applicable to a particular service.",
          ],
        },
        {
          heading: "1. SUSPENSION AND TERMINATION",
          content: [
            "Lightweb Global may suspend or terminate access where a user:",
          ],
          bullets: [
            "Violates these Terms.",
            "Engages in fraudulent activities.",
            "Provides materially misleading information.",
            "Misuses company platforms or resources.",
            "Creates security or operational risks.",
            "Violates applicable laws.",
          ],
        },
        {
          heading: "NOTICE OF SUSPENSION OR TERMINATION",
          content: [
            "Where reasonably possible, the affected user will be notified and given an opportunity to address the issue.",
          ],
        },
        {
          heading: "1. DISPUTE RESOLUTION",
          content: [
            "Lightweb Global encourages good-faith communication and responsible dispute resolution.",
            "Disputes should initially be directed through the company’s official communication channels.",
            "Where an informal resolution is unsuccessful, the parties may pursue mediation, arbitration, or other lawful dispute-resolution procedures as provided in the relevant agreement and applicable law.",
          ],
        },
        {
          heading: "1. GOVERNING LAW",
          content: [
            "These Terms shall be interpreted in accordance with the laws of the Federal Republic of Nigeria, subject to any mandatory laws applicable in other jurisdictions where Lightweb Global operates or provides services and globally recognized and effective in all other countries.",
          ],
        },
        {
          heading: "1. AMENDMENTS",
          content: [
            "Lightweb Global reserves the right to review and update these Terms as its services, operational structure, and legal requirements evolve.",
            "Continued use of the platform following an effective update constitutes acceptance where such acceptance is legally valid.",
          ],
        },
        {
          heading: "1. OFFICIAL COMMUNICATION",
          content: [
            "For questions, complaints, clarification, or official correspondence:",
            "Company: Lightweb Global",
            "Email: lightwebglobalcompany@gmail.com",
            "Website: lightwebiansclass.com",
            "Address (🇳🇬): Lightweb Global Glass House Yaba Lagos state Nigeria",
          ],
        },
      ]}
      closing={
        "OUR COMMITMENT\n\nLightweb Global believes in building with purpose, operating with integrity, and creating opportunities through innovation, creative solutions and interconnected industries.\n\nOur commitment is to people, technology, financial development, and sustainable prosperity.\n\nTogether We Build. We Grow. We Impact."
      }
    />
  );
}

