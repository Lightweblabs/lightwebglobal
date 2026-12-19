import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileCheck2,
  FileText,
  Globe2,
  Handshake,
  HeartHandshake,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UsersRound,
  Wallet,
  UploadCloud,
  Eye,
  EyeOff,
  Plus,
  Download,
  Filter,
  MoreHorizontal,
  Search,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import {
  Button,
  Card,
  EmptyState,
  PageHeader,
  SectionLink,
  StatCard,
  StatusBadge,
} from "../components/UI";
import BrandLogo from "../components/BrandLogo";
import { money, initialProfile } from "../lib/data";
import { apiRequest, saveSession, getToken } from "../lib/api";

export function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">
              <span /> PEOPLE · TECHNOLOGY · PROSPERITY
            </span>
            <h1>
              Be Part of a <span>Bigger Tomorrow.</span>
            </h1>
            <p className="hero-description">
              Join a global community of investors, innovators and changemakers
              working together to create lasting impact.
            </p>
            <div className="hero-actions">
              <Link
                className="btn btn-primary btn-large"
                to="/register/account-type"
              >
                Register Now <ArrowRight size={17} />
              </Link>
              <Link className="btn btn-outline-light btn-large" to="/about">
                Learn More <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-value-row">
              <div>
                <span className="value-icon">
                  <TrendingUp size={18} />
                </span>
                <span>
                  <strong>Invest</strong>
                  <small>Grow wealth</small>
                </span>
              </div>
              <div>
                <span className="value-icon">
                  <Building2 size={18} />
                </span>
                <span>
                  <strong>Build</strong>
                  <small>Communities</small>
                </span>
              </div>
              <div>
                <span className="value-icon">
                  <Globe2 size={18} />
                </span>
                <span>
                  <strong>Create</strong>
                  <small>Global impact</small>
                </span>
              </div>
            </div>
            <div className="hero-trust">
              <span className="trust-avatar">
                <UsersRound size={17} />
              </span>
              <span>
                Built around people. <strong>Driven by possibility.</strong>
              </span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract illuminated global network illustration"
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit orbit-c" />
            <div className="globe-core">
              <div className="globe-lines" />
              <div className="globe-continent continent-one" />
              <div className="globe-continent continent-two" />
              <div className="globe-continent continent-three" />
              <span className="globe-node node-one" />
              <span className="globe-node node-two" />
              <span className="globe-node node-three" />
            </div>
            <div className="cityline">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="art-caption">
              <span className="caption-line" />
              <span>
                Together we build
                <br />
                <strong>We grow. We impact.</strong>
              </span>
            </div>
            <div className="floating-chip chip-one">
              <span>
                <TrendingUp size={15} />
              </span>
              <div>
                <small>Shared ambition</small>
                <strong>Global opportunity</strong>
              </div>
            </div>
            <div className="floating-chip chip-two">
              <span>
                <Globe2 size={15} />
              </span>
              <div>
                <small>One connected world</small>
                <strong>Collective progress</strong>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>
      <section className="section section-values">
        <div className="container">
          <div className="section-intro centered">
            <span className="eyebrow">A SHARED VISION</span>
            <h2>
              Progress is better <span>together.</span>
            </h2>
            <p>
              We bring people, ideas and opportunities into one connected
              ecosystem designed for collective growth.
            </p>
          </div>
          <div className="value-cards">
            <div className="value-card">
              <span className="feature-icon">
                <TrendingUp />
              </span>
              <h3>Invest with purpose</h3>
              <p>
                Explore opportunities and stay informed as your journey
                develops.
              </p>
              <Link to="/investors">
                Discover investing <ArrowRight size={15} />
              </Link>
            </div>
            <div className="value-card">
              <span className="feature-icon feature-icon-cyan">
                <HeartHandshake />
              </span>
              <h3>Build community</h3>
              <p>
                Connect with people who believe in collaboration and shared
                progress.
              </p>
              <Link to="/community">
                Meet the community <ArrowRight size={15} />
              </Link>
            </div>
            <div className="value-card">
              <span className="feature-icon feature-icon-purple">
                <Globe2 />
              </span>
              <h3>Create global impact</h3>
              <p>
                Be part of a network focused on meaningful connections and
                possibilities.
              </p>
              <Link to="/about">
                Our approach <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section ligap-promo">
        <div className="container ligap-promo-inner">
          <div>
            <span className="eyebrow eyebrow-light">CONNECTED FOR GROWTH</span>
            <h2>
              One community.
              <br />
              <span>More possibilities.</span>
            </h2>
            <p>
              LIGAP is the connected application experience for Lightweb Global.
              Access your journey and available tools in one place.
            </p>
            <Link to="/ligap" className="btn btn-primary">
              Explore LIGAP <ArrowRight size={16} />
            </Link>
          </div>
          <div className="promo-visual">
            <div className="promo-orbit promo-orbit-one" />
            <div className="promo-orbit promo-orbit-two" />
            <div className="promo-center">
              <Globe2 size={47} />
              <span>
                LIGHTWEB
                <br />
                GLOBAL
              </span>
            </div>
            <div className="promo-node promo-node-a">
              <UsersRound />
            </div>
            <div className="promo-node promo-node-b">
              <BarChart3 />
            </div>
            <div className="promo-node promo-node-c">
              <Handshake />
            </div>
          </div>
        </div>
      </section>
      <section className="section section-cta">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Be part of what comes next.</h2>
            <p>
              Create your account and take the first step into the Lightweb
              Global community.
            </p>
          </div>
          <Link
            className="btn btn-primary btn-large"
            to="/register/account-type"
          >
            Join Lightweb Global <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

const publicCopy: Record<
  string,
  {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { icon: any; title: string; body: string }[];
    cta: string;
    link: string;
  }
> = {
  "/about": {
    eyebrow: "WHO WE ARE",
    title: "A connected vision for a bigger tomorrow.",
    intro:
      "Lightweb Global brings people and possibilities together through community, technology and a shared focus on progress.",
    sections: [
      {
        icon: UsersRound,
        title: "People first",
        body: "We believe lasting progress starts with meaningful relationships, collaboration and shared purpose.",
      },
      {
        icon: Globe2,
        title: "Connected opportunities",
        body: "A connected ecosystem helps members discover relevant information and engage with the wider community.",
      },
      {
        icon: Sparkles,
        title: "Built for the future",
        body: "We are building a digital experience that supports connection, transparency and continuous development.",
      },
    ],
    cta: "Become part of the community",
    link: "/register/account-type",
  },
  "/community": {
    eyebrow: "LIGHTWEB COMMUNITY",
    title: "Better things happen when we connect.",
    intro:
      "Find your place in a community built around collaboration, learning and shared ambition.",
    sections: [
      {
        icon: UsersRound,
        title: "Connect",
        body: "Be part of a wider network of members and partners.",
      },
      {
        icon: CalendarDays,
        title: "Participate",
        body: "Stay informed about community activities, events and announcements.",
      },
      {
        icon: HeartHandshake,
        title: "Collaborate",
        body: "Discover ways to share knowledge, ideas and opportunities.",
      },
    ],
    cta: "Join the community",
    link: "/register/account-type",
  },
  "/investors": {
    eyebrow: "INVESTOR RELATIONS",
    title: "Make informed decisions with clarity.",
    intro:
      "Access your investor journey through a connected experience designed to keep relevant information organised and accessible.",
    sections: [
      {
        icon: BarChart3,
        title: "Portfolio visibility",
        body: "View available investment records and approved performance information from your member portal.",
      },
      {
        icon: ShieldCheck,
        title: "Clear status updates",
        body: "Follow application and verification progress through clearly labelled account statuses.",
      },
      {
        icon: FileCheck2,
        title: "Organised records",
        body: "Access relevant documents and statements when they are made available to your account.",
      },
    ],
    cta: "Start your registration",
    link: "/register/account-type",
  },
  "/ligap": {
    eyebrow: "THE CONNECTED APPLICATION",
    title: "Your Lightweb journey, in one place.",
    intro:
      "LIGAP is the connected application experience for Lightweb Global. Sign in to access the tools and features enabled for your account.",
    sections: [
      {
        icon: LayoutDashboard,
        title: "A connected dashboard",
        body: "Find relevant account information and available actions in a single workspace.",
      },
      {
        icon: Wallet,
        title: "Relevant records",
        body: "Access investment information only when applicable to your account and available in verified records.",
      },
      {
        icon: LockKeyhole,
        title: "Account-aware access",
        body: "The interface is designed around account status and the features available to each member.",
      },
    ],
    cta: "Open your member workspace",
    link: "/login",
  },
};
export function PublicInfoPage() {
  const loc = useLocation();
  const copy = publicCopy[loc.pathname] || {
    eyebrow: "INFORMATION",
    title: loc.pathname === "/privacy" ? "Privacy policy" : "Terms of use",
    intro:
      "This page will contain the approved Lightweb Global policy information. Final legal copy should be supplied and reviewed by the product owner before launch.",
    sections: [
      {
        icon: ShieldCheck,
        title: "Clear and responsible information",
        body: "Official policy text will be added here once approved.",
      },
    ],
    cta: "Return home",
    link: "/",
  };
  return (
    <>
      <section className="public-page-hero">
        <div className="container public-page-hero-inner">
          <span className="eyebrow eyebrow-light">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="public-page-actions">
            <Link className="btn btn-primary" to={copy.link}>
              {copy.cta} <ArrowRight size={16} />
            </Link>
            <Link className="text-link-light" to="/">
              Back to home
            </Link>
          </div>
          <div className="page-hero-decoration">
            <div className="deco-orbit deco-orbit-a" />
            <div className="deco-orbit deco-orbit-b" />
            <Globe2 size={110} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="info-feature-grid">
            {copy.sections.map((s, i) => (
              <div className="info-feature" key={s.title}>
                <span
                  className={`feature-icon ${i === 1 ? "feature-icon-cyan" : i === 2 ? "feature-icon-purple" : ""}`}
                >
                  <s.icon />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="info-note">
            <CircleHelp size={20} />
            <p>
              Lightweb Global content and platform features will be updated as
              official information and services become available.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function AuthPage({ mode = "login" }: { mode?: "login" | "forgot" | "reset" }) {
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const title = mode === "login" ? "Welcome back" : mode === "forgot" ? "Reset your password" : "Create a new password";
  const subtitle = mode === "login" ? "Sign in to continue your Lightweb Global journey." : mode === "forgot" ? "Enter your registered email to request a reset code." : "Enter your email, reset code and new password.";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setMessage("");
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    setBusy(true);
    try {
      if (mode === "forgot") {
        const result = await apiRequest<{message:string;developmentCode?:string}>("/auth/forgot-password", {method:"POST",body:JSON.stringify({email})});
        setMessage(result.message + (result.developmentCode ? " Development code: " + result.developmentCode : ""));
      } else if (mode === "reset") {
        if (data.get("password") !== data.get("confirmPassword")) throw new Error("Passwords do not match.");
        const result = await apiRequest<{message:string}>("/auth/reset-password", {method:"POST",body:JSON.stringify({email,code:data.get("code"),password:data.get("password")})});
        setMessage(result.message);
      } else {
        const result = await apiRequest<{token:string;user:any}>("/auth/login", {method:"POST",body:JSON.stringify({email,password:data.get("password")})});
        saveSession(result.token,result.user); navigate("/app/dashboard",{replace:true});
      }
    } catch(err) { setError(err instanceof Error ? err.message : "Please try again."); }
    finally { setBusy(false); }
  }
  return <div className="auth-page"><div className="auth-art-panel"><BrandLogo/><div className="auth-art-content"><span className="eyebrow eyebrow-light">YOUR JOURNEY CONTINUES</span><h1>Build your future<br/><span>with Lightweb Global.</span></h1><p>Invest. Connect. Grow. Discover a connected experience built around shared opportunity.</p><div className="auth-art-orb"><div className="auth-art-orb-inner"><Globe2 size={48}/></div><div className="auth-art-ring ring-one"/><div className="auth-art-ring ring-two"/></div></div><div className="auth-art-footer">People <span>·</span> Technology <span>·</span> Prosperity</div></div>
    <div className="auth-form-panel"><div className="auth-form-wrap"><div className="auth-mobile-logo"><BrandLogo light={false}/></div><Link to="/" className="back-link"><ChevronLeft size={16}/>Back to website</Link>
    <div className="auth-heading"><span className="auth-heading-icon"><LockKeyhole size={21}/></span><h2>{title}</h2><p>{subtitle}</p></div>
    <form className="form-stack" onSubmit={submit}>
      <label className="field"><span>Email address</span><div className="input-wrap"><Mail size={17}/><input name="email" type="email" required placeholder="you@example.com" autoComplete="email"/></div></label>
      {mode === "reset" && <label className="field"><span>Reset code</span><div className="input-wrap"><input name="code" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="6-digit code"/></div></label>}
      {mode !== "forgot" && <label className="field"><span>{mode === "reset" ? "New password" : "Password"}</span><div className="input-wrap"><LockKeyhole size={17}/><input name="password" type={showPassword?"text":"password"} required minLength={8} placeholder="Enter your password" autoComplete={mode === "reset" ? "new-password" : "current-password"}/><button type="button" className="input-action" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>}
      {mode === "reset" && <label className="field"><span>Confirm password</span><div className="input-wrap"><input name="confirmPassword" type="password" required minLength={8} autoComplete="new-password"/></div></label>}
      {error && <div className="inline-alert" role="alert">{error}</div>}{message && <div className="inline-alert" role="status">{message}</div>}
      {mode === "login" && <div className="auth-form-options"><span/><Link to="/forgot-password">Forgot password?</Link></div>}
      <Button type="submit" className="btn-block" disabled={busy}>{busy?"Please wait…":mode === "login"?"Sign In":mode === "forgot"?"Send reset code":"Reset password"} <ArrowRight size={16}/></Button>
    </form>
    {mode === "forgot" && message && <p className="auth-switch"><Link to="/reset-password">Enter reset code</Link></p>}
    {mode !== "login" && <p className="auth-switch"><Link to="/login">Back to sign in</Link></p>}
    {mode === "login" && <p className="auth-switch">Don't have an account? <Link to="/register/account-type">Register now</Link></p>}
    <p className="auth-legal">By continuing, you acknowledge our <Link to="/terms">Terms of Use</Link> and <Link to="/privacy">Privacy Policy</Link>.</p></div></div></div>;
}

type AccountTypeOption = {
  name: "Investor" | "Community Member" | "Partner";
  description: string;
  icon: typeof BriefcaseBusiness;
};

const accountTypes: AccountTypeOption[] = [
  {
    name: "Investor",
    description: "Explore investment opportunities and manage your investor profile.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Community Member",
    description: "Connect with the Lightweb Global community and follow updates.",
    icon: UsersRound,
  },
  {
    name: "Partner",
    description: "Build relationships and collaborate with Lightweb Global.",
    icon: Handshake,
  },
];

const registerSteps = [
  "Account Type",
  "Personal Details",
  "Investor Details",
  "Verification",
  "Terms & Consent",
];
export function RegistrationPage({ step = 1 }: { step?: number }) {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState(
    sessionStorage.getItem("lw-account-type") || "",
  );
  const [accepted, setAccepted] = useState(
    sessionStorage.getItem("lw-consent-terms") === "true",
  );
  const [privacy, setPrivacy] = useState(
    sessionStorage.getItem("lw-consent-privacy") === "true",
  );
  const [marketing, setMarketing] = useState(
    sessionStorage.getItem("lw-consent-marketing") === "true",
  );
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    if (step > 1 && !accountType) {
      navigate("/register/account-type", { replace: true });
      return;
    }
    if (step === 3 && accountType !== "Investor") {
      navigate("/register/verification", { replace: true });
    }
  }, [step, accountType, navigate]);
  const activeStep = step === 3 && accountType !== "Investor" ? 4 : step;
  const progressStep =
    step === 3
      ? 3
      : step === 4
        ? accountType === "Investor"
          ? 4
          : 3
        : step === 5
          ? accountType === "Investor"
            ? 5
            : 4
          : step;
  const goNext = (next: number) => {
    if (next === 3 && accountType !== "Investor")
      navigate("/register/verification");
    else
      navigate(
        next === 1
          ? "/register/account-type"
          : next === 2
            ? "/register/personal-details"
            : next === 3
              ? "/register/investor-details"
              : next === 4
                ? "/register/verification"
                : next === 5
                  ? "/register/consent"
                  : "/register/success",
      );
  };
  const [personal, setPersonal] = useState(() => {
    try {
      return {
        ...initialProfile,
        ...JSON.parse(sessionStorage.getItem("lw-personal") || "{}"),
      };
    } catch {
      return initialProfile;
    }
  });
  const [profilePicture, setProfilePicture] = useState(() => sessionStorage.getItem("lw-profile-picture") || "");
  const [pictureError, setPictureError] = useState("");
  const [registrationBusy, setRegistrationBusy] = useState(false);
  const handlePicture = (file?: File) => {
    setPictureError("");
    if (!file) return;
    if (!["image/jpeg","image/png","image/webp"].includes(file.type)) { setPictureError("Choose a JPG, PNG or WebP image."); return; }
    if (file.size > 2 * 1024 * 1024) { setPictureError("Please choose an image smaller than 2 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result || "");
      setProfilePicture(value);
      try { sessionStorage.setItem("lw-profile-picture", value); }
      catch { setPictureError("This image is too large for browser storage. Please choose a smaller image."); }
    };
    reader.onerror = () => setPictureError("Unable to read this image. Please try another file.");
    reader.readAsDataURL(file);
  };
  const update = (key: string, value: string) => {
    const next = { ...personal, [key]: value };
    setPersonal(next);
    sessionStorage.setItem("lw-personal", JSON.stringify(next));
  };
  const [investor, setInvestor] = useState(() => {
    try {
      return {
        investmentType: "",
        investmentRange: "",
        sourceOfFunds: "",
        referral: "",
        ...JSON.parse(sessionStorage.getItem("lw-investor") || "{}"),
      };
    } catch {
      return {
        investmentType: "",
        investmentRange: "",
        sourceOfFunds: "",
        referral: "",
      };
    }
  });
  const [verificationDone, setVerificationDone] = useState(
    sessionStorage.getItem("lw-verification-email") === "true",
  );
  const updateInvestor = (key: string, value: string) => {
    const next = { ...investor, [key]: value };
    setInvestor(next);
    sessionStorage.setItem("lw-investor", JSON.stringify(next));
  };
  const currentTitle =
    step === 1
      ? "Choose your account type"
      : step === 2
        ? "Tell us about yourself"
        : step === 3
          ? "Investor details"
          : step === 4
            ? "Verify your information"
            : "Review and consent";
  const currentDesc =
    step === 1
      ? "Select the option that best describes you."
      : step === 2
        ? "Add your personal and contact information."
        : step === 3
          ? "Help us understand your investment interests."
          : step === 4
            ? "Complete the required verification steps."
            : "Please review the acknowledgements before submitting.";
  return (
    <div className="registration-page">
      <div className="registration-top">
        <BrandLogo light={false} />
        <Link to="/" className="back-link">
          <ChevronLeft size={16} /> Back to website
        </Link>
      </div>
      <div className="registration-container">
        <div className="registration-heading">
          <span className="eyebrow">JOIN LIGHTWEB GLOBAL</span>
          <h1>Create your account</h1>
          <p>
            Become part of a global network of investors, partners and community
            members.
          </p>
        </div>
        <div className="wizard-card">
          <div className="wizard-progress">
            {registerSteps
              .filter((_, i) => accountType === "Investor" || i !== 2)
              .map((name, i) => {
                const number = i + 1;
                const current = number === progressStep;
                const done = number < progressStep;
                return (
                  <div
                    key={name}
                    className={`wizard-step ${current ? "wizard-step-current" : ""} ${done ? "wizard-step-done" : ""}`}
                  >
                    <span className="wizard-step-number">
                      {done ? <Check size={14} /> : number}
                    </span>
                    <span className="wizard-step-label">{name}</span>
                  </div>
                );
              })}
          </div>
          <div className="wizard-content">
            <div className="wizard-content-heading">
              <h2>{currentTitle}</h2>
              <p>{currentDesc}</p>
            </div>
            {step === 1 && (
              <>
                <div className="account-type-grid">
                  {accountTypes.map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      className={`account-type-card ${accountType === item.name ? "account-type-selected" : ""}`}
                      onClick={() => {
                        setAccountType(item.name);
                        sessionStorage.setItem("lw-account-type", item.name);
                      }}
                    >
                      <span className="account-type-icon">
                        <item.icon size={22} />
                      </span>
                      <strong>{item.name}</strong>
                      <p>{item.description}</p>
                      <span className="account-radio">
                        {accountType === item.name && <span />}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="wizard-actions wizard-actions-end">
                  <Button disabled={!accountType} onClick={() => goNext(2)}>
                    Continue <ArrowRight size={16} />
                  </Button>
                </div>
              </>
            )}
            {step === 2 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  goNext(3);
                }}
              >
                <div className="form-grid">
                  <label className="field">
                    <span>
                      Full name <b>*</b>
                    </span>
                    <input
                      value={personal.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      required
                      placeholder="Enter your full name"
                      autoComplete="name"
                    />
                  </label>
                  <label className="field">
                    <span>
                      Email address <b>*</b>
                    </span>
                    <input
                      type="email"
                      value={personal.email}
                      onChange={(e) => update("email", e.target.value)}
                      required
                      placeholder="name@example.com"
                      autoComplete="email"
                    />
                  </label>
                  <label className="field">
                    <span>
                      Phone number <b>*</b>
                    </span>
                    <div className="phone-input">
                      <select aria-label="Country code">
                        <option>🇳🇬 +234</option>
                        <option>🇬🇧 +44</option>
                        <option>🇺🇸 +1</option>
                        <option>🇬🇭 +233</option>
                      </select>
                      <input
                        value={personal.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        required
                        placeholder="Phone number"
                        autoComplete="tel"
                      />
                    </div>
                  </label>
                  <label className="field">
                    <span>
                      Country <b>*</b>
                    </span>
                    <select
                      value={personal.country}
                      onChange={(e) => update("country", e.target.value)}
                      required
                    >
                      <option value="Nigeria">Nigeria</option>
                      <option value="Ghana">Ghana</option>
                      <option value="Kenya">Kenya</option>
                      <option value="South Africa">South Africa</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>
                      City / town <b>*</b>
                    </span>
                    <input
                      value={personal.city}
                      onChange={(e) => update("city", e.target.value)}
                      required
                      placeholder="Enter your city"
                    />
                  </label>
                  <label className="field">
                    <span>
                      Occupation / profession <b>*</b>
                    </span>
                    <input
                      value={personal.occupation}
                      onChange={(e) => update("occupation", e.target.value)}
                      required
                      placeholder="e.g. Software engineer"
                    />
                  </label>
                  <label className="field field-full">
                    <span>
                      Company / business name <small>(optional)</small>
                    </span>
                    <input
                      value={personal.company}
                      onChange={(e) => update("company", e.target.value)}
                      placeholder="Enter your company name"
                    />
                  </label>
                  <div className="field field-full">
                    <span>Profile picture <small>(optional)</small></span>
                    <div className="profile-picture-upload">
                      {profilePicture ? <img src={profilePicture} alt="Selected profile preview" className="profile-picture-preview" /> : <span className="profile-picture-placeholder"><UploadCloud size={24}/></span>}
                      <div>
                        <input aria-label="Upload profile picture" type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>handlePicture(e.target.files?.[0])}/>
                        <small>JPG, PNG or WebP · Maximum 2 MB</small>
                        {pictureError && <small className="form-error" role="alert">{pictureError}</small>}
                        {profilePicture && <button type="button" className="text-button" onClick={()=>{setProfilePicture("");sessionStorage.removeItem("lw-profile-picture");}}>Remove picture</button>}
                      </div>
                    </div>
                  </div>
                  <label className="field field-full"><span>Password <b>*</b></span><input type="password" minLength={8} required autoComplete="new-password" placeholder="Create at least 8 characters" onChange={e=>sessionStorage.setItem("lw-registration-password",e.target.value)}/></label>
                </div>
                <div className="wizard-actions">
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => goNext(1)}
                  >
                    <ChevronLeft size={16} /> Back
                  </Button>
                  <Button type="submit">
                    Continue <ArrowRight size={16} />
                  </Button>
                </div>
              </form>
            )}
            {step === 3 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  goNext(4);
                }}
              >
                <div className="form-grid">
                  <label className="field">
                    <span>
                      Investment type <b>*</b>
                    </span>
                    <select
                      value={investor.investmentType}
                      required
                      onChange={(e) =>
                        updateInvestor("investmentType", e.target.value)
                      }
                    >
                      <option value="">Select investment type</option>
                      <option>Equity</option>
                      <option>Real estate</option>
                      <option>Business development</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>
                      Investment range <b>*</b>
                    </span>
                    <select
                      value={investor.investmentRange}
                      required
                      onChange={(e) =>
                        updateInvestor("investmentRange", e.target.value)
                      }
                    >
                      <option value="">Select an estimated range</option>
                      <option>Prefer to discuss</option>
                      <option>Under ₦500,000</option>
                      <option>₦500,000 – ₦2,000,000</option>
                      <option>₦2,000,000 – ₦10,000,000</option>
                      <option>Above ₦10,000,000</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>
                      Source of funds <small>(optional)</small>
                    </span>
                    <select
                      value={investor.sourceOfFunds}
                      onChange={(e) =>
                        updateInvestor("sourceOfFunds", e.target.value)
                      }
                    >
                      <option value="">Select source</option>
                      <option>Employment income</option>
                      <option>Business income</option>
                      <option>Savings</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>
                      How did you hear about us? <small>(optional)</small>
                    </span>
                    <select
                      value={investor.referral}
                      onChange={(e) =>
                        updateInvestor("referral", e.target.value)
                      }
                    >
                      <option value="">Select an option</option>
                      <option>Referral</option>
                      <option>Social media</option>
                      <option>Online search</option>
                      <option>Event</option>
                      <option>Other</option>
                    </select>
                  </label>
                </div>
                <div className="wizard-actions">
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => goNext(2)}
                  >
                    <ChevronLeft size={16} /> Back
                  </Button>
                  <Button type="submit">
                    Continue <ArrowRight size={16} />
                  </Button>
                </div>
              </form>
            )}
            {step === 4 && (
              sessionStorage.getItem("lw-registration-member-id") ? (
                <>
                  <div className="verification-list">
                    <div className="verification-item">
                      <span className="verification-icon"><Mail size={20}/></span>
                      <div><strong>Email verification</strong><p>Enter the 6-digit code sent to {personal.email}.</p><StatusBadge status={verificationDone ? "Verified" : "Not Started"}/></div>
                      <div className="verification-code-control">
                        <input aria-label="Email verification code" placeholder="6-digit code" maxLength={6} inputMode="numeric" onChange={e=>sessionStorage.setItem("lw-entered-code",e.target.value)}/>
                        <Button variant="secondary" disabled={verificationDone} onClick={async()=>{
                          try {
                            await apiRequest("/auth/verify-email",{method:"POST",body:JSON.stringify({email:personal.email,code:sessionStorage.getItem("lw-entered-code")})});
                            setVerificationDone(true);
                            sessionStorage.setItem("lw-verification-email","true");
                            sessionStorage.removeItem("lw-registration-password");
                            navigate("/register/success");
                          } catch(err) { setPictureError(err instanceof Error ? err.message : "Email verification failed."); }
                        }}>{verificationDone?"Verified":"Verify email"}</Button>
                      </div>
                    </div>
                  </div>
                  {pictureError && <div className="inline-alert" role="alert">{pictureError}</div>}
                  <div className="wizard-actions"><Button variant="secondary" onClick={()=>navigate("/login")}>Return to login</Button></div>
                </>
              ) : (
                <>
                  <div className="info-note"><Mail size={18}/><p>Your account and verification email will be created after you complete the Terms & Consent step. You will enter your email code here afterward.</p></div>
                  <div className="wizard-actions"><Button variant="secondary" onClick={()=>goNext(accountType==="Investor"?3:2)}><ChevronLeft size={16}/> Back</Button><Button onClick={()=>goNext(5)}>Continue to consent <ArrowRight size={16}/></Button></div>
                </>
              )
            )}
            {step === 5 && (
              <>
                <div className="consent-list">
                  <label className="consent-row">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => {
                        setAccepted(e.target.checked);
                        sessionStorage.setItem(
                          "lw-consent-terms",
                          String(e.target.checked),
                        );
                      }}
                    />
                    <span>
                      <strong>
                        Terms of Use <b>*</b>
                      </strong>
                      <small>
                        I acknowledge that I have read and agree to the Terms of
                        Use.
                      </small>
                    </span>
                    <Link to="/terms" target="_blank">
                      Read terms
                    </Link>
                  </label>
                  <label className="consent-row">
                    <input
                      type="checkbox"
                      checked={privacy}
                      onChange={(e) => {
                        setPrivacy(e.target.checked);
                        sessionStorage.setItem(
                          "lw-consent-privacy",
                          String(e.target.checked),
                        );
                      }}
                    />
                    <span>
                      <strong>
                        Privacy Policy <b>*</b>
                      </strong>
                      <small>
                        I acknowledge the Privacy Policy and how information may
                        be handled.
                      </small>
                    </span>
                    <Link to="/privacy" target="_blank">
                      Read policy
                    </Link>
                  </label>
                  <label className="consent-row">
                    <input
                      type="checkbox"
                      checked={marketing}
                      onChange={(e) => {
                        setMarketing(e.target.checked);
                        sessionStorage.setItem(
                          "lw-consent-marketing",
                          String(e.target.checked),
                        );
                      }}
                    />
                    <span>
                      <strong>
                        Product updates <small>(optional)</small>
                      </strong>
                      <small>
                        I would like to receive occasional Lightweb Global news
                        and updates.
                      </small>
                    </span>
                  </label>
                </div>
                <div className="wizard-actions">
                  <Button variant="secondary" onClick={() => goNext(4)}>
                    <ChevronLeft size={16} /> Back
                  </Button>
                  <Button
                    disabled={!accepted || !privacy}
                    onClick={async () => {
                      const password = sessionStorage.getItem("lw-registration-password") || "";
                      if (!password) { alert("Please create a password in Personal Details first."); goNext(2); return; }
                      try {
                        const result = await apiRequest<{memberId:string;developmentVerificationCode?:string}>("/auth/register", { method:"POST", body: JSON.stringify({ ...personal, accountType, password, profilePicture: profilePicture || null, investmentType: investor.investmentType, investmentRange: investor.investmentRange, sourceOfFunds: investor.sourceOfFunds, referral: investor.referral, consentTerms: accepted, consentPrivacy: privacy, consentMarketing: marketing }) });
                        sessionStorage.setItem("lw-registration-member-id", result.memberId);
                        sessionStorage.removeItem("lw-profile-picture");
                        sessionStorage.setItem("lw-registration-status", "Submitted");
                        sessionStorage.setItem("lw-name", personal.fullName);
                        sessionStorage.setItem("lw-email", personal.email);
                        sessionStorage.setItem("lw-role", accountType);
                        navigate("/register/verification");
                      } catch (err) { alert(err instanceof Error ? err.message : "Unable to create account. Please try again."); }
                    }}
                  >
                    Complete registration <ArrowRight size={16} />
                  </Button>
                </div>
              </>
            )}
            {step === 6 && (
              <div className="registration-success">
                <span className="success-large">
                  <CheckCircle2 size={35} />
                </span>
                <span className="eyebrow">REGISTRATION RECEIVED</span>
                <h2>Registration submitted</h2>
                <p>
                  Your account has been created. Verify your email address to activate sign-in.
                </p>
                <div className="reference-box">
                  <span>Application reference</span>
                  <strong>{sessionStorage.getItem("lw-registration-member-id") || "Assigned after registration"}</strong>
                  <StatusBadge status="Submitted" />
                </div>
                <div className="success-actions">
                  <Link className="btn btn-primary" to="/login">
                    Return to login <ArrowRight size={16} />
                  </Link>
                  <Link className="btn btn-secondary" to="/">
                    Back to home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="registration-footer">
        © {new Date().getFullYear()} Lightweb Global <span>·</span> Your
        information should be handled responsibly.
      </p>
    </div>
  );
}

export function DashboardPage() {
  const name = sessionStorage.getItem("lw-name") || "there";
  const role = sessionStorage.getItem("lw-role") || "Community Member";
  const applicationStatus =
    sessionStorage.getItem("lw-registration-status") || "Pending";
  const isInvestor = role === "Investor";
  return (
    <>
      <PageHeader
        eyebrow="YOUR WORKSPACE"
        title={`Welcome back, ${name.split(" ")[0]}!`}
        description="Here’s an overview of your Lightweb Global account."
        action={
          <Button
            variant="secondary"
            onClick={() => (window.location.href = "/app/profile")}
          >
            <UserRound size={16} /> View profile
          </Button>
        }
      />
      <div className={`stats-grid ${isInvestor ? "" : "stats-grid-three"}`}>
        {isInvestor && (
          <>
            <StatCard
              label="Total investment"
              value={money(0)}
              detail="No verified records yet"
              icon={Wallet}
            />
            <StatCard
              label="Current returns"
              value={money(0)}
              detail="No performance data available"
              icon={TrendingUp}
              tone="green"
            />
          </>
        )}
        <StatCard
          label="Application status"
          value={applicationStatus}
          detail={
            applicationStatus === "Submitted"
              ? "Awaiting review"
              : "No verified application status yet"
          }
          icon={Clock3}
          tone="amber"
        />
        <StatCard
          label="Community updates"
          value="0"
          detail="No announcements available"
          icon={UsersRound}
          tone="purple"
        />
      </div>
      <div className="dashboard-grid">
        <Card
          title="Account overview"
          subtitle="Your membership at a glance"
          className="overview-card"
        >
          <div className="account-overview">
            <div className="overview-avatar">
              <UserRound size={24} />
            </div>
            <div className="overview-main">
              <h4>{name}</h4>
              <p>
                {sessionStorage.getItem("lw-email") || "Email not added yet"}
              </p>
              <div className="overview-badges">
                <StatusBadge status={applicationStatus} />
                <span className="role-pill">{role}</span>
              </div>
            </div>
            <Link
              to="/app/profile"
              className="icon-button"
              aria-label="Edit profile"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="overview-details">
            <div>
              <span>Member ID</span>
              <strong>Not assigned</strong>
            </div>
            <div>
              <span>Joined</span>
              <strong>—</strong>
            </div>
            <div>
              <span>Verification</span>
              <strong>Not started</strong>
            </div>
          </div>
          <div className="profile-progress">
            <div>
              <span>Profile completion</span>
              <strong>0%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: "0%" }} />
            </div>
            <p>Add your personal details to complete your profile.</p>
            <Link to="/app/profile" className="text-link">
              Complete your profile <ArrowRight size={14} />
            </Link>
          </div>
        </Card>
        <Card
          title="Recent activity"
          subtitle="Updates related to your account"
          action={
            <button className="icon-button" aria-label="More activity">
              <MoreHorizontal size={19} />
            </button>
          }
        >
          <EmptyState
            title="No recent activity"
            description="Activity and account updates will appear here when available."
            icon={Clock3}
          />
        </Card>
        <Card
          title="Quick actions"
          subtitle="Common things you can do"
          className="quick-actions-card"
        >
          <div className="quick-actions-list">
            <Link to="/app/profile">
              <span className="quick-action-icon">
                <UserRound size={18} />
              </span>
              <span>
                <strong>Update your profile</strong>
                <small>Review personal details</small>
              </span>
              <ChevronRight size={16} />
            </Link>
            <Link to="/app/documents">
              <span className="quick-action-icon quick-action-cyan">
                <FileText size={18} />
              </span>
              <span>
                <strong>My documents</strong>
                <small>View available files</small>
              </span>
              <ChevronRight size={16} />
            </Link>
            <Link to="/app/ligap">
              <span className="quick-action-icon quick-action-purple">
                <Globe2 size={18} />
              </span>
              <span>
                <strong>Open LIGAP</strong>
                <small>Explore the connected app</small>
              </span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </Card>
        <Card
          title="Community updates"
          subtitle="Stay connected with Lightweb Global"
          action={<SectionLink to="/app/community">View all</SectionLink>}
        >
          <EmptyState
            title="No announcements yet"
            description="New community news and upcoming events will appear here."
            icon={Bell}
          />
        </Card>
      </div>
    </>
  );
}

export function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(() => {
    try {
      return {
        ...initialProfile,
        ...JSON.parse(sessionStorage.getItem("lw-profile") || "{}"),
      };
    } catch {
      return initialProfile;
    }
  });
  const change = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
    setSaved(false);
  };
  return (
    <>
      <PageHeader
        eyebrow="ACCOUNT"
        title="My profile"
        description="Manage your personal details and how we can reach you."
        action={
          !editing ? (
            <Button onClick={() => setEditing(true)}>
              Edit profile <UserRound size={16} />
            </Button>
          ) : undefined
        }
      />
      {saved && (
        <div className="inline-alert alert-success">
          <CheckCircle2 size={18} /> Your profile changes have been saved in
          this browser session.
        </div>
      )}
      <div className="profile-layout">
        <Card className="profile-summary-card">
          <div className="profile-avatar-large">
            {form.fullName
              ? form.fullName
                  .split(" ")
                  .map((s: string) => s[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()
              : "LW"}
          </div>
          <h3>{form.fullName || "Your name"}</h3>
          <p>{form.email || "Add your email address"}</p>
          <StatusBadge
            status={
              sessionStorage.getItem("lw-registration-status") || "Pending"
            }
          />
          <div className="profile-summary-divider" />
          <div className="profile-summary-line">
            <span>Account type</span>
            <strong>
              {sessionStorage.getItem("lw-account-type") || "Not selected"}
            </strong>
          </div>
          <div className="profile-summary-line">
            <span>Member ID</span>
            <strong>Not assigned</strong>
          </div>
          <div className="profile-summary-line">
            <span>Member since</span>
            <strong>—</strong>
          </div>
        </Card>
        <Card
          title="Personal information"
          subtitle="Keep your account details accurate and up to date."
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sessionStorage.setItem("lw-profile", JSON.stringify(form));
              if (form.fullName)
                sessionStorage.setItem("lw-name", form.fullName);
              if (form.email) sessionStorage.setItem("lw-email", form.email);
              setSaved(true);
              setEditing(false);
            }}
          >
            <div className="form-grid profile-form-grid">
              {[
                {
                  key: "fullName",
                  label: "Full name",
                  placeholder: "Enter your full name",
                  required: true,
                },
                {
                  key: "email",
                  label: "Email address",
                  placeholder: "name@example.com",
                  required: true,
                },
                {
                  key: "phone",
                  label: "Phone number",
                  placeholder: "Enter phone number",
                  required: false,
                },
                {
                  key: "country",
                  label: "Country",
                  placeholder: "Enter country",
                  required: false,
                },
                {
                  key: "city",
                  label: "City / town",
                  placeholder: "Enter city or town",
                  required: false,
                },
                {
                  key: "occupation",
                  label: "Occupation / profession",
                  placeholder: "Enter occupation",
                  required: false,
                },
                {
                  key: "company",
                  label: "Company / business name",
                  placeholder: "Enter company name",
                  required: false,
                },
              ].map((f) => (
                <label className="field" key={f.key}>
                  <span>
                    {f.label}
                    {f.required && <b> *</b>}
                  </span>
                  <input
                    disabled={!editing}
                    required={f.required}
                    value={(form as any)[f.key]}
                    onChange={(e) => change(f.key, e.target.value)}
                    placeholder={f.placeholder}
                  />
                </label>
              ))}
            </div>
            {editing && (
              <div className="form-actions">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Save changes <Check size={16} />
                </Button>
              </div>
            )}
          </form>
        </Card>
      </div>
      <Card
        title="Security and verification"
        subtitle="Your account verification status."
      >
        <div className="security-row">
          <span className="security-row-icon">
            <Mail size={19} />
          </span>
          <div>
            <strong>Email verification</strong>
            <p>
              {form.email
                ? "Email verification is required before account access."
                : "Add an email address to get started."}
            </p>
          </div>
          <StatusBadge status="Not Started" />
        </div>
        <div className="security-row">
          <span className="security-row-icon">
            <ShieldCheck size={19} />
          </span>
          <div>
            <strong>Identity verification</strong>
            <p>
              Identity verification requirements depend on the account process.
            </p>
          </div>
          <StatusBadge status="Not Started" />
        </div>
      </Card>
    </>
  );
}

const memberPageConfig: Record<
  string,
  {
    title: string;
    description: string;
    icon: any;
    emptyTitle: string;
    emptyDescription: string;
    action?: string;
  }
> = {
  "/app/investments": {
    title: "My investments",
    description:
      "Review your investment records and available performance information.",
    icon: Wallet,
    emptyTitle: "No investment records yet",
    emptyDescription:
      "Verified investment records will appear here when they are available for your account.",
    action: "Download statement",
  },
  "/app/community": {
    title: "Community",
    description:
      "Announcements, events and resources from the Lightweb Global community.",
    icon: UsersRound,
    emptyTitle: "No community updates yet",
    emptyDescription:
      "Community announcements, upcoming events and approved resources will appear here.",
  },
  "/app/documents": {
    title: "My documents",
    description: "View documents associated with your account.",
    icon: FileText,
    emptyTitle: "No documents available",
    emptyDescription:
      "Documents will appear here when they have been made available to your account.",
    action: "Upload document",
  },
};
type ModuleRecord = Record<string, any>;
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read the selected file."));
    reader.readAsDataURL(file);
  });
}
export function MemberListPage() {
  const loc = useLocation();
  const cfg = memberPageConfig[loc.pathname] || memberPageConfig["/app/community"];
  const Icon = cfg.icon;
  const [query, setQuery] = useState("");
  const [records, setRecords] = useState<ModuleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("Other");
  const [docDescription, setDocDescription] = useState("");
  const [docFile, setDocFile] = useState<File | null>(null);
  const token = getToken();
  const isDocuments = loc.pathname === "/app/documents";
  const isInvestments = loc.pathname === "/app/investments";
  const endpoint = isDocuments ? "/documents" : isInvestments ? "/investments" : "/posts";
  const load = async () => {
    setLoading(true); setError("");
    try {
      const data = await apiRequest<{documents?:ModuleRecord[];investments?:ModuleRecord[];posts?:ModuleRecord[]}>(endpoint,{token});
      setRecords(data.documents || data.investments || data.posts || []);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to load records."); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, [loc.pathname]);
  const filtered = records.filter((r) => JSON.stringify(r).toLowerCase().includes(query.toLowerCase()));
  const uploadDocument = async () => {
    if (!docName.trim() || !docFile) { setError("Enter a document name and choose a file."); return; }
    if (docFile.size > 8 * 1024 * 1024) { setError("The document must be 8 MB or smaller."); return; }
    setUploading(true); setError("");
    try {
      const fileData = await fileToDataUrl(docFile);
      await apiRequest("/documents",{method:"POST",token,body:JSON.stringify({name:docName,type:docType,description:docDescription,fileData})});
      setDocName("");setDocType("Other");setDocDescription("");setDocFile(null);setUploadOpen(false);await load();
    } catch(e) { setError(e instanceof Error ? e.message : "Document upload failed."); }
    finally { setUploading(false); }
  };
  return <>
    <PageHeader eyebrow="MEMBER WORKSPACE" title={cfg.title} description={cfg.description}
      action={isDocuments ? <Button onClick={()=>setUploadOpen(v=>!v)}><UploadCloud size={16}/> Upload document</Button> : undefined}/>
    {error && <div className="inline-alert" role="alert">{error}</div>}
    {uploadOpen && isDocuments && <Card title="Submit a document" subtitle="Your document will be securely submitted for administrative review.">
      <div className="form-grid">
        <label className="form-field"><span>Document name</span><input value={docName} onChange={e=>setDocName(e.target.value)} placeholder="e.g. Proof of address"/></label>
        <label className="form-field"><span>Document type</span><select value={docType} onChange={e=>setDocType(e.target.value)}><option>Other</option><option>PDF</option><option>Image</option><option>Identity</option><option>Proof of Address</option></select></label>
        <label className="form-field form-field-full"><span>Description (optional)</span><input value={docDescription} onChange={e=>setDocDescription(e.target.value)} placeholder="Add a short note"/></label>
        <label className="form-field form-field-full"><span>Choose file (PDF, PNG, JPG or WebP; max 8 MB)</span><input type="file" accept=".pdf,image/png,image/jpeg,image/webp" onChange={e=>setDocFile(e.target.files?.[0]||null)}/></label>
      </div>
      <div className="form-actions"><Button onClick={()=>void uploadDocument()} disabled={uploading}>{uploading?"Uploading…":"Submit document"}</Button><Button variant="secondary" onClick={()=>setUploadOpen(false)}>Cancel</Button></div>
    </Card>}
    <div className="filter-toolbar"><label className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={isInvestments?"Search investments...":isDocuments?"Search documents...":"Search community..."}/></label><Button variant="secondary" onClick={()=>void load()}><ArrowRight size={15}/> Refresh</Button></div>
    {loading ? <Card><p>Loading your {cfg.title.toLowerCase()}…</p></Card> : filtered.length===0 ? <Card className="table-card"><div className="table-empty-header"><div><h3>{isInvestments?"Investment records":isDocuments?"Your documents":"Community updates"}</h3><p>Showing records available to your account</p></div><span className="table-count">0 records</span></div><EmptyState title={query?"No matching records":cfg.emptyTitle} description={error?"Please try again shortly.":cfg.emptyDescription} icon={Icon}/></Card> : <div className="module-record-list">{filtered.map((r)=><Card key={r.id} className="module-record-card"><div className="module-record-heading"><div><h3>{isInvestments?(r.investment_type||"Investment record"):isDocuments?r.name:r.title}</h3><p>{isInvestments?(r.reference||"Investment record"):isDocuments?(r.document_type||"Document"):r.author||"Lightweb Global"}</p></div><StatusBadge status={r.status|| (isDocuments?"Submitted":"Published")}/></div>
      {isInvestments && <><p>{r.description||"Investment record maintained by Lightweb Global."}</p><div className="module-record-meta"><strong>{r.amount===null||r.amount===undefined?"Amount not provided":`${r.currency||"NGN"} ${Number(r.amount).toLocaleString()}`}</strong>{r.start_date&&<span>Start: {new Date(r.start_date).toLocaleDateString()}</span>}{r.maturity_date&&<span>Maturity: {new Date(r.maturity_date).toLocaleDateString()}</span>}</div></>}
      {isDocuments && <><p>{r.description||"Submitted document"}</p>{r.review_note&&<p className="info-note">Review note: {r.review_note}</p>}<a className="text-link" href={r.file_url} target="_blank" rel="noreferrer">View document <ArrowUpRight size={14}/></a></>}
      {!isInvestments&&!isDocuments&&<><p>{r.body}</p><small>{r.created_at?new Date(r.created_at).toLocaleString():""}</small></>}
    </Card>)}</div>}
    {isInvestments && <div className="info-note"><ShieldCheck size={18}/><p>Investment information is displayed from records maintained by Lightweb Global. Contact the company if a record appears incorrect.</p></div>}
  </>;
}

export function NotificationsPage() {
  const [items,setItems]=useState<ModuleRecord[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");const token=getToken();
  const load=async()=>{setLoading(true);try{const r=await apiRequest<{notifications:ModuleRecord[]}>('/notifications',{token});setItems(r.notifications||[]);setError("");}catch(e){setError(e instanceof Error?e.message:"Unable to load notifications.");}finally{setLoading(false);}};
  useEffect(()=>{void load();},[]);
  const markRead=async(id:number)=>{try{await apiRequest(`/notifications/${id}/read`,{method:'PATCH',token});setItems(old=>old.map(n=>n.id===id?{...n,read_at:new Date().toISOString()}:n));}catch(e){setError(e instanceof Error?e.message:"Unable to update notification.");}};
  const markAll=async()=>{try{await apiRequest('/notifications/read-all',{method:'PATCH',token});setItems(old=>old.map(n=>({...n,read_at:n.read_at||new Date().toISOString()})));}catch(e){setError(e instanceof Error?e.message:"Unable to update notifications.");}};
  return <><PageHeader eyebrow="MEMBER WORKSPACE" title="Notifications" description="Account updates and announcements related to your Lightweb Global account." action={<Button variant="secondary" onClick={()=>void markAll()}>Mark all as read</Button>}/>{error&&<div className="inline-alert">{error}</div>}{loading?<Card><p>Loading notifications…</p></Card>:items.length===0?<Card><EmptyState title="No notifications yet" description="Important account updates and community announcements will appear here." icon={Bell}/></Card>:<div className="module-record-list">{items.map(n=><Card key={n.id} className="module-record-card"><div className="module-record-heading"><div><h3>{n.title}</h3><p>{n.category}</p></div>{n.read_at?<StatusBadge status="Read"/>:<Button variant="secondary" onClick={()=>void markRead(n.id)}>Mark as read</Button>}</div><p>{n.body}</p><small>{new Date(n.created_at).toLocaleString()}</small>{n.link&&<a className="text-link" href={n.link}>Open related page <ArrowUpRight size={14}/></a>}</Card>)}</div>}</>;
}

export function LigapAppPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONNECTED APPLICATION"
        title="LIGAP"
        description="Your connected application experience for Lightweb Global."
      />
      <section className="ligap-app-card">
        <div className="ligap-app-art">
          <div className="ligap-app-orbit orbit-one" />
          <div className="ligap-app-orbit orbit-two" />
          <div className="ligap-app-orbit orbit-three" />
          <div className="ligap-app-logo">
            <Globe2 size={39} />
            <span>LIGAP</span>
          </div>
        </div>
        <div className="ligap-app-copy">
          <span className="eyebrow">ONE CONNECTED EXPERIENCE</span>
          <h2>
            Your Lightweb journey,
            <br />
            in one place.
          </h2>
          <p>
            LIGAP provides a connected space for the tools and services enabled
            for your Lightweb Global account. The production destination and
            account-linking service will be configured during backend
            integration.
          </p>
          <div className="ligap-status-line">
            <span>
              <span className="status-dot status-dot-muted" /> Account
              connection
            </span>
            <StatusBadge status="Not Linked" />
          </div>
          <Button
            onClick={() =>
              alert(
                "The LIGAP destination will be configured once the application integration is available.",
              )
            }
          >
            Open LIGAP <ArrowUpRight size={16} />
          </Button>
          <p className="fine-print">
            LIGAP is currently presented in demonstration mode.
          </p>
        </div>
      </section>
      <div className="stats-grid stats-grid-three">
        <StatCard
          label="Account connection"
          value="Not linked"
          detail="Awaiting integration"
          icon={Globe2}
        />
        <StatCard
          label="Available services"
          value="0"
          detail="No services configured"
          icon={LayoutDashboard}
          tone="purple"
        />
        <StatCard
          label="Last activity"
          value="—"
          detail="No activity yet"
          icon={Clock3}
          tone="amber"
        />
      </div>
    </>
  );
}

export function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [community, setCommunity] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const token = getToken();
  useEffect(() => {
    apiRequest<{preferences:{account_updates:boolean;community_updates:boolean;email_notifications:boolean}}>("/notifications/preferences",{token})
      .then(({preferences}) => { setNotifications(preferences.account_updates); setCommunity(preferences.community_updates); setEmailNotifications(preferences.email_notifications); })
      .catch(e => setError(e instanceof Error ? e.message : "Unable to load notification preferences."));
  }, []);
  const savePreferences = async () => {
    setSaving(true);setError("");setMessage("");
    try { await apiRequest("/notifications/preferences",{method:"PUT",token,body:JSON.stringify({accountUpdates:notifications,communityUpdates:community,emailNotifications})});setMessage("Your notification preferences have been saved."); }
    catch(e) { setError(e instanceof Error ? e.message : "Unable to save preferences."); }
    finally { setSaving(false); }
  };
  return <><PageHeader eyebrow="PREFERENCES" title="Settings" description="Manage your account preferences and security options." />
    {message&&<div className="inline-success">{message}</div>}{error&&<div className="inline-alert">{error}</div>}
    <div className="settings-grid"><Card title="Notifications" subtitle="Choose which account updates you would like to receive.">
      <div className="setting-row"><div><strong>Account notifications</strong><p>Important account status and security updates.</p></div><button className={`toggle ${notifications?"toggle-on":""}`} onClick={()=>setNotifications(!notifications)} aria-label="Toggle account notifications"><span/></button></div>
      <div className="setting-row"><div><strong>Community updates</strong><p>News, announcements and upcoming events.</p></div><button className={`toggle ${community?"toggle-on":""}`} onClick={()=>setCommunity(!community)} aria-label="Toggle community updates"><span/></button></div>
      <div className="setting-row"><div><strong>Email notifications</strong><p>Receive eligible account notifications by email when email delivery is configured.</p></div><button className={`toggle ${emailNotifications?"toggle-on":""}`} onClick={()=>setEmailNotifications(!emailNotifications)} aria-label="Toggle email notifications"><span/></button></div>
      <Button onClick={()=>void savePreferences()} disabled={saving}>{saving?"Saving…":"Save preferences"} <Check size={16}/></Button>
    </Card><Card title="Security" subtitle="Manage access to your account."><div className="setting-row"><div className="setting-icon"><LockKeyhole size={19}/></div><div className="setting-row-copy"><strong>Password</strong><p>Password updates are not currently enabled in this portal.</p></div><StatusBadge status="Not available"/></div><div className="setting-row"><div className="setting-icon"><ShieldCheck size={19}/></div><div className="setting-row-copy"><strong>Two-factor authentication</strong><p>Additional sign-in protection is not configured.</p></div><StatusBadge status="Not configured"/></div></Card><Card title="Account access"><div className="setting-row"><div><strong>Sign out</strong><p>End your current authenticated session.</p></div><Button variant="danger" onClick={()=>{sessionStorage.clear();window.location.href="/login";}}>Sign out <ArrowRight size={15}/></Button></div></Card></div>
  </>;
}

const adminConfig: Record<
  string,
  { title: string; description: string; columns: string[]; empty: string }
> = {
  "/admin/members": {
    title: "Member directory",
    description: "Search and review member accounts across Lightweb Global.",
    columns: ["Member", "Account type", "Date joined", "Status", "Action"],
    empty: "No member records available",
  },
  "/admin/applications": {
    title: "Application review",
    description:
      "Review submitted applications and follow up on outstanding actions.",
    columns: ["Applicant", "Account type", "Submitted", "Status", "Action"],
    empty: "No applications awaiting review",
  },
  "/admin/investments": {
    title: "Investment records",
    description:
      "Manage investment records using verified information and authorised controls.",
    columns: ["Investor", "Reference", "Type", "Amount", "Status", "Action"],
    empty: "No investment records available",
  },
  "/admin/documents": {
    title: "Document management",
    description: "Review documents and monitor their verification status.",
    columns: ["Document", "Member", "Date received", "Status", "Action"],
    empty: "No documents to review",
  },
  "/admin/staff": {
    title: "Staff & roles",
    description: "Manage staff access and platform permissions.",
    columns: ["Staff member", "Email", "Role", "Status", "Action"],
    empty: "No staff records available",
  },
  "/admin/audit": {
    title: "Audit log",
    description:
      "Review administrative events and changes to platform records.",
    columns: ["Actor", "Action", "Record type", "Date", "Details"],
    empty: "No audit events available",
  },
};
export function AdminOverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="ADMINISTRATION"
        title="Platform overview"
        description="Monitor platform activity and manage operational workflows."
        action={
          <Button
            variant="secondary"
            onClick={() => (window.location.href = "/admin/applications")}
          >
            Review applications <ArrowRight size={16} />
          </Button>
        }
      />
      <div className="stats-grid">
        <StatCard
          label="Total members"
          value="0"
          detail="No member records yet"
          icon={UsersRound}
        />
        <StatCard
          label="Pending applications"
          value="0"
          detail="Nothing awaiting review"
          icon={Clock3}
          tone="amber"
        />
        <StatCard
          label="Active members"
          value="0"
          detail="No active records yet"
          icon={BadgeCheck}
          tone="green"
        />
        <StatCard
          label="Needs attention"
          value="0"
          detail="No flagged records"
          icon={ShieldCheck}
          tone="purple"
        />
      </div>
      <div className="dashboard-grid admin-dashboard-grid">
        <Card
          title="Platform activity"
          subtitle="Member and application activity over time"
        >
          <div className="chart-placeholder">
            <div className="chart-placeholder-icon">
              <BarChart3 size={26} />
            </div>
            <strong>No activity data yet</strong>
            <p>Charts will populate when platform records are available.</p>
            <div className="chart-axis">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>
        </Card>
        <Card
          title="Recent applications"
          subtitle="Latest submitted applications"
          action={
            <SectionLink to="/admin/applications">View queue</SectionLink>
          }
        >
          <EmptyState
            title="No recent applications"
            description="New applications will appear here for review."
            icon={ClipboardCheckIcon}
          />
        </Card>
        <Card title="Quick links" subtitle="Go directly to common tasks">
          <div className="quick-actions-list">
            <Link to="/admin/members">
              <span className="quick-action-icon">
                <UsersRound size={18} />
              </span>
              <span>
                <strong>Member directory</strong>
                <small>Search member accounts</small>
              </span>
              <ChevronRight size={16} />
            </Link>
            <Link to="/admin/applications">
              <span className="quick-action-icon quick-action-cyan">
                <FileCheck2 size={18} />
              </span>
              <span>
                <strong>Review applications</strong>
                <small>Manage the review queue</small>
              </span>
              <ChevronRight size={16} />
            </Link>
            <Link to="/admin/reports">
              <span className="quick-action-icon quick-action-purple">
                <BarChart3 size={18} />
              </span>
              <span>
                <strong>Reports</strong>
                <small>Review platform summaries</small>
              </span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </Card>
        <Card
          title="Recent admin activity"
          subtitle="Latest actions from the admin console"
        >
          <EmptyState
            title="No audit activity"
            description="Administrative events will be recorded when the backend is connected."
            icon={Clock3}
          />
        </Card>
      </div>
    </>
  );
}
function ClipboardCheckIcon(props: any) {
  return <FileCheck2 {...props} />;
}
export function AdminTablePage() {
  const loc = useLocation();
  const cfg = adminConfig[loc.pathname] || adminConfig["/admin/members"];
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  return (
    <>
      <PageHeader
        eyebrow="ADMINISTRATION"
        title={cfg.title}
        description={cfg.description}
        action={
          loc.pathname === "/admin/investments" ? (
            <Button
              onClick={() =>
                alert(
                  "Investment record creation will be enabled after backend rules and permissions are defined.",
                )
              }
            >
              <Plus size={16} /> Add record
            </Button>
          ) : undefined
        }
      />
      <div className="admin-filter-panel">
        <label className="search-box">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${cfg.title.toLowerCase()}...`}
          />
        </label>
        <button
          className="btn btn-secondary"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={16} /> Filters
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => {
            setQuery("");
            setStatus("All statuses");
          }}
        >
          Reset
        </button>
      </div>
      {showFilters && (
        <div className="filter-expanded">
          <label className="field">
            <span>Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All statuses</option>
              <option>Submitted</option>
              <option>Under Review</option>
              <option>Approved</option>
              <option>Rejected</option>
              <option>Active</option>
            </select>
          </label>
          <p>
            Filters will apply to available records when the backend is
            connected.
          </p>
        </div>
      )}
      <Card className="table-card">
        <div className="table-empty-header">
          <div>
            <h3>{cfg.title}</h3>
            <p>
              {query || status !== "All statuses"
                ? "No records match the current filters."
                : "All records in this workspace"}
            </p>
          </div>
          <span className="table-count">0 records</span>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                {cfg.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={cfg.columns.length}>
                  <EmptyState
                    title={
                      query || status !== "All statuses"
                        ? "No matching records"
                        : cfg.empty
                    }
                    description={
                      query || status !== "All statuses"
                        ? "Try changing your search or filters."
                        : "Records will appear here when verified platform data is available."
                    }
                    icon={FileText}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="table-pagination">
          <span>Showing 0 of 0 records</span>
          <div>
            <button disabled aria-label="Previous page">
              <ChevronLeft size={16} />
            </button>
            <span className="pagination-current">{page}</span>
            <button disabled aria-label="Next page">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </Card>
    </>
  );
}
export function AdminReportsPage() {
  return (
    <>
      <PageHeader
        eyebrow="ADMINISTRATION"
        title="Reports"
        description="Review platform summaries and export authorised reports."
        action={
          <Button
            variant="secondary"
            onClick={() =>
              alert(
                "Report exports will be enabled when reporting data is connected.",
              )
            }
          >
            <Download size={16} /> Export report
          </Button>
        }
      />
      <div className="stats-grid">
        <StatCard
          label="Applications received"
          value="0"
          detail="Selected period"
          icon={FileText}
        />
        <StatCard
          label="Members approved"
          value="0"
          detail="Selected period"
          icon={BadgeCheck}
          tone="green"
        />
        <StatCard
          label="Active accounts"
          value="0"
          detail="Current total"
          icon={UsersRound}
          tone="purple"
        />
        <StatCard
          label="Investment records"
          value="0"
          detail="Verified records only"
          icon={Wallet}
          tone="amber"
        />
      </div>
      <Card
        title="Activity summary"
        subtitle="Choose a reporting period to review platform metrics"
      >
        <div className="report-filter-row">
          <label className="field">
            <span>From date</span>
            <input type="date" />
          </label>
          <label className="field">
            <span>To date</span>
            <input type="date" />
          </label>
          <Button
            onClick={() =>
              alert("Report filters will run when reporting data is connected.")
            }
          >
            Apply filters <ArrowRight size={15} />
          </Button>
        </div>
        <EmptyState
          title="No report data available"
          description="Reports will populate when platform activity is available for the selected period."
          icon={BarChart3}
        />
      </Card>
    </>
  );
}
export function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <PageHeader
        eyebrow="ADMINISTRATION"
        title="Platform settings"
        description="Manage approved branding, platform preferences and configuration."
      />
      <div className="settings-grid">
        <Card
          title="Branding"
          subtitle="Core identity settings for the platform"
        >
          <label className="field">
            <span>Company name</span>
            <input defaultValue="Lightweb Global" />
          </label>
          <label className="field">
            <span>Connected application name</span>
            <input defaultValue="LIGAP" />
          </label>
          <label className="field">
            <span>Primary brand colour</span>
            <div className="color-setting">
              <span />
              <input defaultValue="#0875F9" />
            </div>
          </label>
          <Button
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
          >
            Save branding <Check size={16} />
          </Button>
          {saved && (
            <p className="save-feedback">
              Settings saved.
            </p>
          )}
        </Card>
        <Card
          title="Platform configuration"
          subtitle="Production integrations are not yet connected"
        >
          <div className="security-row">
            <span className="security-row-icon">
              <Mail size={19} />
            </span>
            <div>
              <strong>Notification templates</strong>
              <p>
                Configure email and in-app notification content after backend
                integration.
              </p>
            </div>
            <StatusBadge status="Not configured" />
          </div>
          <div className="security-row">
            <span className="security-row-icon">
              <FileCheck2 size={19} />
            </span>
            <div>
              <strong>Policy versions</strong>
              <p>
                Approved terms and privacy policy versions will be managed here.
              </p>
            </div>
            <StatusBadge status="Not configured" />
          </div>
          <div className="security-row">
            <span className="security-row-icon">
              <ShieldCheck size={19} />
            </span>
            <div>
              <strong>Access controls</strong>
              <p>Production permissions must be enforced by the backend.</p>
            </div>
            <StatusBadge status="Pending" />
          </div>
        </Card>
      </div>
    </>
  );
}
