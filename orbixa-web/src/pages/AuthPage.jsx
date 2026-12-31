import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  FolderKanban,
  Home,
  Lock,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  Settings,
  Users,
} from 'lucide-react';
import authBg from '../assets/auth-bg.png';
import orbixaIcon from '../assets/orbixa-icon.png';

const FREE_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
  'live.com',
  'proton.me',
  'protonmail.com',
  'aol.com',
]);

const RESERVED_SLUGS = new Set(['admin', 'orbixa', 'api', 'www', 'app', 'auth', 'support']);

const INDUSTRIES = [
  'Software & Cloud',
  'Robotics & Automation',
  'Finance & Legal',
  'Healthcare & Biotech',
  'Manufacturing & Ops',
  'Research & Engineering',
  'Nonprofit / NGO',
];

const REGIONS = [
  'EU — Frankfurt',
  'US — Virginia',
  'APAC — Singapore',
  'UK — London',
  'IN — Mumbai',
];

const TEAM_SIZES = ['1–25', '26–100', '101–500', '500+'];

const COUNTRY_CODES = [
  { code: '+1', label: '+1 (US)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+41', label: '+41 (CH)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+91', label: '+91 (IN)' },
  { code: '+81', label: '+81 (JP)' },
];

const WIZARD_STEPS = [
  { num: 1, idx: '01', label: 'Company' },
  { num: 2, idx: '02', label: 'Owner' },
  { num: 3, idx: '03', label: 'Security' },
  { num: 4, idx: '04', label: 'Verify' },
  { num: 5, idx: '05', label: 'Ready' },
];

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
}

function OrbixaColorLogo({ size = 38 }) {
  return (
    <img
      src={orbixaIcon}
      alt="Orbixa"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: Math.max(7, Math.round(size * 0.28)),
        objectFit: 'cover',
        display: 'block',
        flexShrink: 0,
        boxShadow: '0 6px 18px -6px rgba(79,70,229,0.45)',
      }}
    />
  );
}

function SolidChatIcon() {
  return (
    <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fcChat" x1="0" y1="0" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <path d="M5 1h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H11l-5.5 4.2A1 1 0 0 1 4 22.4V19a3 3 0 0 1-3-3V5a4 4 0 0 1 4-4Z" fill="url(#fcChat)" />
      <circle cx="9.5" cy="10" r="1.7" fill="#fff" />
      <circle cx="14" cy="10" r="1.7" fill="#fff" />
      <circle cx="18.5" cy="10" r="1.7" fill="#fff" />
    </svg>
  );
}

function SolidProjectIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fcProj" x1="0" y1="0" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <rect x="3" y="5" width="16" height="19" rx="3.5" fill="url(#fcProj)" />
      <rect x="7" y="2" width="8" height="4.5" rx="2" fill="#818CF8" />
      <circle cx="19" cy="18.5" r="5.5" fill="#4F46E5" stroke="#EEF2FF" strokeWidth="1.6" />
      <path d="m16.7 18.6 1.6 1.6 3-3.2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SolidTeamIcon() {
  return (
    <svg width="30" height="24" viewBox="0 0 30 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fcTeam" x1="0" y1="0" x2="30" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <circle cx="15" cy="7.5" r="4" fill="url(#fcTeam)" />
      <path d="M8.5 21c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1Z" fill="url(#fcTeam)" />
      <circle cx="6.8" cy="10" r="2.8" fill="#818CF8" />
      <path d="M2 20.5c0-2.6 2-4.7 4.6-4.7.8 0 1.5.2 2.2.5-.9 1.2-1.4 2.7-1.4 4.3V21H2.8a.8.8 0 0 1-.8-.5Z" fill="#818CF8" />
      <circle cx="23.2" cy="10" r="2.8" fill="#818CF8" />
      <path d="M28 20.5c0-2.6-2-4.7-4.6-4.7-.8 0-1.5.2-2.2.5.9 1.2 1.4 2.7 1.4 4.3V21h4.6a.8.8 0 0 0 .8-.5Z" fill="#818CF8" />
    </svg>
  );
}

function MiniLandscapeThumb() {
  return (
    <svg viewBox="0 0 140 50" className="w-[106px] h-[36px] rounded-md overflow-hidden mt-1.5 shadow-xs" aria-hidden="true">
      <defs>
        <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A5B4FC" />
          <stop offset="60%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>
      <rect width="140" height="50" fill="url(#mSky)" />
      <path d="M0,36 L26,18 L52,32 L78,16 L112,34 L140,22 L140,50 L0,50 Z" fill="#475569" opacity="0.55" />
      <path d="M0,40 L34,24 L68,38 L98,20 L140,38 L140,50 L0,50 Z" fill="#1E293B" opacity="0.8" />
      <path d="M35,50 L70,34 L105,50 Z" fill="#60A5FA" opacity="0.55" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function MicrosoftMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 21 21" aria-hidden="true" className="shrink-0">
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  );
}

export default function AuthPage({
  mode,
  onModeChange,
  employees,
  onSignIn,
  onCompleteOnboarding,
  onToast,
}) {
  // ---- Sign In state ----
  const [loginMethod, setLoginMethod] = useState('password');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [forgotView, setForgotView] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // ---- Inline 5-Step Create Company Wizard state ----
  const [wizStep, setWizStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [domain, setDomain] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [teamSize, setTeamSize] = useState('26–100');
  const [region, setRegion] = useState(REGIONS[0]);

  const [ownerName, setOwnerName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [consentAuth, setConsentAuth] = useState(false);
  const [consentLegal, setConsentLegal] = useState(false);
  const [consentE2ee, setConsentE2ee] = useState(false);

  const [provisionalId] = useState(() => `org_${Math.random().toString(16).slice(2, 12)}`);
  const [txtSecret] = useState(() => Math.random().toString(16).slice(2, 18));
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [emailVerified, setEmailVerified] = useState(false);
  const [dnsChecking, setDnsChecking] = useState(false);
  const [dnsVerified, setDnsVerified] = useState(false);
  const [resolverOkCount, setResolverOkCount] = useState(0);
  const [kitDownloaded, setKitDownloaded] = useState(false);
  const [kitConfirmed, setKitConfirmed] = useState(false);
  const [wizError, setWizError] = useState('');
  const otpRefs = useRef([]);

  // Derived validations
  const slug = customSlug || slugify(companyName);
  const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  const slugReserved = Boolean(slug && RESERVED_SLUGS.has(slug));
  const slugValid = Boolean(slug && slug.length >= 2 && !slugReserved);
  const domainValid = Boolean(cleanDomain && /^[a-z0-9.-]+\.[a-z]{2,}$/.test(cleanDomain));

  const emailParts = ownerEmail.trim().toLowerCase().split('@');
  const emailDomain = emailParts.length === 2 ? emailParts[1] : '';
  const isFreeEmail = emailDomain ? FREE_DOMAINS.has(emailDomain) : false;
  const emailMatchesDomain = Boolean(emailDomain && cleanDomain && emailDomain === cleanDomain);

  const pwLen = password.length >= 12;
  const pwCase = /[A-Z]/.test(password) && /[a-z]/.test(password);
  const pwNum = /\d/.test(password);
  const pwSym = /[^A-Za-z0-9]/.test(password);
  const pwScore = [pwLen, pwCase, pwNum, pwSym].filter(Boolean).length;
  const pwValid = pwScore === 4;
  const pwMatch = Boolean(confirmPassword && password === confirmPassword);

  const txtToken = `orbixa-verify=${txtSecret}`;
  const maskedRecoveryHint = `ORBIXA-REC-${provisionalId.slice(4, 8).toUpperCase()}-••••••••-${txtSecret.slice(-4).toUpperCase()}`;
  const wizPct = wizStep * 20;
  const isSignup = mode === 'signup';

  // ---- Handlers: Sign In ----
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    const cleanEmail = loginEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLoginError('Enter your corporate work email address.');
      return;
    }
    if (loginMethod === 'otp' && !otpSent) {
      setOtpSent(true);
      onToast(`OTP delivery requires a connected backend. No email was sent to ${cleanEmail}.`);
      return;
    }
    if (loginMethod === 'otp' && otpCode.trim().length !== 6) {
      setLoginError('Enter the 6-digit verification code sent to your email.');
      return;
    }
    if (loginMethod === 'password' && loginPassword.trim().length < 4) {
      setLoginError('Enter your password.');
      return;
    }
    const found = employees.find((emp) => emp.email.toLowerCase() === cleanEmail);
    if (!found) {
      setLoginError('No matching account found. Connect a backend or create a company workspace.');
      return;
    }
    if (found.status === 'REVOKED' || found.status === 'SUSPENDED') {
      setLoginError(`This account is currently ${found.status}. Contact your Workspace Admin.`);
      return;
    }
    if (found.status === 'INVITED') {
      setLoginError('This account is pending activation. Contact your Workspace Admin.');
      return;
    }
    onSignIn(found, loginMethod === 'otp' ? 'email_otp' : 'password');
  };

  const handleSsoSignIn = (provider) => {
    const cleanEmail = loginEmail.trim().toLowerCase();
    const match = employees.find(
      (e) => e.email.toLowerCase() === cleanEmail && e.status === 'ACTIVE'
    );
    if (!match) {
      setLoginError('Enter your corporate email first to match your company SSO.');
      return;
    }
    onSignIn(match, provider);
  };

  // ---- Handlers: Inline 5-Step Create Company Wizard ----
  const goNextStep = (e) => {
    e.preventDefault();
    setWizError('');

    if (wizStep === 1) {
      if (companyName.trim().length < 2) {
        return setWizError('Enter your legal or organization display name.');
      }
      if (!slugValid) {
        return setWizError(
          slugReserved
            ? `Subdomain “${slug}” is reserved. Choose another workspace slug.`
            : 'Enter a valid workspace subdomain slug (at least 2 characters).'
        );
      }
      if (!domainValid) {
        return setWizError('Enter a valid primary business domain (e.g. company.com).');
      }
      setWizStep(2);
      return;
    }

    if (wizStep === 2) {
      if (ownerName.trim().length < 2) return setWizError('Enter the Business Owner full name.');
      if (jobTitle.trim().length < 2) return setWizError('Enter your job title or designation.');
      if (!emailDomain) return setWizError('Enter a corporate work email address.');
      if (isFreeEmail) {
        return setWizError('Free email domains (Gmail, Yahoo, Outlook) are blocked.');
      }
      if (!emailMatchesDomain) {
        return setWizError(`Work email must end in @${cleanDomain}.`);
      }
      if (phone.replace(/\D/g, '').length < 7) {
        return setWizError('Enter a valid mobile phone number.');
      }
      setWizStep(3);
      return;
    }

    if (wizStep === 3) {
      if (!pwValid) {
        return setWizError('Password must meet all 4 requirements below.');
      }
      if (!pwMatch) return setWizError('Confirm password does not match.');
      if (!consentAuth || !consentLegal || !consentE2ee) {
        return setWizError('Accept all 3 mandatory acknowledgements.');
      }
      setWizStep(4);
      onToast(`Draft tenant prepared for ${companyName.trim()}. Verify email & domain next.`);
      return;
    }

    if (wizStep === 4) {
      if (!emailVerified) return setWizError('Enter any 6 digits to verify your email.');
      if (!dnsVerified) return setWizError('Click "Verify DNS" to confirm domain ownership.');
      setWizStep(5);
      return;
    }
  };

  const handleOtpChange = (idx, value) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = clean;
    setOtpDigits(next);
    if (clean && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
    if (next.every((d) => d.length === 1)) {
      setEmailVerified(true);
      onToast(`Owner email ${ownerEmail.trim().toLowerCase()} verified (preview mode).`);
    } else {
      setEmailVerified(false);
    }
  };

  const handleOtpPaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!text) return;
    e.preventDefault();
    const next = text.padEnd(6, '').split('').slice(0, 6);
    setOtpDigits(next);
    if (text.length === 6) {
      setEmailVerified(true);
      onToast(`Owner email ${ownerEmail.trim().toLowerCase()} verified (preview mode).`);
    }
  };

  const handleVerifyDns = () => {
    setDnsChecking(true);
    setResolverOkCount(12);
    setTimeout(() => setResolverOkCount(24), 220);
    setTimeout(() => {
      setResolverOkCount(30);
      setDnsChecking(false);
      setDnsVerified(true);
      setWizError('');
      onToast(`DNS TXT verified for ${cleanDomain} (30/30 resolvers · preview mode).`);
    }, 580);
  };

  const handleDownloadKit = () => {
    const content = [
      'ORBIXA — OWNER EMERGENCY RECOVERY KIT (LOCAL PREVIEW)',
      '======================================================',
      `Organization: ${companyName.trim()}`,
      `Workspace URL: ${slug}.orbixa.app`,
      `Provisional Tenant ID: ${provisionalId}`,
      `Primary Domain: ${cleanDomain}`,
      `Data Residency: ${region}`,
      `Owner: ${ownerName.trim()} (${ownerEmail.trim().toLowerCase()})`,
      `Recovery Hint: ${maskedRecoveryHint}`,
      `Generated: ${new Date().toISOString()}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orbixa-recovery-kit-${slug || 'tenant'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setKitDownloaded(true);
    onToast(`Downloaded recovery kit for ${slug}.orbixa.app.`);
  };

  const handleLaunchTenant = () => {
    if (!kitDownloaded || !kitConfirmed) {
      return setWizError('Download your recovery kit and confirm offline backup to continue.');
    }
    onCompleteOnboarding({
      companyName: companyName.trim(),
      slug,
      domain: cleanDomain,
      industry,
      teamSize,
      region,
      ownerName: ownerName.trim(),
      jobTitle: jobTitle.trim(),
      ownerEmail: ownerEmail.trim().toLowerCase(),
      phone: `${countryCode} ${phone.trim()}`,
      orgId: provisionalId,
      txtToken,
    });
  };

  const strengthColor = (barIdx) => {
    if (pwScore === 0 || barIdx >= pwScore) return '#E2E8F0';
    if (pwScore <= 1) return '#E11D48';
    if (pwScore === 2) return '#D97706';
    if (pwScore === 3) return '#0284C7';
    return '#0D9488';
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden relative overflow-x-hidden flex items-center justify-center bg-[#EEF2FF]">
      {/* User-supplied full-bleed background image */}
      <img
        src={authBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 py-5 lg:py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center lg:h-full">
        {/* ==================== LEFT SIDE: BRIGHT BRAND + ANIMATED 3D APP SHOWCASE ==================== */}
        <section className="lg:col-span-7 flex flex-col justify-between gap-4 xl:gap-5 lg:pr-4 lg:max-h-[calc(100vh-2rem)]">
          {/* Top Brand */}
          <div className="flex items-center gap-2.5">
            <OrbixaColorLogo size={34} />
            <span className="disp text-[25px] tracking-[-0.03em] text-[#0B1230]" style={{ fontWeight: 800 }}>
              ORBIXA
            </span>
          </div>

          {/* Crisp Display Headline + 3 Filled Feature Icons */}
          <div className="space-y-3">
            <h1
              className="disp text-[36px] sm:text-[42px] xl:text-[50px] text-[#0B1230] leading-[1.03] tracking-[-0.04em]"
              style={{ fontWeight: 800 }}
            >
              Chat. Collaborate.
              <br />
              Get Things{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(120deg, #4F46E5 0%, #6D28D9 60%, #4338CA 100%)',
                }}
              >
                Done.
              </span>
            </h1>
            <p className="text-[14.5px] xl:text-[16px] text-slate-700 leading-[1.42] max-w-[470px] font-medium">
              Your all-in-one workspace for seamless communication and project management.
            </p>

            {/* 3 Clean Filled Feature Icons (no boxes, hairline dividers) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-0.5">
              {[
                { Icon: SolidChatIcon, label: 'Smart\nChat' },
                { Icon: SolidProjectIcon, label: 'Project\nManagement' },
                { Icon: SolidTeamIcon, label: 'Team\nCollaboration' },
              ].map((feat, idx) => {
                const FeatIcon = feat.Icon;
                return (
                  <div key={feat.label} className="flex items-center gap-6">
                    <div className="flex flex-col items-center text-center gap-1.5 w-[76px]">
                      <FeatIcon />
                      <span className="text-[11px] leading-[1.18] font-semibold text-slate-800 whitespace-pre-line">
                        {feat.label}
                      </span>
                    </div>
                    {idx < 2 && <span className="hidden sm:block h-10 w-px bg-indigo-300/60" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tilted Animated 3D Floating Workspace Mockup + Glossy Translucent Ribbon & Icons */}
          <div className="relative pt-2 pb-2 max-w-[590px]">
            {/* Sculpted Multi-Layer Glossy Translucent Ribbon Swooping Cleanly Behind Mockup */}
            <svg
              viewBox="0 0 760 360"
              aria-hidden="true"
              className="auth-ribbon-drift hidden sm:block absolute -left-14 -top-12 w-[122%] h-[132%] pointer-events-none z-0"
            >
              <defs>
                <linearGradient id="ribBody" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.65" />
                  <stop offset="38%" stopColor="#818CF8" stopOpacity="0.38" />
                  <stop offset="72%" stopColor="#60A5FA" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.62" />
                </linearGradient>
                <linearGradient id="ribSpec" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.72" />
                </linearGradient>
              </defs>
              {/* Soft outer ribbon sweep */}
              <path
                d="M16,238 C-14,190 54,162 128,176 C220,194 420,90 538,54 C622,28 656,70 618,124 C570,192 496,248 418,284"
                fill="none"
                stroke="url(#ribBody)"
                strokeWidth="26"
                strokeLinecap="round"
              />
              {/* Delicate glossy specular glass edge */}
              <path
                d="M16,238 C-14,190 54,162 128,176 C220,194 420,90 538,54 C622,28 656,70 618,124 C570,192 496,248 418,284"
                fill="none"
                stroke="url(#ribSpec)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Floating Soft-3D Glass Icon Tiles */}
            <div
              aria-hidden="true"
              className="auth-float-a hidden sm:flex absolute -top-12 right-[1%] w-[58px] h-[52px] rounded-[18px] items-center justify-center text-white shadow-[0_18px_32px_-8px_rgba(79,70,229,0.55)] z-20 rotate-[10deg]"
              style={{ background: 'linear-gradient(145deg, #818CF8 0%, #6366F1 55%, #5B21B6 100%)' }}
            >
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="auth-float-b hidden sm:flex absolute top-[12%] -right-14 w-[52px] h-[52px] rounded-[16px] bg-white/95 border border-white items-center justify-center shadow-[0_18px_36px_-10px_rgba(79,70,229,0.28)] z-20 rotate-[10deg]"
            >
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white">
                <Check size={16} strokeWidth={3} />
              </span>
            </div>
            <div
              aria-hidden="true"
              className="auth-float-a hidden sm:flex absolute bottom-[26%] -right-12 w-[50px] h-[50px] rounded-[16px] bg-white/95 border border-white items-center justify-center text-indigo-600 shadow-[0_18px_36px_-10px_rgba(59,130,246,0.28)] z-20 -rotate-[6deg]"
              style={{ animationDelay: '1.2s' }}
            >
              <Users size={21} className="text-indigo-600" />
            </div>
            <div
              aria-hidden="true"
              className="auth-plane-glide hidden sm:flex absolute bottom-[4%] -right-6 w-11 h-11 items-center justify-center z-20"
            >
              <Send size={28} className="fill-indigo-500/85 text-indigo-700 drop-shadow-md" />
            </div>

            {/* Tilted Live App Mockup */}
            <div className="auth-tilt-float relative z-10 rounded-[22px] bg-white/95 border-2 border-white shadow-[0_30px_65px_-20px_rgba(49,46,129,0.28),0_6px_18px_rgba(15,23,42,0.06)] overflow-hidden grid grid-cols-[112px_1fr] backdrop-blur-md">
              {/* Mini Dark Sidebar */}
              <div
                className="p-3.5 flex flex-col gap-2 text-white"
                style={{ background: 'linear-gradient(180deg, #1E1B4B 0%, #17153B 100%)' }}
              >
                <div className="pb-2 flex justify-center">
                  <OrbixaColorLogo size={22} />
                </div>
                {[
                  { icon: Home, label: 'Home', active: true },
                  { icon: MessageSquare, label: 'Chat' },
                  { icon: ClipboardCheck, label: 'Projects' },
                  { icon: Users, label: 'Team' },
                  { icon: FileText, label: 'Files' },
                  { icon: Settings, label: 'Settings' },
                ].map((nav) => {
                  const Icon = nav.icon;
                  return (
                    <div
                      key={nav.label}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-[10px] font-medium ${
                        nav.active
                          ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-xs'
                          : 'text-indigo-200/75'
                      }`}
                    >
                      <Icon size={11.5} />
                      <span className="truncate">{nav.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Mini Light Workspace Pane */}
              <div className="p-3 space-y-2 bg-gradient-to-br from-white to-indigo-50/35">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-1 max-w-[235px] h-7.5 px-3 rounded-full bg-slate-100/90 border border-slate-200/60 text-[10px] text-slate-400">
                    <Search size={11} />
                    <span>Search anything…</span>
                  </div>
                  <div className="flex items-center shrink-0">
                    {[
                      ['PS', '#4F46E5'],
                      ['AR', '#0284C7'],
                      ['VK', '#0D9488'],
                    ].map(([ini, col], idx) => (
                      <span
                        key={ini}
                        className={`w-6.5 h-6.5 rounded-full text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-white ${idx > 0 ? '-ml-1.5' : ''}`}
                        style={{ background: col }}
                      >
                        {ini}
                      </span>
                    ))}
                    <span className="-ml-1.5 w-6.5 h-6.5 rounded-full bg-indigo-100 text-indigo-700 text-[8px] font-bold flex items-center justify-center ring-2 ring-white">
                      +3
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Team Chat preview with scenic miniature landscape thumbnail */}
                  <div className="space-y-2.5">
                    <div className="text-[11px] font-bold text-slate-900">Team Chat</div>
                    {[
                      { ini: 'PS', col: '#4F46E5', title: 'Project updates', msg: 'Great progress!', time: '10:24 AM' },
                      { ini: 'AR', col: '#0284C7', title: 'Design looks amazing', msg: 'Approved for review', time: '09:50 AM' },
                      { ini: 'VK', col: '#0D9488', title: "Let's sync later today.", msg: '', time: '09:20 AM', thumb: true },
                    ].map((c) => (
                      <div key={c.title} className="flex items-start gap-2">
                        <span
                          className="w-6.5 h-6.5 rounded-full text-white text-[8px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: c.col }}
                        >
                          {c.ini}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-1 items-baseline">
                            <span className="text-[9.5px] font-bold text-slate-800 truncate">{c.title}</span>
                            <span className="text-[7.5px] text-slate-400 shrink-0">{c.time}</span>
                          </div>
                          {c.msg && <div className="text-[8.5px] text-slate-500 truncate">{c.msg}</div>}
                          {c.thumb && <MiniLandscapeThumb />}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* My Projects preview */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-900">My Projects</span>
                      <span className="text-[8.5px] font-semibold text-indigo-600">View all →</span>
                    </div>
                    {[
                      { name: 'Website Redesign', status: 'On Track', pct: 70, bar: '#10B981', dot: '#10B981', bg: '#ECFDF5', ic: FolderKanban, icCol: '#059669' },
                      { name: 'Mobile App Launch', status: 'In Progress', pct: 40, bar: '#4F46E5', dot: '#3B82F6', bg: '#EEF2FF', ic: ClipboardCheck, icCol: '#4F46E5' },
                      { name: 'Q4 Strategy', status: 'Not Started', pct: 0, bar: '#CBD5E1', dot: '#94A3B8', bg: '#F1F5F9', ic: FileText, icCol: '#64748B' },
                    ].map((p) => {
                      const PIcon = p.ic;
                      return (
                        <div
                          key={p.name}
                          className="p-2.5 rounded-xl bg-white border border-slate-100 shadow-[0_2px_6px_rgba(15,23,42,0.03)] space-y-1.5"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-6.5 h-6.5 rounded-lg flex items-center justify-center shrink-0"
                              style={{ background: p.bg, color: p.icCol }}
                            >
                              <PIcon size={12} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-[9.5px] font-bold text-slate-900 truncate">{p.name}</div>
                              <div className="flex items-center gap-1 text-[8px] text-slate-500">
                                <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.dot }} />
                                {p.status}
                              </div>
                            </div>
                          </div>
                          {p.pct > 0 && (
                            <div className="flex items-center gap-1.5">
                              <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                <div className="h-full rounded-full" style={{ width: `${p.pct}%`, background: p.bar }} />
                              </div>
                              <span className="text-[8px] font-bold text-slate-700 mono">{p.pct}%</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Brand Line OR Inline Step Indicator */}
          <div className="flex items-center justify-between gap-4 pt-1">
            {!isSignup ? (
              <div className="flex items-center gap-2.5 text-[11.5px] text-slate-600">
                <span className="w-6 h-px bg-slate-400/70 inline-block" />
                <span>
                  Built for Teams. Powered by <strong className="text-indigo-700 font-bold">ORBIXA.</strong>
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/80 border border-indigo-200/80 shadow-xs backdrop-blur-sm">
                {WIZARD_STEPS.map((st) => {
                  const done = wizStep > st.num;
                  const active = wizStep === st.num;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      disabled={st.num > wizStep}
                      onClick={() => {
                        if (st.num < wizStep) {
                          setWizError('');
                          setWizStep(st.num);
                        }
                      }}
                      className={st.num < wizStep ? 'cursor-pointer' : 'cursor-default'}
                    >
                      <span
                        className={`block h-2 rounded-full transition-all ${
                          active ? 'w-7 bg-indigo-600' : done ? 'w-2 bg-emerald-500' : 'w-2 bg-indigo-200'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="mono text-[10px] font-bold text-slate-700 pl-1.5">
                  {WIZARD_STEPS[wizStep - 1].idx} · {WIZARD_STEPS[wizStep - 1].label}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* ==================== RIGHT SIDE: ROCK-SOLID FIXED-WIDTH CARD (ZERO JUMP) ==================== */}
        <main className="lg:col-span-5 flex justify-center lg:justify-center items-center">
          <section className="w-full max-w-[488px] bg-white/95 backdrop-blur-md rounded-[30px] border border-white shadow-[0_32px_80px_-28px_rgba(79,70,229,0.22),0_4px_18px_rgba(15,23,42,0.04)] overflow-hidden">
          {/* Integrated 2-Tab Underline Header (Activate Invite REMOVED) */}
            <div className="px-6 pt-4 border-b border-slate-100 flex items-center gap-7">
              {[
                { id: 'login', label: 'Sign In' },
                { id: 'signup', label: 'Create Company' },
              ].map((tab) => {
                const on = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onModeChange(tab.id);
                      setForgotView(false);
                      setLoginError('');
                      setWizError('');
                    }}
                    className={`relative pb-3 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                      on ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    {tab.label}
                    {on && (
                      <span
                        className="absolute left-0 right-0 bottom-[-1px] h-[2.5px] rounded-full"
                        style={{ background: 'linear-gradient(90deg, #4F46E5, #7C3AED)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-6">
              {/* ==================== TAB 1: SIGN IN (SSO + OR BELOW SIGN IN) ==================== */}
              {mode === 'login' && !forgotView && (
                <div key="login" className="auth-panel-in space-y-3.5">
                  <div>
                    <h2
                      className="disp text-[28px] text-[#0B1230] tracking-[-0.035em]"
                      style={{ fontWeight: 800 }}
                    >
                      Welcome back
                    </h2>
                    <p className="text-[13px] text-slate-500 mt-0.5">
                      Access your workspace and stay connected.
                    </p>
                  </div>

                  {/* Vibrant Rounded Pill Toggle: Password | Email OTP */}
                  <div className="p-1 rounded-full bg-indigo-50/80 border border-indigo-100 grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginMethod('password');
                        setOtpSent(false);
                        setLoginError('');
                      }}
                      className={`h-9 rounded-full inline-flex items-center justify-center gap-1.5 text-[12px] font-semibold transition-all ${
                        loginMethod === 'password'
                          ? 'text-white shadow-[0_6px_16px_-6px_rgba(79,70,229,0.6)]'
                          : 'text-slate-600 hover:text-indigo-700'
                      }`}
                      style={
                        loginMethod === 'password'
                          ? { background: 'linear-gradient(120deg, #4F46E5 0%, #6D28D9 100%)' }
                          : undefined
                      }
                    >
                      <Lock size={13} /> Password
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginMethod('otp');
                        setLoginError('');
                      }}
                      className={`h-9 rounded-full inline-flex items-center justify-center gap-1.5 text-[12px] font-semibold transition-all ${
                        loginMethod === 'otp'
                          ? 'text-white shadow-[0_6px_16px_-6px_rgba(79,70,229,0.6)]'
                          : 'text-slate-600 hover:text-indigo-700'
                      }`}
                      style={
                        loginMethod === 'otp'
                          ? { background: 'linear-gradient(120deg, #4F46E5 0%, #6D28D9 100%)' }
                          : undefined
                      }
                    >
                      <Mail size={13} /> Email OTP
                    </button>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-3">
                    <div>
                      <label className="text-[12px] font-semibold text-slate-800 block mb-1">
                        Work Email
                      </label>
                      <div className="relative">
                        <Mail
                          size={14}
                          className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                        />
                        <input
                          type="email"
                          className="field-inp !h-10 !pl-10 !rounded-xl !bg-slate-50/70"
                          placeholder="you@company.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    {loginMethod === 'password' ? (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[12px] font-semibold text-slate-800">
                            Password
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setForgotView(true);
                              setForgotEmail(loginEmail);
                              setForgotSent(false);
                            }}
                            className="text-[11.5px] font-semibold text-indigo-600 hover:text-indigo-800"
                          >
                            Forgot?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock
                            size={14}
                            className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                          />
                          <input
                            type="password"
                            className="field-inp !h-10 !pl-10 !rounded-xl !bg-slate-50/70"
                            placeholder="Enter your password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                          />
                        </div>
                      </div>
                    ) : otpSent ? (
                      <div>
                        <label className="text-[12px] font-semibold text-slate-800 block mb-1">
                          6-Digit Email OTP
                        </label>
                        <input
                          className="field-inp !h-10 !rounded-xl mono tracking-[0.3em] text-center"
                          maxLength={6}
                          placeholder="000000"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                        />
                      </div>
                    ) : null}

                    {loginError && (
                      <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11.5px] text-rose-800 font-medium">
                        {loginError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full h-[46px] rounded-2xl text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_14px_30px_-8px_rgba(79,70,229,0.65)] hover:opacity-95 active:scale-[0.99] transition-all"
                      style={{ background: 'linear-gradient(115deg, #4338CA 0%, #5B21B6 55%, #7C3AED 100%)' }}
                    >
                      <Send size={15} />
                      {loginMethod === 'otp' && !otpSent ? 'Send Code' : 'Sign In'}
                      <ArrowRight size={15} />
                    </button>
                  </form>

                  <div className="flex items-center gap-3 text-[10.5px] font-semibold text-slate-400 pt-0.5">
                    <span className="flex-1 h-px bg-slate-200/80" />
                    <span>OR</span>
                    <span className="flex-1 h-px bg-slate-200/80" />
                  </div>

                  {/* Full-Color Google & Microsoft SSO Buttons (moved BELOW Sign In) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleSsoSignIn('google_oidc')}
                      className="h-10 px-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30 shadow-[0_1px_3px_rgba(15,23,42,0.04)] inline-flex items-center justify-center gap-2 text-[12px] font-semibold text-slate-800 transition-all whitespace-nowrap"
                    >
                      <GoogleMark /> Continue with Google
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSsoSignIn('entra_oidc')}
                      className="h-10 px-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30 shadow-[0_1px_3px_rgba(15,23,42,0.04)] inline-flex items-center justify-center gap-2 text-[12px] font-semibold text-slate-800 transition-all whitespace-nowrap"
                    >
                      <MicrosoftMark /> Continue with Microsoft
                    </button>
                  </div>
                </div>
              )}

              {/* ==================== FORGOT PASSWORD ==================== */}
              {mode === 'login' && forgotView && (
                <div key="forgot" className="auth-panel-in space-y-4">
                  <button
                    type="button"
                    onClick={() => setForgotView(false)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 hover:text-slate-900"
                  >
                    <ArrowLeft size={13} /> Back
                  </button>
                  <div>
                    <h2 className="disp text-[24px] text-[#0B1230]">Reset password</h2>
                    <p className="text-[13px] text-slate-500 mt-1">
                      We&apos;ll send a single-use reset link to your corporate email.
                    </p>
                  </div>
                  {forgotSent ? (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-emerald-800 text-[12.5px] font-medium">
                      <CheckCircle2 size={16} className="shrink-0" />
                      Reset link queued for {forgotEmail}.
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!forgotEmail.includes('@')) return;
                        setForgotSent(true);
                        onToast(`Reset instructions queued for ${forgotEmail.trim()}.`);
                      }}
                      className="space-y-3"
                    >
                      <input
                        type="email"
                        required
                        className="field-inp !h-11 !rounded-xl"
                        placeholder="you@company.com"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                      />
                      <button
                        type="submit"
                        className="w-full h-11 rounded-xl text-white font-semibold"
                        style={{ background: 'linear-gradient(115deg, #4338CA 0%, #6D28D9 100%)' }}
                      >
                        Send Reset Link
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* ==================== TAB 2: INLINE 5-STEP CREATE COMPANY ==================== */}
              {mode === 'signup' && (
                <div key={`wiz-${wizStep}`} className="auth-panel-in space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="mono text-[9.5px] font-bold text-indigo-600 tracking-wider">
                        STEP {wizStep} OF 5
                      </span>
                      <span className="mono text-[9.5px] font-semibold text-slate-400">
                        {wizPct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-indigo-50 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${wizPct}%`,
                          background:
                            wizStep === 5
                              ? 'linear-gradient(90deg, #0D9488, #10B981)'
                              : 'linear-gradient(90deg, #4F46E5, #7C3AED)',
                        }}
                      />
                    </div>
                  </div>

                  {/* STEP 1 OF 5 */}
                  {wizStep === 1 && (
                    <form onSubmit={goNextStep} className="space-y-3.5">
                      <div>
                        <h2 className="disp text-[23px] text-[#0B1230]">Your company</h2>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          Private workspace, invisible to every other company.
                        </p>
                      </div>

                      <div>
                        <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                          Company Name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          className="field-inp !h-10 !rounded-xl"
                          placeholder="e.g. Acme Robotics"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <label className="text-[11.5px] font-semibold text-slate-700">
                              Slug <span className="text-rose-600">*</span>
                            </label>
                            {slug && (
                              <span className={`mono text-[9px] font-bold ${slugValid ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {slugReserved ? 'Reserved' : slugValid ? 'Available' : 'Short'}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-indigo-600 focus-within:bg-white overflow-hidden">
                            <input
                              className="flex-1 min-w-0 h-10 px-2.5 bg-transparent border-none text-[12px] mono text-slate-900"
                              placeholder={slugify(companyName) || 'acme'}
                              value={customSlug}
                              onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                            />
                            <span className="px-2 mono text-[9.5px] text-slate-500 border-l border-slate-200 bg-slate-100 h-10 flex items-center shrink-0">
                              .orbixa.app
                            </span>
                          </div>
                        </div>

                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Primary Domain <span className="text-rose-600">*</span>
                          </label>
                          <input
                            className="field-inp !h-10 !rounded-xl mono text-[12px]"
                            placeholder="company.com"
                            value={domain}
                            onChange={(e) => setDomain(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Industry <span className="text-rose-600">*</span>
                          </label>
                          <select className="field-inp !h-10 !rounded-xl !pr-7 text-[12px]" value={industry} onChange={(e) => setIndustry(e.target.value)}>
                            {INDUSTRIES.map((ind) => <option key={ind}>{ind}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Data Region <span className="text-rose-600">*</span>
                          </label>
                          <select className="field-inp !h-10 !rounded-xl !pr-7 text-[12px]" value={region} onChange={(e) => setRegion(e.target.value)}>
                            {REGIONS.map((reg) => <option key={reg}>{reg}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[11.5px] font-semibold text-slate-700 block mb-1.5">
                          Team Size <span className="text-rose-600">*</span>
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {TEAM_SIZES.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => setTeamSize(sz)}
                              className={`py-2 rounded-xl border mono text-[11px] font-bold transition-all ${
                                teamSize === sz
                                  ? 'bg-indigo-50 border-indigo-600 text-indigo-700'
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      {wizError && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11.5px] text-rose-800 font-medium">{wizError}</div>
                      )}

                      <div className="pt-1.5">
                        <button
                          type="submit"
                          className="w-full h-[46px] rounded-2xl text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_-8px_rgba(79,70,229,0.58)] hover:opacity-95 active:scale-[0.99] transition-all"
                          style={{ background: 'linear-gradient(115deg, #4338CA 0%, #5B21B6 55%, #7C3AED 100%)' }}
                        >
                          Continue to Owner Profile <ArrowRight size={15} />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 2 OF 5 */}
                  {wizStep === 2 && (
                    <form onSubmit={goNextStep} className="space-y-3.5">
                      <div>
                        <h2 className="disp text-[23px] text-[#0B1230]">Owner profile</h2>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          Primary account for {companyName || 'your company'}.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Full Name <span className="text-rose-600">*</span>
                          </label>
                          <input className="field-inp !h-10 !rounded-xl" placeholder="Full legal name" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
                        </div>
                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Designation <span className="text-rose-600">*</span>
                          </label>
                          <input className="field-inp !h-10 !rounded-xl" placeholder="Founder / CEO" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11.5px] font-semibold text-slate-700">
                            Work Email <span className="text-rose-600">*</span>
                          </label>
                          {emailDomain && (
                            <span className={`mono text-[9px] font-bold ${isFreeEmail || (domainValid && !emailMatchesDomain) ? 'text-rose-600' : 'text-emerald-600'}`}>
                              {isFreeEmail ? 'Blocked' : emailMatchesDomain ? '✓ Matched' : `@${cleanDomain}`}
                            </span>
                          )}
                        </div>
                        <input
                          type="email"
                          className="field-inp !h-10 !rounded-xl"
                          placeholder={cleanDomain ? `you@${cleanDomain}` : 'you@company.com'}
                          value={ownerEmail}
                          onChange={(e) => setOwnerEmail(e.target.value)}
                        />
                      </div>

                      <div>
                        <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                          Mobile Phone <span className="text-rose-600">*</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <select
                            className="field-inp !w-[116px] !h-10 !rounded-xl !px-2.5 mono text-[11.5px] shrink-0"
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            aria-label="Country code"
                          >
                            {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                          </select>
                          <input type="tel" className="field-inp !h-10 !rounded-xl mono" placeholder="555 019 2834" value={phone} onChange={(e) => setPhone(e.target.value)} />
                        </div>
                      </div>

                      {wizError && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11.5px] text-rose-800 font-medium">{wizError}</div>
                      )}

                      <div className="flex items-center gap-2.5 pt-1.5">
                        <button type="button" onClick={() => { setWizError(''); setWizStep(1); }} className="btn-lt !h-[44px] !px-4 !rounded-2xl shrink-0">
                          <ArrowLeft size={14} /> Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 h-[44px] rounded-2xl text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_-8px_rgba(79,70,229,0.55)]"
                          style={{ background: 'linear-gradient(115deg, #4338CA 0%, #6D28D9 100%)' }}
                        >
                          Continue to Security <ArrowRight size={14} />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 3 OF 5 */}
                  {wizStep === 3 && (
                    <form onSubmit={goNextStep} className="space-y-3.5">
                      <div>
                        <h2 className="disp text-[23px] text-[#0B1230]">Security &amp; consents</h2>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          Strong password and mandatory Owner MFA.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Password <span className="text-rose-600">*</span>
                          </label>
                          <input type="password" className="field-inp !h-10 !rounded-xl" placeholder="Min 12 chars" value={password} onChange={(e) => setPassword(e.target.value)} />
                          <div className="grid grid-cols-4 gap-1 mt-1.5">
                            {[0, 1, 2, 3].map((i) => <span key={i} className="h-1 rounded-full transition-colors" style={{ background: strengthColor(i) }} />)}
                          </div>
                        </div>
                        <div>
                          <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">
                            Confirm <span className="text-rose-600">*</span>
                          </label>
                          <input type="password" className="field-inp !h-10 !rounded-xl" placeholder="Repeat" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-x-3 gap-y-1 mono text-[9.5px]">
                        <span className={pwLen ? 'text-emerald-700 font-bold' : 'text-slate-400'}>{pwLen ? '✓' : '○'} 12+ chars</span>
                        <span className={pwCase ? 'text-emerald-700 font-bold' : 'text-slate-400'}>{pwCase ? '✓' : '○'} Upper/lower</span>
                        <span className={pwNum ? 'text-emerald-700 font-bold' : 'text-slate-400'}>{pwNum ? '✓' : '○'} Number</span>
                        <span className={pwSym ? 'text-emerald-700 font-bold' : 'text-slate-400'}>{pwSym ? '✓' : '○'} Symbol</span>
                      </div>

                      <div className="px-3.5 py-2.5 rounded-xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-800">
                          <Lock size={14} className="text-teal-700" /> Mandatory Owner MFA
                        </span>
                        <button type="button" disabled role="switch" aria-checked="true" aria-label="Mandatory Owner MFA locked on" className="hw-sw on opacity-95 !cursor-not-allowed" />
                      </div>

                      <div className="space-y-2 text-[11.5px] text-slate-700">
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input type="checkbox" checked={consentAuth} onChange={(e) => setConsentAuth(e.target.checked)} className="mt-0.5 accent-indigo-600 w-4 h-4 shrink-0" />
                          <span>Authorized to register &amp; administer this organization. <span className="text-rose-600">*</span></span>
                        </label>
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input type="checkbox" checked={consentLegal} onChange={(e) => setConsentLegal(e.target.checked)} className="mt-0.5 accent-indigo-600 w-4 h-4 shrink-0" />
                          <span>Agree to Terms, Privacy Policy &amp; DPA. <span className="text-rose-600">*</span></span>
                        </label>
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input type="checkbox" checked={consentE2ee} onChange={(e) => setConsentE2ee(e.target.checked)} className="mt-0.5 accent-indigo-600 w-4 h-4 shrink-0" />
                          <span>Staff added by Owner/Admin only, E2EE key loss is unrecoverable. <span className="text-rose-600">*</span></span>
                        </label>
                      </div>

                      {wizError && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11.5px] text-rose-800 font-medium">{wizError}</div>
                      )}

                      <div className="flex items-center gap-2.5 pt-1.5">
                        <button type="button" onClick={() => { setWizError(''); setWizStep(2); }} className="btn-lt !h-[44px] !px-4 !rounded-2xl shrink-0">
                          <ArrowLeft size={14} /> Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 h-[44px] rounded-2xl text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_-8px_rgba(79,70,229,0.55)]"
                          style={{ background: 'linear-gradient(115deg, #4338CA 0%, #6D28D9 100%)' }}
                        >
                          Continue to Verification <ArrowRight size={14} />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 4 OF 5 */}
                  {wizStep === 4 && (
                    <form onSubmit={goNextStep} className="space-y-3.5">
                      <div>
                        <h2 className="disp text-[23px] text-[#0B1230]">Verify email &amp; domain</h2>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          Confirm ownership of {cleanDomain}.
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-100 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-bold text-slate-900">Email OTP</span>
                          <span className={`pill-badge ${emailVerified ? 'pill-em' : 'pill-am'}`}>
                            {emailVerified ? '✓ VERIFIED' : '6 DIGITS'}
                          </span>
                        </div>
                        <div className="grid grid-cols-6 gap-2" onPaste={handleOtpPaste}>
                          {otpDigits.map((digit, i) => (
                            <input
                              key={i}
                              ref={(el) => { otpRefs.current[i] = el; }}
                              inputMode="numeric"
                              maxLength={1}
                              value={digit}
                              onChange={(e) => handleOtpChange(i, e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Backspace' && !otpDigits[i] && i > 0) otpRefs.current[i - 1]?.focus();
                              }}
                              className="h-11 rounded-lg border border-slate-200 bg-white text-center mono text-[17px] font-bold text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                              aria-label={`OTP digit ${i + 1}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-100 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-bold text-slate-900 truncate">
                            DNS TXT · {cleanDomain}
                          </span>
                          <button
                            type="button"
                            disabled={dnsChecking || dnsVerified}
                            onClick={handleVerifyDns}
                            className="btn-ind !h-8 !px-3 !text-[11px] !rounded-lg shrink-0"
                          >
                            <RefreshCw size={12} className={dnsChecking ? 'animate-spin' : ''} />
                            {dnsVerified ? 'Verified' : dnsChecking ? 'Checking…' : 'Verify DNS'}
                          </button>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#0E121B] text-white flex items-center justify-between gap-2">
                          <code className="mono text-[10.5px] text-emerald-300 truncate">{txtToken}</code>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(txtToken).catch(() => {});
                              onToast('Copied DNS TXT value.');
                            }}
                            className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 mono text-[9.5px] font-semibold inline-flex items-center gap-1 shrink-0"
                          >
                            <Copy size={11} /> Copy
                          </button>
                        </div>
                        <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(30, minmax(0, 1fr))' }}>
                          {Array.from({ length: 30 }).map((_, idx) => (
                            <span
                              key={idx}
                              className="h-2.5 rounded-[2px] transition-colors"
                              style={{ background: idx < resolverOkCount ? '#10B981' : dnsChecking ? '#F59E0B' : '#E2E8F0' }}
                            />
                          ))}
                        </div>
                      </div>

                      {wizError && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11.5px] text-rose-800 font-medium">{wizError}</div>
                      )}

                      <div className="flex items-center gap-2.5 pt-1.5">
                        <button type="button" onClick={() => { setWizError(''); setWizStep(3); }} className="btn-lt !h-[44px] !px-4 !rounded-2xl shrink-0">
                          <ArrowLeft size={14} /> Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 h-[44px] rounded-2xl text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_-8px_rgba(79,70,229,0.55)]"
                          style={{ background: 'linear-gradient(115deg, #4338CA 0%, #6D28D9 100%)' }}
                        >
                          Continue to Recovery Kit <ArrowRight size={14} />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 5 OF 5 */}
                  {wizStep === 5 && (
                    <div className="space-y-4">
                      <div>
                        <h2 className="disp text-[23px] text-[#0B1230]">Workspace ready</h2>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          Save your recovery kit offline, then launch.
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#0E121B] text-white grid grid-cols-2 gap-2.5 mono text-[10px]">
                        <div>
                          <div className="text-slate-400 text-[8.5px]">TENANT ID</div>
                          <div className="text-white font-bold truncate">{provisionalId}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-[8.5px]">ISOLATION</div>
                          <div className="text-emerald-400 font-bold">RLS: FORCED</div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-100 space-y-2.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 mono text-[10.5px] font-bold text-slate-900 truncate">
                            {maskedRecoveryHint}
                          </div>
                          <button type="button" onClick={handleDownloadKit} className="btn-lt !h-9 !px-3 !rounded-lg shrink-0">
                            {kitDownloaded ? <Check size={14} className="text-emerald-700" /> : <Download size={14} />}
                            .txt
                          </button>
                        </div>
                        <label className="flex items-center gap-2.5 text-[12px] font-semibold text-slate-800 cursor-pointer">
                          <input type="checkbox" checked={kitConfirmed} onChange={(e) => setKitConfirmed(e.target.checked)} className="w-4 h-4 accent-indigo-600" />
                          I saved my recovery kit offline.
                        </label>
                      </div>

                      {wizError && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11.5px] text-rose-800 font-medium">{wizError}</div>
                      )}

                      <div className="flex items-center gap-2.5 pt-1.5">
                        <button type="button" onClick={() => { setWizError(''); setWizStep(4); }} className="btn-lt !h-[44px] !px-4 !rounded-2xl shrink-0">
                          <ArrowLeft size={14} /> Back
                        </button>
                        <button
                          type="button"
                          onClick={handleLaunchTenant}
                          className="flex-1 h-[44px] rounded-2xl text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_-8px_rgba(79,70,229,0.55)]"
                          style={{ background: 'linear-gradient(115deg, #4338CA 0%, #6D28D9 100%)' }}
                        >
                          Launch Workspace <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
