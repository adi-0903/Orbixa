import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Globe,
  ImagePlus,
  KeyRound,
  Lock,
  MapPin,
  Phone,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { INITIAL_INVOICES, PLANS } from '../data/mockData';

export default function CompanySettingsPage({
  workspace,
  currentUser,
  employees,
  onUpdateWorkspace,
  onSwitchPlan,
  onContactSales,
  onVerifyDns,
  onInitiateTransfer,
  onScheduleDeletion,
  onToast,
}) {
  const [tab, setTab] = useState('general');
  const fileRef = useRef(null);

  // General & Contact state
  const [name, setName] = useState(workspace.name);
  const [slug, setSlug] = useState(workspace.slug);
  const [street, setStreet] = useState(workspace.address?.street || '');
  const [city, setCity] = useState(workspace.address?.city || '');
  const [stateRegion, setStateRegion] = useState(workspace.address?.state || '');
  const [postalCode, setPostalCode] = useState(workspace.address?.postalCode || '');
  const [country, setCountry] = useState(workspace.address?.country || '');
  const [companyPhone, setCompanyPhone] = useState(workspace.companyPhone || '');
  const [ownerPhone, setOwnerPhone] = useState(workspace.ownerPhone || currentUser?.phone || '');
  const [verifying, setVerifying] = useState(false);

  // Billing Cycle toggle, billing tax info & Enterprise contact modal
  const [cycle, setCycle] = useState(workspace.billingCycle || 'yearly');
  const [billingEmail, setBillingEmail] = useState(workspace.billingEmail || currentUser?.email || '');
  const [taxId, setTaxId] = useState(workspace.taxId || '');
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [expectedSeats, setExpectedSeats] = useState('500 – 1,000 people');
  const [contactPhone, setContactPhone] = useState(workspace.ownerPhone || workspace.companyPhone || '');
  const [contactEmail, setContactEmail] = useState(currentUser?.email || '');
  const [contactMsg, setContactMsg] = useState('');

  // Transfer Ownership
  const eligibleAdmins = employees.filter((e) => e.role === 'ADMIN' && e.status === 'ACTIVE');
  const [candidateId, setCandidateId] = useState(eligibleAdmins[0]?.id || '');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [ackTransfer, setAckTransfer] = useState(false);

  // Delete Workspace
  const [deleteOtp, setDeleteOtp] = useState('');
  const [confirmUrl, setConfirmUrl] = useState('');
  const [scheduled, setScheduled] = useState(false);

  const selectedCandidate = eligibleAdmins.find((a) => a.id === candidateId) || eligibleAdmins[0];
  const canTransfer = Boolean(selectedCandidate && ownerPassword.trim().length >= 6 && ackTransfer);
  const canDelete = Boolean(deleteOtp.length === 6 && confirmUrl.trim() === workspace.url && !scheduled);

  const currentPlan = PLANS.find((p) => p.id === workspace.planId) || PLANS[1];
  const activeCycle = workspace.billingCycle || 'yearly';
  const activePrice = currentPlan.isCustom
    ? null
    : activeCycle === 'yearly' ? currentPlan.yearlyPrice : currentPlan.monthlyPrice;
  const storagePct = Math.min(100, Math.round((workspace.storageUsedGb / workspace.storageQuotaGb) * 100));
  const seatPct = currentPlan.seatLimit
    ? Math.min(100, Math.round((employees.length / currentPlan.seatLimit) * 100))
    : 0;

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast('Please upload a PNG, JPG, SVG, or WebP image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      onToast('Logo must be smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateWorkspace({ logoUrl: reader.result });
      onToast('Company logo updated across the workspace.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveLogo = () => {
    onUpdateWorkspace({ logoUrl: null });
    onToast('Company logo removed.');
  };

  const handleSaveIdentity = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanSlug = slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (!cleanName || !cleanSlug) {
      onToast('Company name and URL slug are required.');
      return;
    }
    onUpdateWorkspace({
      name: cleanName,
      slug: cleanSlug,
      url: `${cleanSlug}.orbixa.app`,
      address: {
        street: street.trim(),
        city: city.trim(),
        state: stateRegion.trim(),
        postalCode: postalCode.trim(),
        country: country.trim(),
      },
      companyPhone: companyPhone.trim(),
      ownerPhone: ownerPhone.trim(),
    });
  };

  const handleReverify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      onVerifyDns();
    }, 550);
  };

  const handleTransferSubmit = (e) => {
    e.preventDefault();
    if (!canTransfer || !selectedCandidate) return;
    onInitiateTransfer(selectedCandidate);
    setOwnerPassword('');
    setAckTransfer(false);
  };

  const handleDeleteSubmit = (e) => {
    e.preventDefault();
    if (!canDelete) return;
    setScheduled(true);
    onScheduleDeletion();
    setDeleteOtp('');
    setConfirmUrl('');
  };

  const handleDownloadInvoice = (inv) => {
    onToast(`Downloaded preview receipt ${inv.id} (${inv.amount}).`);
  };

  const openContactModal = () => {
    setContactSent(false);
    setContactEmail(currentUser?.email || '');
    setContactPhone(workspace.ownerPhone || workspace.companyPhone || '');
    setExpectedSeats('500 – 1,000 people');
    setContactOpen(true);
  };

  const handleSubmitContact = (e) => {
    e.preventDefault();
    if (!contactEmail.trim() || !expectedSeats.trim()) {
      onToast('Please enter your work email and expected team size.');
      return;
    }
    onContactSales?.({
      company: workspace.name,
      email: contactEmail.trim(),
      phone: contactPhone.trim(),
      expectedSeats: expectedSeats.trim(),
      message: contactMsg.trim(),
    });
    setContactSent(true);
    setContactMsg('');
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="disp text-[26px] text-slate-900" style={{ fontWeight: 800 }}>
            Company Settings
          </h2>
          <span className="pill-badge pill-am">Owner Only</span>
        </div>
        <p className="text-[13.5px] text-slate-500 mt-0.5">
          Manage your company logo, contact details, verified domain, subscription plan, and ownership.
        </p>
      </div>

      {/* Clean Wrap-Safe Tabs (no ugly horizontal scrollbar sliver) */}
      <div className="border-b border-slate-200 flex flex-wrap items-center gap-x-7 gap-y-2">
        {[
          { id: 'general', label: 'General & Contact' },
          { id: 'plans', label: 'Plans & Billing' },
          { id: 'transfer', label: 'Transfer Ownership' },
          { id: 'delete', label: 'Delete Workspace' },
        ].map((t) => {
          const on = tab === t.id;
          const isDanger = t.id === 'delete';
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative pb-3 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                on
                  ? isDanger ? 'text-rose-700' : 'text-indigo-700'
                  : isDanger ? 'text-rose-500/80 hover:text-rose-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {t.label}
              {on && (
                <span
                  className={`absolute left-0 right-0 bottom-[-1px] h-[2.5px] rounded-full ${
                    isDanger ? 'bg-rose-600' : 'bg-indigo-600'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: GENERAL, LOGO, ADDRESS & PHONES ==================== */}
      {tab === 'general' && (
        <div className="space-y-5">
          <form onSubmit={handleSaveIdentity} className="space-y-5">
            {/* Company Logo + Identity */}
            <section className="bento p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  {workspace.logoUrl ? (
                    <img
                      src={workspace.logoUrl}
                      alt={`${workspace.name} logo`}
                      className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-xs shrink-0"
                    />
                  ) : (
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-[18px] font-bold shadow-xs shrink-0"
                      style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }}
                    >
                      {workspace.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="text-[14.5px] font-bold text-slate-900">Company Logo</div>
                    <div className="text-[12px] text-slate-500 mt-0.5">
                      PNG, JPG, SVG, or WebP · Max 2 MB. Shown in the top bar for everyone.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="btn-lt !h-9"
                  >
                    <ImagePlus size={14} /> {workspace.logoUrl ? 'Change Logo' : 'Upload Logo'}
                  </button>
                  {workspace.logoUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="btn-lt !h-9 text-rose-700 hover:!bg-rose-50 hover:!border-rose-200"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2 size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      className="field-inp !pl-9"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">
                    Workspace URL
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      className="field-inp mono"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                    />
                    <span className="mono text-[12px] text-slate-500 shrink-0">.orbixa.app</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Phone Numbers + Address */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <section className="bento xl:col-span-5 p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                      Phone Numbers
                    </h3>
                    <p className="text-[12px] text-slate-500">Main company line and Owner recovery contact.</p>
                  </div>
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">
                    Company Phone Number
                  </label>
                  <input
                    type="tel"
                    className="field-inp mono"
                    placeholder="+1 555 010 2000"
                    value={companyPhone}
                    onChange={(e) => setCompanyPhone(e.target.value)}
                  />
                  <div className="text-[11px] text-slate-400 mt-1">Used for official billing &amp; workspace records.</div>
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">
                    Owner Phone Number
                  </label>
                  <input
                    type="tel"
                    className="field-inp mono"
                    placeholder="+1 555 019 8831"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                  />
                  <div className="text-[11px] text-slate-400 mt-1">Direct security alerts &amp; ownership verification.</div>
                </div>
              </section>

              <section className="bento xl:col-span-7 p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                      Company Address
                    </h3>
                    <p className="text-[12px] text-slate-500">Registered headquarters shown on invoices.</p>
                  </div>
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">
                    Street Address
                  </label>
                  <input
                    className="field-inp"
                    placeholder="Street, building, suite"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">City</label>
                    <input className="field-inp" value={city} onChange={(e) => setCity(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">State / Province</label>
                    <input className="field-inp" value={stateRegion} onChange={(e) => setStateRegion(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">Postal Code</label>
                    <input className="field-inp mono" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">Country</label>
                    <input className="field-inp" value={country} onChange={(e) => setCountry(e.target.value)} />
                  </div>
                </div>
              </section>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="h-10 px-6 rounded-xl text-white text-[13px] font-semibold shadow-[0_10px_24px_-8px_rgba(79,70,229,0.55)] hover:opacity-95 transition-all"
                style={{ background: 'linear-gradient(120deg, #4338CA 0%, #6D28D9 100%)' }}
              >
                Save Company Details
              </button>
            </div>
          </form>

          {/* Verified Domain */}
          <section className="bento p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Globe size={17} />
                </div>
                <div>
                  <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                    Verified Domain
                  </h3>
                  <p className="text-[12px] text-slate-500">
                    {workspace.domain} — prevents outsiders from creating accounts.
                  </p>
                </div>
              </div>
              <span className="pill-badge pill-em">
                <CheckCircle2 size={11} /> Verified
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0E121B] text-white flex items-center justify-between gap-3">
              <code className="mono text-[11px] text-emerald-300 truncate">{workspace.txtToken}</code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(workspace.txtToken).catch(() => {});
                  onToast('Copied verification token.');
                }}
                className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[10.5px] font-semibold inline-flex items-center gap-1 shrink-0"
              >
                <Copy size={11} /> Copy
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11.5px] text-slate-500">Host record: _orbixa-challenge.{workspace.domain}</span>
              <button type="button" onClick={handleReverify} disabled={verifying} className="btn-lt !h-8 !text-[12px]">
                <RefreshCw size={12} className={verifying ? 'animate-spin' : ''} />
                {verifying ? 'Checking…' : 'Verify Again'}
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: PLANS & BILLING (STITCH #64) ==================== */}
      {tab === 'plans' && (
        <div className="space-y-4">
          {/* 1. Current Plan Summary Strip */}
          <section className="bento !rounded-2xl px-5 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10.5px] font-bold">
                  Current Plan
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">
                  Active
                </span>
                <h3 className="disp text-[17px] text-slate-900 ml-0.5" style={{ fontWeight: 800 }}>
                  {currentPlan.name} Plan
                </h3>
              </div>
              <p className="text-[12.5px] text-slate-600">
                {activePrice !== null ? (
                  <>
                    <strong className="text-slate-900 font-semibold">
                      ${activePrice.toLocaleString()} / {activeCycle === 'yearly' ? 'year' : 'month'} flat
                    </strong>{' '}
                    · Includes up to {currentPlan.seatLimit} users · Renews {workspace.nextBillingDate || 'Jan 1, 2027'}
                  </>
                ) : (
                  <>Custom Enterprise agreement · Dedicated support &amp; SLA</>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 xl:gap-7 w-full xl:w-auto xl:min-w-[448px]">
              <div>
                <div className="flex justify-between text-[11.5px] mb-1.5">
                  <span className="font-semibold text-slate-900">Team Seats</span>
                  <span className="mono font-semibold text-slate-600">
                    {currentPlan.seatLimit ? `${employees.length} / ${currentPlan.seatLimit}` : `${employees.length} / ∞`}
                  </span>
                </div>
                <div className="h-[7px] rounded-full bg-indigo-50 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${Math.max(seatPct, 4)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11.5px] mb-1.5">
                  <span className="font-semibold text-slate-900">Storage Used</span>
                  <span className="mono font-semibold text-slate-600">
                    {workspace.storageUsedGb.toFixed(1)} / {workspace.storageQuotaGb} GB
                  </span>
                </div>
                <div className="h-[7px] rounded-full bg-emerald-50 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all"
                    style={{ width: `${Math.max(storagePct, 4)}%` }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Plan Section Header + Monthly / Yearly Segmented Control */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-0.5 pt-1">
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Choose a Plan
              </h3>
              <p className="text-[12px] text-slate-600">Simple flat pricing — no per-user charges.</p>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center p-[3px] rounded-[10px] bg-[#EEF1F8] border border-[#E6E9F4] gap-0.5">
                <button
                  type="button"
                  onClick={() => setCycle('monthly')}
                  className={`px-3 py-[5px] rounded-[7px] text-[11.5px] font-semibold transition-all ${
                    cycle === 'monthly'
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setCycle('yearly')}
                  className={`px-3 py-[5px] rounded-[7px] text-[11.5px] font-semibold transition-all ${
                    cycle === 'yearly'
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
          </div>

          {/* 3. Three Balanced Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PLANS.map((plan) => {
              if (plan.isCustom) {
                return (
                  <section
                    key={plan.id}
                    className="rounded-2xl p-5 flex flex-col justify-between gap-5 text-white border border-white/15 shadow-[0_14px_32px_-12px_rgba(15,23,42,0.35)]"
                    style={{ background: 'linear-gradient(155deg, #0F172A 0%, #1E1B4B 100%)' }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="disp text-[16.5px] text-white" style={{ fontWeight: 800 }}>
                          {plan.name}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-white/15 text-indigo-100">
                          Direct Setup
                        </span>
                      </div>
                      <p className="text-[12px] text-slate-300 mt-1 leading-snug">{plan.tagline}</p>

                      <div className="mt-3.5 pb-3.5 border-b border-white/15">
                        <div className="disp text-[28px] text-white leading-none" style={{ fontWeight: 800 }}>
                          Custom
                        </div>
                        <div className="text-[11px] text-slate-300 mt-1.5">
                          Talk directly with our team for pricing
                        </div>
                      </div>

                      <ul className="space-y-2 mt-3.5 text-[12px] text-slate-50">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check size={14} className="text-emerald-300 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={openContactModal}
                      className="w-full h-10 rounded-[10px] bg-white text-slate-900 text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-indigo-50 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
                    >
                      Talk to Us <ArrowRight size={14} />
                    </button>
                  </section>
                );
              }

              const isYearly = cycle === 'yearly';
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
              const monthlyEquiv = Math.round(plan.yearlyPrice / 12);
              const isCurrent = plan.id === workspace.planId && cycle === workspace.billingCycle;
              const isFeatured = Boolean(plan.popular);
              const overSeatLimit = Boolean(plan.seatLimit && employees.length > plan.seatLimit);

              return (
                <section
                  key={plan.id}
                  className={
                    isFeatured
                      ? 'rounded-2xl p-5 flex flex-col justify-between gap-5 bg-white border-[1.5px] border-indigo-600 shadow-[0_12px_32px_-12px_rgba(79,70,229,0.24),0_0_0_4px_rgba(79,70,229,0.06)]'
                      : 'bento !rounded-2xl p-5 flex flex-col justify-between gap-5'
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="disp text-[16.5px] text-slate-900" style={{ fontWeight: 800 }}>
                        {plan.name}
                      </h4>
                      {isFeatured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10.5px] font-bold">
                          Best Value
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-slate-600 mt-1 leading-snug">{plan.tagline}</p>

                    <div className="mt-3.5 pb-3.5 border-b border-[#EFF2F9]">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-baseline gap-1.5">
                          <span className="disp mono text-[28px] text-slate-900 leading-none" style={{ fontWeight: 800 }}>
                            ${price.toLocaleString()}
                          </span>
                          <span className="text-[12.5px] text-slate-600 font-medium">
                            / {isYearly ? 'year' : 'month'}
                          </span>
                        </div>
                        {plan.yearlyPromo && isYearly && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-bold">
                            {plan.yearlyPromo}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1.5">
                        {isYearly
                          ? plan.yearlyPromo
                            ? `Up to ${plan.seatLimit} users included · ~$${monthlyEquiv}/mo effective (or $${plan.monthlyPrice}/month)`
                            : `Up to ${plan.seatLimit} users included · $${plan.monthlyPrice}/mo billed yearly`
                          : plan.yearlyPromo
                          ? `Up to ${plan.seatLimit} users included · Or $${plan.yearlyPrice.toLocaleString()}/year (${plan.yearlyPromo.toLowerCase()})`
                          : `Up to ${plan.seatLimit} users included · Or $${plan.yearlyPrice.toLocaleString()}/year`}
                      </div>
                    </div>

                    <ul className="space-y-2 mt-3.5 text-[12px] text-slate-900">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check
                            size={14}
                            className={isFeatured ? 'text-indigo-600 shrink-0' : 'text-emerald-600 shrink-0'}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    {overSeatLimit && !isCurrent && (
                      <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                        You have {employees.length} users (max {plan.seatLimit}). Offboard {employees.length - plan.seatLimit} first.
                      </div>
                    )}
                    <button
                      type="button"
                      disabled={isCurrent || overSeatLimit}
                      onClick={() => onSwitchPlan(plan, cycle)}
                      className={
                        isCurrent
                          ? 'w-full h-10 rounded-[10px] bg-indigo-50 border border-indigo-200 text-indigo-700 text-[12.5px] font-bold cursor-default'
                          : overSeatLimit
                          ? 'w-full h-10 rounded-[10px] bg-slate-100 border border-slate-200 text-slate-400 text-[12.5px] font-semibold cursor-not-allowed'
                          : isFeatured
                          ? 'w-full h-10 rounded-[10px] text-white text-[12.5px] font-semibold shadow-[0_6px_16px_-6px_rgba(79,70,229,0.5)] hover:opacity-95 transition-all'
                          : 'w-full h-10 rounded-[10px] bg-white border border-[#D5DBE8] text-slate-900 text-[12.5px] font-semibold hover:bg-slate-50 transition-colors'
                      }
                      style={
                        !isCurrent && !overSeatLimit && isFeatured
                          ? { background: 'linear-gradient(135deg, #4F46E5 0%, #6D28D9 100%)' }
                          : undefined
                      }
                    >
                      {isCurrent
                        ? 'Current Plan'
                        : overSeatLimit
                        ? `Requires ≤ ${plan.seatLimit} users`
                        : `Choose ${plan.name}`}
                    </button>
                  </div>
                </section>
              );
            })}
          </div>

          {/* 4. Compact Billing Footer Row */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.65fr] gap-4">
            {/* Payment Method & Billing Details */}
            <section className="bento !rounded-2xl px-5 py-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[13px] font-bold text-slate-900">Payment Method</h4>
                <button
                  type="button"
                  onClick={() => onToast('Payment method editor opens once billing backend is connected.')}
                  className="text-[12px] font-semibold text-indigo-700 hover:underline"
                >
                  Update Card
                </button>
              </div>
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-[11px] bg-slate-50 border border-[#E6E9F4]">
                <div className="w-9 h-6 rounded-[5px] bg-slate-900 text-white flex items-center justify-center text-[8.5px] font-bold tracking-wider shrink-0">
                  CARD
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold text-slate-900 truncate">
                    Corporate card ending in <span className="mono">•••• 4242</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Expires 09/2028 · Auto-renews {activeCycle === 'yearly' ? 'annually' : 'monthly'}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-600 block mb-1">Billing Email</label>
                  <input
                    type="email"
                    className="field-inp !h-8 !text-[12px]"
                    placeholder="finance@company.com"
                    value={billingEmail}
                    onChange={(e) => setBillingEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-600 block mb-1">Tax / GST / VAT ID</label>
                  <input
                    className="field-inp !h-8 !text-[12px] mono"
                    placeholder="Optional"
                    value={taxId}
                    onChange={(e) => setTaxId(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                <span>Preview billing only — no real charge</span>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateWorkspace({
                      billingEmail: billingEmail.trim(),
                      taxId: taxId.trim(),
                    });
                  }}
                  className="text-indigo-700 font-semibold hover:underline shrink-0"
                >
                  Save Billing Info
                </button>
              </div>
            </section>

            {/* Recent Invoices */}
            <section className="bento !rounded-2xl px-5 py-4 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <h4 className="text-[13px] font-bold text-slate-900">Recent Invoices</h4>
                <span className="text-[11px] text-slate-500">Annual receipts</span>
              </div>
              <div className="divide-y divide-[#EFF2F9]">
                {INITIAL_INVOICES.length === 0 ? (
                  <div className="py-5 text-center text-[12px] text-slate-500">
                    No invoices yet.
                  </div>
                ) : (
                  INITIAL_INVOICES.map((inv) => (
                    <div key={inv.id} className="py-2 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                        <span className="mono font-bold text-slate-900">{inv.id}</span>
                        <span className="text-slate-600">{inv.date} · {inv.plan}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="mono font-semibold text-slate-900">{inv.amount}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">
                          {inv.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDownloadInvoice(inv)}
                          className="p-1 rounded-md text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
                          title="Download invoice"
                          aria-label={`Download ${inv.id}`}
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* 5. Quiet Bottom Trust Line */}
          <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-slate-600 pt-1">
            <Lock size={13} className="text-emerald-700 shrink-0" />
            <span>Every paid plan includes full end-to-end encryption and strict company isolation.</span>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: TRANSFER OWNERSHIP ==================== */}
      {tab === 'transfer' && (
        <section className="bento p-6 space-y-4 max-w-3xl">
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <KeyRound size={17} />
            </div>
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Transfer Ownership
              </h3>
              <p className="text-[12.5px] text-slate-500">
                Current owner: <strong className="text-slate-700">{currentUser?.name || 'Owner'}</strong>. Once the chosen Admin accepts, you become an Admin.
              </p>
            </div>
          </div>

          {eligibleAdmins.length === 0 ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-[13px] text-slate-600">
              No eligible Admins yet. Promote someone to Admin in <strong>People &amp; Teams → Admins &amp; Owner</strong> before transferring ownership.
            </div>
          ) : (
            <form onSubmit={handleTransferSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[12px] font-semibold text-slate-700 block">Choose new Owner</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {eligibleAdmins.map((adm) => {
                    const sel = adm.id === selectedCandidate?.id;
                    return (
                      <button
                        key={adm.id}
                        type="button"
                        onClick={() => setCandidateId(adm.id)}
                        className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                          sel ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[10.5px] font-bold text-white shrink-0"
                          style={{ background: adm.tone }}
                        >
                          {adm.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-slate-900 truncate">{adm.name}</div>
                          <div className="text-[11px] text-slate-500 truncate">{adm.dept || 'No team yet'} · {adm.tenureMo} mo</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Confirm your password</label>
                <input
                  type="password"
                  className="field-inp max-w-sm"
                  placeholder="Min 6 characters"
                  value={ownerPassword}
                  onChange={(e) => setOwnerPassword(e.target.value)}
                />
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[12px] text-amber-950 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ackTransfer}
                  onChange={(e) => setAckTransfer(e.target.checked)}
                  className="mt-0.5 accent-amber-600 shrink-0"
                />
                <span>
                  I understand I will step down to <strong>Admin</strong> once {selectedCandidate?.name} accepts the transfer.
                </span>
              </label>

              <button type="submit" disabled={!canTransfer} className="btn-ind !h-10 !px-5">
                Send Ownership Transfer
              </button>
            </form>
          )}
        </section>
      )}

      {/* ==================== TAB 4: DELETE WORKSPACE ==================== */}
      {tab === 'delete' && (
        <section className="bento p-6 space-y-4 border-rose-200 max-w-3xl">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle size={19} />
            </div>
            <div>
              <h3 className="disp text-[17px] text-slate-900" style={{ fontWeight: 700 }}>
                Delete {workspace.name}
              </h3>
              <p className="text-[12.5px] text-slate-600 mt-0.5">
                Gives you a <strong>14-day grace period</strong> to cancel before permanently deleting accounts ({employees.length}), files ({workspace.storageUsedGb} GB), and channels.
              </p>
            </div>
          </div>

          {scheduled && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-[12.5px] font-semibold text-rose-800">
              Deletion scheduled — 14-day recovery window is active.
            </div>
          )}

          <form onSubmit={handleDeleteSubmit} className="space-y-3.5 pt-2 border-t border-slate-100 max-w-md">
            <div>
              <label className="text-[12px] font-semibold text-slate-700 block mb-1">6-digit security code</label>
              <input
                className="field-inp mono tracking-[0.25em] text-center"
                maxLength={6}
                placeholder="000000"
                value={deleteOtp}
                onChange={(e) => setDeleteOtp(e.target.value.replace(/\D/g, ''))}
              />
            </div>
            <div>
              <label className="text-[12px] font-semibold text-slate-700 block mb-1">
                Type <strong className="mono text-rose-700">{workspace.url}</strong> to confirm
              </label>
              <input
                className="field-inp mono"
                placeholder={workspace.url}
                value={confirmUrl}
                onChange={(e) => setConfirmUrl(e.target.value)}
              />
            </div>
            <button type="submit" disabled={!canDelete} className="btn-rose w-full !h-10">
              <Trash2 size={14} /> Schedule Deletion (14-Day Grace)
            </button>
          </form>
        </section>
      )}
      {/* ==================== ENTERPRISE CONTACT MODAL (STITCH #65) ==================== */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/42 backdrop-blur-[4px]"
          onClick={() => setContactOpen(false)}
        >
          <div
            role="dialog"
            aria-labelledby="enterprise-modal-title"
            className="w-full max-w-[520px] rounded-[20px] bg-white border border-[#E6E9F4] shadow-[0_24px_60px_-16px_rgba(15,23,42,0.35),0_0_0_1px_rgba(79,70,229,0.08)] p-[26px_28px] flex flex-col gap-[18px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 id="enterprise-modal-title" className="disp text-[20px] text-slate-900" style={{ fontWeight: 800 }}>
                    Talk to Our Enterprise Team
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10.5px] font-bold">
                    Direct Setup
                  </span>
                </div>
                <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
                  Tell us about your organization and our team will prepare a tailored plan and dedicated setup.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="w-[30px] h-[30px] rounded-lg bg-slate-50 border border-[#E6E9F4] text-slate-600 hover:bg-slate-100 flex items-center justify-center shrink-0 transition-colors"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>
            </div>

            {contactSent ? (
              <div className="py-4 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="disp text-[18px] text-slate-900" style={{ fontWeight: 700 }}>
                  Request saved
                </h4>
                <p className="text-[13px] text-slate-600 leading-relaxed max-w-sm mx-auto">
                  We recorded your Enterprise consultation request for <strong>{workspace.name}</strong> ({expectedSeats}).
                </p>
                <p className="text-[11.5px] text-slate-500">
                  Preview inquiry — no email sent yet.
                </p>
                <div className="pt-1">
                  <button type="button" onClick={() => setContactOpen(false)} className="btn-ind !px-6">
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitContact} className="flex flex-col gap-3.5">
                <div>
                  <label htmlFor="ent-email" className="block text-[12px] font-semibold text-slate-900 mb-1.5">
                    Work Email
                  </label>
                  <input
                    id="ent-email"
                    type="email"
                    required
                    className="w-full px-3 py-2.5 rounded-[10px] bg-slate-50 border border-[#DCE2EE] text-[13px] text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="ent-phone" className="block text-[12px] font-semibold text-slate-900 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="ent-phone"
                      type="tel"
                      className="w-full px-3 py-2.5 rounded-[10px] bg-slate-50 border border-[#DCE2EE] text-[13px] text-slate-900 mono focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                      placeholder="+1 (415) 555-0194"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="ent-size" className="block text-[12px] font-semibold text-slate-900 mb-1.5">
                      Expected Team Size
                    </label>
                    <select
                      id="ent-size"
                      className="w-full px-3 py-2.5 rounded-[10px] bg-slate-50 border border-[#DCE2EE] text-[13px] text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                      value={expectedSeats}
                      onChange={(e) => setExpectedSeats(e.target.value)}
                    >
                      <option>250 – 500 people</option>
                      <option>500 – 1,000 people</option>
                      <option>1,000+ people</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ent-req" className="block text-[12px] font-semibold text-slate-900 mb-1.5">
                    Requirements <span className="font-medium text-slate-500">(Optional)</span>
                  </label>
                  <textarea
                    id="ent-req"
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-[10px] bg-slate-50 border border-[#DCE2EE] text-[13px] text-slate-900 resize-none leading-relaxed focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                    placeholder="Dedicated data residency region, custom security review, uptime SLA, or onboarding timeline..."
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11.5px] text-slate-500">Preview inquiry — no email sent yet</span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setContactOpen(false)}
                      className="px-4 py-[9px] rounded-[10px] bg-white border border-[#D5DBE8] text-slate-900 text-[12.5px] font-semibold hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-[9px] rounded-[10px] text-white text-[12.5px] font-semibold shadow-[0_4px_12px_rgba(79,70,229,0.28)] hover:opacity-95 transition-all whitespace-nowrap"
                      style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #6D28D9 100%)' }}
                    >
                      Send Request →
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
