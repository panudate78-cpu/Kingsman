import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  Upload,
  Trash2,
  ShieldCheck,
  Phone,
  ExternalLink,
  PencilLine,
} from 'lucide-react';
import { business, listingUrls } from '../../config/business';
import { services, getServiceBySlug } from '../../config/services';
import { siteConfig } from '../../config/site';
import { Button, ButtonLink } from '../ui/Buttons';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  serviceRequired: string;
  projectDescription: string;
  preferredContact: string;
  budget: string;
  startDate: string;
  consent: boolean;
}

type FieldErrors = Partial<Record<keyof FormValues | 'photos', string>>;

const BUDGET_OPTIONS = [
  { value: '', label: 'Prefer not to say (optional)' },
  { value: 'To be discussed with the team', label: 'To be discussed with the team' },
  { value: 'Under £1,000', label: 'Under £1,000 (personal estimate)' },
  { value: '£1,000 – £5,000', label: '£1,000 – £5,000 (personal estimate)' },
  { value: '£5,000 – £15,000', label: '£5,000 – £15,000 (personal estimate)' },
  { value: '£15,000+', label: '£15,000+ (personal estimate)' },
];

const FIELD_LABELS: Record<keyof FormValues | 'photos', string> = {
  fullName: 'Full Name',
  email: 'Email Address',
  phone: 'Telephone Number',
  postcode: 'Postcode',
  serviceRequired: 'Service Required',
  projectDescription: 'Project Description',
  preferredContact: 'Preferred Contact Method',
  budget: 'Estimated Budget',
  startDate: 'Preferred Start Date',
  consent: 'Consent',
  photos: 'Photographs',
};

export function QuoteForm() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const preSlug =
    searchParams.get('service') ||
    (location.state as { serviceSlug?: string } | null)?.serviceSlug ||
    '';
  const preService = getServiceBySlug(preSlug);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    postcode: '',
    serviceRequired: preService ? preService.slug : '',
    projectDescription: '',
    preferredContact: 'either',
    budget: '',
    startDate: '',
    consent: false,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<
    | { type: 'idle' }
    | { type: 'rate-block'; message: string }
    | { type: 'validated-not-sent' }
    | { type: 'sent' }
    | { type: 'send-error'; message: string }
  >({ type: 'idle' });
  const [copied, setCopied] = useState(false);

  const mountedAt = useRef<number>(Date.now());
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const cfg = business.enquiry;
  const deliveryConnected = Boolean(cfg.endpoint.trim());
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Create and revoke preview URLs cleanly
  useEffect(() => {
    const map: Record<string, string> = {};
    files.forEach((file) => {
      const key = `${file.name}-${file.lastModified}-${file.size}`;
      map[key] = URL.createObjectURL(file);
    });
    setPreviews(map);
    return () => {
      Object.values(map).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const validateField = (field: keyof FormValues, v: FormValues): string | undefined => {
    switch (field) {
      case 'fullName': {
        const s = v.fullName.trim();
        if (!s) return 'Please enter your full name.';
        if (s.length < 2) return 'Please enter at least 2 characters.';
        return undefined;
      }
      case 'email': {
        const s = v.email.trim();
        if (!s) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return 'Please enter a valid email address.';
        return undefined;
      }
      case 'phone': {
        const s = v.phone.trim();
        if (!s) {
          return v.preferredContact === 'phone'
            ? 'Please add a telephone number so we can call you back.'
            : undefined;
        }
        if (!/^[+()\d\s-]{10,22}$/.test(s) || s.replace(/\D/g, '').length < 10) {
          return 'Please enter a valid telephone number (at least 10 digits).';
        }
        return undefined;
      }
      case 'postcode': {
        const s = v.postcode.trim().toUpperCase();
        if (!s) return 'Please enter your postcode.';
        if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(s)) {
          return 'Please enter a valid UK postcode (for example KT1 1AA).';
        }
        return undefined;
      }
      case 'serviceRequired':
        return v.serviceRequired ? undefined : 'Please choose the service you are interested in.';
      case 'projectDescription': {
        const s = v.projectDescription.trim();
        if (!s) return 'Please tell us a little about your project.';
        if (s.length < 20) return `Please add a few more details (at least 20 characters — you currently have ${s.length}).`;
        if (s.length > 4000) return 'Please keep your description under 4,000 characters.';
        return undefined;
      }
      case 'preferredContact':
        return v.preferredContact ? undefined : 'Please choose how you would prefer us to contact you.';
      case 'startDate':
        if (v.startDate && v.startDate < todayIso) return 'Preferred start date cannot be in the past.';
        return undefined;
      case 'consent':
        return v.consent ? undefined : 'Please confirm that we may use your details to respond to your enquiry.';
      default:
        return undefined;
    }
  };

  const validateAll = (v: FormValues): FieldErrors => {
    const next: FieldErrors = {};
    (Object.keys(FIELD_LABELS) as Array<keyof FieldErrors>).forEach((key) => {
      if (key === 'photos') return;
      const err = validateField(key as keyof FormValues, v);
      if (err) next[key as keyof FormValues] = err;
    });
    return next;
  };

  const mergeFieldError = (prev: FieldErrors, key: keyof FieldErrors, msg: string | undefined): FieldErrors => {
    const next = { ...prev };
    if (msg) next[key] = msg;
    else delete next[key];
    return next;
  };

  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    const wasInvalid = Boolean(errors[key]);
    if (touched[key] || wasInvalid) {
      setErrors((prev) => mergeFieldError(prev, key, validateField(key, next)));
    }
    if (status.type === 'rate-block') setStatus({ type: 'idle' });
  };

  const handleBlur = (key: keyof FormValues) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => mergeFieldError(prev, key, validateField(key, values)));
  };

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const merged = [...files];
    const fileErrors: string[] = [];
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

    incoming.forEach((file) => {
      if (!allowed.includes(file.type)) {
        fileErrors.push(`"${file.name}" is not a supported image type (JPG, PNG, WebP or AVIF).`);
        return;
      }
      if (file.size > cfg.maxFileSizeMb * 1024 * 1024) {
        fileErrors.push(`"${file.name}" is larger than ${cfg.maxFileSizeMb} MB.`);
        return;
      }
      const dup = merged.some((m) => m.name === file.name && m.size === file.size);
      if (!dup) merged.push(file);
    });

    if (merged.length > cfg.maxFiles) {
      fileErrors.push(`Please select up to ${cfg.maxFiles} photographs (you currently have ${merged.length}).`);
      setErrors((e) => ({ ...e, photos: fileErrors.join(' ') }));
      return;
    }

    setFiles(merged);
    setErrors((e) => mergeFieldError(e, 'photos', fileErrors.length ? fileErrors.join(' ') : undefined));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setErrors((e) => mergeFieldError(e, 'photos', undefined));
  };

  const serviceLabel = useMemo(() => {
    if (values.serviceRequired === 'general') return 'General landscaping enquiry';
    return services.find((s) => s.slug === values.serviceRequired)?.title || values.serviceRequired;
  }, [values.serviceRequired]);

  const summaryText = useMemo(() => {
    const lines = [
      'KINGSMAN LANDSCAPING — LANDSCAPING ENQUIRY',
      '======================================',
      `Full Name: ${values.fullName.trim()}`,
      `Email Address: ${values.email.trim()}`,
      `Telephone Number: ${values.phone.trim() || '(not provided)'}`,
      `Postcode: ${values.postcode.trim().toUpperCase()}`,
      `Service Required: ${serviceLabel}`,
      `Preferred Contact Method: ${
        values.preferredContact === 'either'
          ? 'Either phone or email'
          : values.preferredContact === 'phone'
          ? 'Telephone'
          : 'Email'
      }`,
      `Estimated Budget: ${values.budget || 'Not specified'}`,
      `Preferred Start Date: ${values.startDate || 'Flexible / not specified'}`,
      '',
      'Project Description:',
      values.projectDescription.trim(),
      '',
      `Photos selected: ${
        files.length ? files.map((f) => f.name).join(', ') + ' (attach these manually)' : 'None selected'
      }`,
      `Consent given: Yes (${new Date().toLocaleDateString('en-GB')})`,
    ];
    return lines.join('\n');
  }, [values, files, serviceLabel]);

  const checkRateLimit = (): { ok: boolean; message?: string } => {
    try {
      const windowMs = cfg.rateWindowMinutes * 60 * 1000;
      const now = Date.now();
      const raw = window.localStorage.getItem(siteConfig.storageKeys.rateLimit);
      const arr: number[] = raw ? (JSON.parse(raw) as number[]).filter((t) => now - t < windowMs) : [];
      if (arr.length >= cfg.maxSubmissionsPerWindow) {
        const oldest = Math.min(...arr);
        const minsLeft = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 60000));
        return {
          ok: false,
          message: `For security and spam protection, the maximum of ${cfg.maxSubmissionsPerWindow} submissions per ${cfg.rateWindowMinutes} minutes has been reached in this browser. Please try again in about ${minsLeft} minute${minsLeft === 1 ? '' : 's'}, or call us directly on ${business.phone}.`,
        };
      }
      arr.push(now);
      window.localStorage.setItem(siteConfig.storageKeys.rateLimit, JSON.stringify(arr));
      return { ok: true };
    } catch {
      return { ok: true };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAll(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 20);
      return;
    }

    // Honeypot (bots) — silently discard without pretending to send
    if (honeypot.trim().length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    // Minimum completion time check
    if (Date.now() - mountedAt.current < cfg.minFillSeconds * 1000) {
      setStatus({
        type: 'rate-block',
        message: 'Please take a moment to review your enquiry details, then submit again — it looks like this was sent very quickly.',
      });
      summaryRef.current?.focus?.();
      window.scrollTo({ top: (summaryRef.current?.getBoundingClientRect().top || 0) + window.scrollY - 160, behavior: 'smooth' });
      return;
    }

    const rl = checkRateLimit();
    if (!rl.ok) {
      setStatus({ type: 'rate-block', message: rl.message || 'Too many attempts. Please try again later.' });
      window.setTimeout(() => summaryRef.current?.focus(), 20);
      return;
    }

    if (!deliveryConnected) {
      // Honest state: DO NOT pretend an enquiry has been sent.
      setStatus({ type: 'validated-not-sent' });
      window.setTimeout(() => {
        summaryRef.current?.focus();
        summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      return;
    }

    // Genuine delivery path when an endpoint is configured in business.enquiry.endpoint
    setSending(true);
    try {
      const fd = new FormData();
      fd.append('full_name', values.fullName.trim());
      fd.append('email', values.email.trim());
      fd.append('phone', values.phone.trim());
      fd.append('postcode', values.postcode.trim().toUpperCase());
      fd.append('service_required', serviceLabel);
      fd.append('project_description', values.projectDescription.trim());
      fd.append('preferred_contact_method', values.preferredContact);
      fd.append('estimated_budget', values.budget);
      fd.append('preferred_start_date', values.startDate);
      fd.append('consent', 'yes');
      fd.append(cfg.honeypotField, honeypot);
      files.forEach((f) => fd.append('photos', f, f.name));

      const res = await fetch(cfg.endpoint.trim(), {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus({ type: 'sent' });
      setValues({
        fullName: '', email: '', phone: '', postcode: '', serviceRequired: '',
        projectDescription: '', preferredContact: 'either', budget: '', startDate: '', consent: false,
      });
      setFiles([]);
      setTouched({});
    } catch {
      setStatus({
        type: 'send-error',
        message: `Sorry — your enquiry could not be sent right now. Please try again shortly, call ${business.phone}, or message us directly via Yell or Bark below.`,
      });
    } finally {
      setSending(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = summaryText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } catch {
        setCopied(false);
      }
    }
  };

  const handleDownload = () => {
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kingsman-landscaping-enquiry.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const inputBase =
    'mt-2 block w-full scroll-mt-32 rounded-sm border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-[#8A918A] transition-colors focus:outline-none focus:ring-2 focus:ring-botanical/25';
  const normalBorder = 'border-[#D6DAD3] hover:border-sage';
  const errorBorder = 'border-[#A34534] focus:border-[#A34534]';

  const renderError = (key: keyof FormValues | 'photos') =>
    errors[key] ? (
      <p id={`err-${key}`} className="mt-2 flex items-start gap-1.5 text-xs font-medium text-[#9A3B2C]" role="alert">
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
        <span>{errors[key]}</span>
      </p>
    ) : null;

  const labelFor = (key: keyof FormValues) => FIELD_LABELS[key];

  return (
    <div>
      {/* Integration status banner */}
      <div
        className={`mb-8 rounded-sm border p-5 ${
          deliveryConnected
            ? 'border-sage bg-ivory text-ink'
            : 'border-botanical/35 bg-[#F3F2EC] text-ink'
        }`}
        role="note"
      >
        <div className="flex items-start gap-3">
          {deliveryConnected ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-botanical" strokeWidth={1.6} />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-botanical" strokeWidth={1.6} />
          )}
          <div>
            <p className="text-sm font-semibold text-ink">
              {deliveryConnected
                ? 'Online form delivery is configured'
                : 'Setup required before publication — online delivery is not connected yet'}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3F473F] sm:text-sm">
              {deliveryConnected
                ? 'Your details will be submitted securely to the configured enquiry endpoint.'
                : 'This website does not pretend to email you. Until a backend or email delivery service is connected, submitting validates your details and offers direct ways to contact the team (phone, Yell, Bark) plus a copy/download of your message.'}
            </p>
            {!deliveryConnected && (
              <p className="mt-2.5 text-xs text-[#4E554E]">
                For the site owner: connect <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">VITE_ENQUIRY_ENDPOINT</code>{' '}
                (or <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">business.enquiry.endpoint</code> in{' '}
                <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">src/config/business.ts</code>) with server-side
                spam protection and rate limiting.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Outcome panels */}
      <div ref={summaryRef} tabIndex={-1} className="scroll-mt-32 outline-none">
        {status.type === 'validated-not-sent' && (
          <div className="mb-8 rounded-sm border border-botanical bg-white p-6 shadow-[0_18px_40px_-32px_rgba(36,40,36,0.35)] sm:p-8" role="status">
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-botanical" strokeWidth={1.5} />
              <div>
                <h3 className="font-serif text-2xl text-ink sm:text-3xl">Form validated — not sent yet</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F473F]">
                  Your details passed validation, but <strong>no enquiry has been sent or emailed</strong> because an
                  email delivery service has not yet been connected to this website. To get in touch with Kingsman
                  Landscaping right now, use one of these verified channels:
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={business.phoneHref} variant="primary">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" /> Call {business.phone}
                </span>
              </ButtonLink>
              <ButtonLink to={listingUrls.yellProfile} variant="outline" external>
                Message on Yell
              </ButtonLink>
              <ButtonLink to={listingUrls.barkProfile} variant="outline" external>
                Contact via Bark
              </ButtonLink>
            </div>

            <div className="mt-6 rounded-sm border border-line bg-ivory/70 p-4">
              <p className="text-xs font-medium text-ink">Keep a copy of what you wrote to paste into Yell or Bark:</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <Button type="button" variant="outline" onClick={handleCopy} className="min-h-[40px] px-4 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <Copy className="h-3.5 w-3.5" /> {copied ? 'Copied to clipboard' : 'Copy enquiry text'}
                  </span>
                </Button>
                <Button type="button" variant="outline" onClick={handleDownload} className="min-h-[40px] px-4 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5" /> Download (.txt)
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStatus({ type: 'idle' })}
                  className="min-h-[40px] px-4 py-2 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <PencilLine className="h-3.5 w-3.5" /> Edit my details
                  </span>
                </Button>
              </div>

              <details className="mt-3">
                <summary className="cursor-pointer text-xs font-medium text-botanical underline-offset-4 hover:underline">
                  Show enquiry text
                </summary>
                <pre className="mt-3 max-h-60 overflow-auto whitespace-pre-wrap rounded-sm border border-line bg-white p-3 font-sans text-xs leading-relaxed text-ink">
                  {summaryText}
                </pre>
              </details>

              {files.length > 0 && (
                <p className="mt-3 text-xs text-[#5B625B]">
                  Selected photo files are not uploaded anywhere while delivery is offline. Please attach them directly
                  in your Yell or Bark message: {files.map((f) => f.name).join(', ')}.
                </p>
              )}
            </div>
          </div>
        )}

        {status.type === 'sent' && (
          <div className="mb-8 rounded-sm border border-botanical bg-white p-6 sm:p-8" role="status">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-botanical" />
              <div>
                <h3 className="font-serif text-2xl text-ink">Thank you — your enquiry has been sent</h3>
                <p className="mt-2 text-sm text-[#3F473F]">
                  Your enquiry and any attached photographs were submitted to the configured delivery service.
                </p>
              </div>
            </div>
          </div>
        )}

        {(status.type === 'rate-block' || status.type === 'send-error') && (
          <div className="mb-8 rounded-sm border border-[#A34534]/45 bg-[#FCF5F3] p-5" role="alert">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3B2C]" strokeWidth={1.7} />
              <div>
                <p className="text-sm font-semibold text-[#8A3224]">
                  {status.type === 'rate-block' ? 'Submission paused for security' : 'Unable to send enquiry'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6E2B20] sm:text-sm">{status.message}</p>
                <p className="mt-2 text-xs text-[#6E2B20]">
                  Need to get in touch right away? Call{' '}
                  <a href={business.phoneHref} className="font-semibold underline">
                    {business.phone}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          className="mb-8 rounded-sm border border-[#A34534]/45 bg-[#FCF5F3] p-5 outline-none"
          role="alert"
          aria-labelledby="form-error-heading"
        >
          <h3 id="form-error-heading" className="text-sm font-semibold text-[#8A3224]">
            Please check the following {Object.keys(errors).length === 1 ? 'field' : `${Object.keys(errors).length} fields`}:
          </h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-[#6E2B20] sm:text-sm">
            {(Object.keys(errors) as Array<keyof FieldErrors>).map((k) =>
              errors[k] ? (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => {
                      const map: Record<string, string> = {
                        photos: 'quote-photos',
                        preferredContact: 'contact-pref-either',
                      };
                      const el = document.getElementById(map[k] || `field-${k}`);
                      el?.focus();
                    }}
                    className="text-left underline underline-offset-2 cursor-pointer"
                  >
                    <strong>{labelFor(k as keyof FormValues)}:</strong> {errors[k]}
                  </button>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="rounded-sm border border-line bg-white p-6 sm:p-8 lg:p-10">
        <p className="mb-6 text-xs text-[#5B625B]">
          Fields marked <span className="font-semibold text-botanical">*</span> are required. Telephone is required only if you prefer to be contacted by phone.
        </p>

        {/* Honeypot field (hidden from humans and screen readers) */}
        <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="company_website">Company website (leave blank)</label>
          <input
            id="company_website"
            name={cfg.honeypotField}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label htmlFor="field-fullName" className="block text-sm font-medium text-ink">
              Full Name <span className="text-botanical">*</span>
            </label>
            <input
              id="field-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'err-fullName' : undefined}
              className={`${inputBase} ${errors.fullName ? errorBorder : normalBorder}`}
              placeholder="Your full name"
            />
            {renderError('fullName')}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="field-email" className="block text-sm font-medium text-ink">
              Email Address <span className="text-botanical">*</span>
            </label>
            <input
              id="field-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setField('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              className={`${inputBase} ${errors.email ? errorBorder : normalBorder}`}
              placeholder="you@example.co.uk"
            />
            {renderError('email')}
          </div>

          {/* Telephone */}
          <div>
            <label htmlFor="field-phone" className="block text-sm font-medium text-ink">
              Telephone Number{' '}
              {values.preferredContact === 'phone' && <span className="text-botanical">*</span>}
            </label>
            <input
              id="field-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => setField('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
              className={`${inputBase} ${errors.phone ? errorBorder : normalBorder}`}
              placeholder="e.g. 07700 900123"
            />
            {renderError('phone')}
          </div>

          {/* Postcode */}
          <div>
            <label htmlFor="field-postcode" className="block text-sm font-medium text-ink">
              Postcode <span className="text-botanical">*</span>
            </label>
            <input
              id="field-postcode"
              name="postcode"
              type="text"
              autoComplete="postal-code"
              value={values.postcode}
              onChange={(e) => setField('postcode', e.target.value)}
              onBlur={() => {
                setValues((v) => ({ ...v, postcode: v.postcode.trim().toUpperCase() }));
                handleBlur('postcode');
              }}
              aria-invalid={Boolean(errors.postcode)}
              aria-describedby={errors.postcode ? 'err-postcode' : undefined}
              className={`${inputBase} ${errors.postcode ? errorBorder : normalBorder}`}
              placeholder="e.g. KT1 1AA"
            />
            {renderError('postcode')}
          </div>

          {/* Service required */}
          <div className="sm:col-span-2">
            <label htmlFor="field-serviceRequired" className="block text-sm font-medium text-ink">
              Service Required <span className="text-botanical">*</span>
            </label>
            <select
              id="field-serviceRequired"
              name="serviceRequired"
              value={values.serviceRequired}
              onChange={(e) => setField('serviceRequired', e.target.value)}
              onBlur={() => handleBlur('serviceRequired')}
              aria-invalid={Boolean(errors.serviceRequired)}
              aria-describedby={errors.serviceRequired ? 'err-serviceRequired' : undefined}
              className={`${inputBase} ${errors.serviceRequired ? errorBorder : normalBorder}`}
            >
              <option value="">Please select a service…</option>
              {services.map((s) => (
                <option key={s.id} value={s.slug}>
                  {s.title}
                </option>
              ))}
              <option value="general">General landscaping enquiry / Not sure yet</option>
            </select>
            <p className="mt-1.5 text-[11px] text-[#5B625B]">Dropdown options match services confirmed on Kingsman Landscaping’s Yell listing.</p>
            {renderError('serviceRequired')}
          </div>

          {/* Project description */}
          <div className="sm:col-span-2">
            <div className="flex items-center justify-between">
              <label htmlFor="field-projectDescription" className="block text-sm font-medium text-ink">
                Project Description <span className="text-botanical">*</span>
              </label>
              <span className="text-[11px] text-[#767D76]">{values.projectDescription.length}/4000</span>
            </div>
            <textarea
              id="field-projectDescription"
              name="projectDescription"
              rows={5}
              value={values.projectDescription}
              onChange={(e) => setField('projectDescription', e.target.value)}
              onBlur={() => handleBlur('projectDescription')}
              aria-invalid={Boolean(errors.projectDescription)}
              aria-describedby={errors.projectDescription ? 'err-projectDescription' : undefined}
              className={`${inputBase} resize-y ${errors.projectDescription ? errorBorder : normalBorder}`}
              placeholder="Tell us about your outdoor space, rough sizes, what you would like to change and anything else that might help…"
            />
            {renderError('projectDescription')}
          </div>

          {/* Preferred contact method */}
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium text-ink">
              Preferred Contact Method <span className="text-botanical">*</span>
            </legend>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { value: 'email', label: 'Email' },
                { value: 'phone', label: 'Telephone' },
                { value: 'either', label: 'Either' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-sm border px-4 py-3 text-sm transition-colors ${
                    values.preferredContact === opt.value
                      ? 'border-botanical bg-ivory font-medium text-botanical'
                      : 'border-[#D6DAD3] bg-white text-ink hover:border-sage'
                  }`}
                >
                  <input
                    id={opt.value === 'either' ? 'contact-pref-either' : `contact-pref-${opt.value}`}
                    type="radio"
                    name="preferredContact"
                    value={opt.value}
                    checked={values.preferredContact === opt.value}
                    onChange={() => setField('preferredContact', opt.value)}
                    className="h-4 w-4 accent-[#385747]"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>

          {/* Optional budget */}
          <div>
            <label htmlFor="field-budget" className="block text-sm font-medium text-ink">
              Estimated Budget <span className="text-xs font-normal text-[#5B625B]">(optional)</span>
            </label>
            <select
              id="field-budget"
              name="budget"
              value={values.budget}
              onChange={(e) => setField('budget', e.target.value)}
              className={`${inputBase} ${normalBorder}`}
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b.label} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[11px] text-[#5B625B]">Guide only — final costs are agreed in your written quote.</p>
          </div>

          {/* Optional start date */}
          <div>
            <label htmlFor="field-startDate" className="block text-sm font-medium text-ink">
              Preferred Start Date <span className="text-xs font-normal text-[#5B625B]">(optional)</span>
            </label>
            <input
              id="field-startDate"
              name="startDate"
              type="date"
              min={todayIso}
              value={values.startDate}
              onChange={(e) => setField('startDate', e.target.value)}
              onBlur={() => handleBlur('startDate')}
              aria-invalid={Boolean(errors.startDate)}
              aria-describedby={errors.startDate ? 'err-startDate' : undefined}
              className={`${inputBase} ${errors.startDate ? errorBorder : normalBorder}`}
            />
            {renderError('startDate')}
          </div>

          {/* Photo upload */}
          <div className="sm:col-span-2">
            <span className="block text-sm font-medium text-ink">
              Photos of your existing garden <span className="text-xs font-normal text-[#5B625B]">(optional)</span>
            </span>
            <input
              ref={fileInputRef}
              id="quote-photos"
              type="file"
              accept={cfg.acceptedFileTypes}
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              aria-describedby={errors.photos ? 'err-photos' : 'photos-help'}
              className="sr-only"
            />
            <label
              htmlFor="quote-photos"
              className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-sage bg-paper px-5 py-7 text-center transition-colors hover:border-botanical hover:bg-ivory/60 focus-within:ring-2 focus-within:ring-botanical"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-botanical">
                <Upload className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="mt-3 text-sm font-medium text-ink">Click to choose photographs</span>
              <span id="photos-help" className="mt-1 text-xs text-[#5B625B]">
                JPG, PNG, WebP or AVIF · up to {cfg.maxFiles} photos · max {cfg.maxFileSizeMb} MB each
              </span>
            </label>
            {renderError('photos')}

            {files.length > 0 && (
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Selected photographs">
                {files.map((file, i) => {
                  const key = `${file.name}-${file.lastModified}-${file.size}`;
                  return (
                    <li key={key} className="relative overflow-hidden rounded-sm border border-line bg-ivory">
                      {previews[key] ? (
                        <img src={previews[key]} alt={`Preview of ${file.name}`} className="h-24 w-full object-cover" />
                      ) : (
                        <div className="h-24 w-full" />
                      )}
                      <div className="flex items-center justify-between gap-1 px-2 py-1.5">
                        <span className="truncate text-[10px] text-[#4E554E]" title={file.name}>
                          {file.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(i)}
                          aria-label={`Remove ${file.name}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-[#5B625B] hover:bg-white hover:text-[#9A3B2C] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Consent */}
        <div className="mt-8 border-t border-line pt-6">
          <div className="flex items-start gap-3">
            <input
              id="field-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setField('consent', e.target.checked)}
              onBlur={() => handleBlur('consent')}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'err-consent' : undefined}
              className="mt-1 h-5 w-5 shrink-0 scroll-mt-40 rounded-sm accent-[#385747]"
            />
            <div className="text-sm leading-relaxed text-[#3F473F]">
              <label htmlFor="field-consent" className="cursor-pointer">
                I agree that Kingsman Landscaping may use the information I provide to respond to my enquiry.{' '}
                <span className="text-botanical">*</span>
              </label>{' '}
              <Link to="/privacy-policy" className="font-medium text-botanical underline underline-offset-2 hover:text-ink">
                Read the Privacy Policy
              </Link>
              .
            </div>
          </div>
          {renderError('consent')}

          <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" size="lg" disabled={sending} withArrow>
              {sending ? 'Sending…' : 'Request My Free Quote'}
            </Button>
            <p className="flex items-center gap-1.5 text-xs text-[#5B625B]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-botanical" strokeWidth={1.6} aria-hidden="true" />
              Protected by spam checks and submission rate limits.
            </p>
          </div>
        </div>
      </form>

      {/* Alternative direct links below form */}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5B625B]">
        <span>Prefer to contact us directly on a review platform?</span>
        <a href={listingUrls.barkProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-botanical hover:underline">
          Bark profile <ExternalLink className="h-3 w-3" />
        </a>
        <a href={listingUrls.yellProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-botanical hover:underline">
          Yell listing <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
