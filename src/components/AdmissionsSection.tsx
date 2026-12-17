import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { SchoolContent } from '../data/schoolContent';

interface AdmissionsSectionProps {
  content: SchoolContent;
}

interface FormValues {
  studentName: string;
  parentName: string;
  phone: string;
  applyingClass: string;
  customClass: string;
  message: string;
}

interface FormErrors {
  studentName?: string;
  parentName?: string;
  phone?: string;
  applyingClass?: string;
  customClass?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  studentName: '',
  parentName: '',
  phone: '',
  applyingClass: '',
  customClass: '',
  message: '',
};

function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function AdmissionsSection({ content }: AdmissionsSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    formattedMessage: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name (at least 2 characters).';
    }

    if (!form.parentName.trim() || form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian’s full name.';
    }

    const cleanPhone = normalizeIndianPhone(form.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!form.applyingClass.trim()) {
      nextErrors.applyingClass = 'Please select the class or wing applying for.';
    } else if (
      form.applyingClass === '__custom__' &&
      (!form.customClass.trim() || form.customClass.trim().length < 2)
    ) {
      nextErrors.customClass = 'Please specify the class applying for.';
    }

    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please enter a brief enquiry message (at least 5 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    const resolvedClass =
      values.applyingClass === '__custom__'
        ? values.customClass.trim()
        : values.applyingClass.trim();

    const cleanPhone = normalizeIndianPhone(values.phone);

    const formattedMessage = [
      `Admission Enquiry — ${content.identity.name}`,
      `Student Name: ${values.studentName.trim()}`,
      `Parent / Guardian Name: ${values.parentName.trim()}`,
      `Phone Number: +91 ${cleanPhone}`,
      `Class Applying For: ${resolvedClass}`,
      `Message: ${values.message.trim()}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${content.identity.whatsappDigits}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setSubmittedPayload({ whatsappUrl, formattedMessage });
    setCopied(false);

    // Open WhatsApp via a standard anchor click (avoids window.open in sandboxed frames)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section
      id="admissions"
      className="border-t border-neutral-200/80 bg-forest-50/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Guidance */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-700">
                Admissions Enquiry
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-950 text-balance">
                Begin Your Child’s Journey With Us
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
                Submit your admission enquiry using the form. Details are sent directly to the{' '}
                {content.identity.name} office via WhatsApp so our staff can confirm class availability, required documents, and campus visit timings.
              </p>

              <ol className="mt-8 space-y-5 border-t border-neutral-200 pt-6">
                <li className="flex gap-3">
                  <span className="font-serif text-sm font-semibold tabular-nums text-gold-700">
                    01.
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-forest-950">
                      Share Student &amp; Parent Details
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                      Enter your child’s name, guardian contact number, and preferred class level.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-sm font-semibold tabular-nums text-gold-700">
                    02.
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-forest-950">
                      Send Pre-Filled WhatsApp Enquiry
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                      Your validated enquiry opens directly in WhatsApp addressed to {content.identity.phoneDisplay}.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-sm font-semibold tabular-nums text-gold-700">
                    03.
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-forest-950">
                      Direct Confirmation from School Office
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                      School management confirms seat availability, fee particulars, and interaction schedule directly.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-5">
              <p className="text-xs font-medium text-neutral-500">
                Prefer speaking with the school office directly?
              </p>
              <a
                href={content.identity.phoneHref}
                className="mt-2 inline-flex items-center gap-2 text-base font-semibold tabular-nums text-forest-900 hover:text-gold-700 transition-colors"
              >
                <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span>{content.identity.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-forest-950">
                Admission Enquiry Form
              </h3>
              <p className="mt-1 text-xs text-neutral-500">
                All marked fields are required before sending via WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Student Name */}
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-xs font-semibold text-neutral-800 mb-1.5"
                    >
                      Student Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      required
                      value={values.studentName}
                      onChange={(e) => handleFieldChange('studentName', e.target.value)}
                      placeholder="Enter student full name"
                      aria-invalid={Boolean(errors.studentName)}
                      aria-describedby={errors.studentName ? 'studentName-error' : undefined}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${
                        errors.studentName
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-neutral-300 bg-white focus:border-forest-900'
                      }`}
                    />
                    {errors.studentName && (
                      <p
                        id="studentName-error"
                        className="mt-1.5 flex items-start gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  {/* Parent Name */}
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-semibold text-neutral-800 mb-1.5"
                    >
                      Parent / Guardian Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      required
                      value={values.parentName}
                      onChange={(e) => handleFieldChange('parentName', e.target.value)}
                      placeholder="Enter parent or guardian name"
                      aria-invalid={Boolean(errors.parentName)}
                      aria-describedby={errors.parentName ? 'parentName-error' : undefined}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${
                        errors.parentName
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-neutral-300 bg-white focus:border-forest-900'
                      }`}
                    />
                    {errors.parentName && (
                      <p
                        id="parentName-error"
                        className="mt-1.5 flex items-start gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.parentName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-neutral-800 mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="e.g. 9411096317"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm tabular-nums text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-neutral-300 bg-white focus:border-forest-900'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 flex items-start gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Class Applying For */}
                  <div>
                    <label
                      htmlFor="applyingClass"
                      className="block text-xs font-semibold text-neutral-800 mb-1.5"
                    >
                      Class Applying For <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="applyingClass"
                      name="applyingClass"
                      required
                      value={values.applyingClass}
                      onChange={(e) => handleFieldChange('applyingClass', e.target.value)}
                      aria-invalid={Boolean(errors.applyingClass)}
                      aria-describedby={
                        errors.applyingClass ? 'applyingClass-error' : undefined
                      }
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-neutral-900 focus:outline-none ${
                        errors.applyingClass
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-neutral-300 bg-white focus:border-forest-900'
                      }`}
                    >
                      <option value="">Select class or school wing</option>
                      {content.academics.stages.map((stage) => {
                        const label = stage.confirmed
                          ? `${stage.stageName} (${stage.classRange})`
                          : stage.stageName;
                        return (
                          <option key={stage.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                      <option value="__custom__">Specify Class Manually</option>
                    </select>
                    {errors.applyingClass && (
                      <p
                        id="applyingClass-error"
                        className="mt-1.5 flex items-start gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.applyingClass}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Custom Class Input */}
                {values.applyingClass === '__custom__' && (
                  <div>
                    <label
                      htmlFor="customClass"
                      className="block text-xs font-semibold text-neutral-800 mb-1.5"
                    >
                      Enter Specific Class Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="customClass"
                      name="customClass"
                      type="text"
                      required
                      value={values.customClass}
                      onChange={(e) => handleFieldChange('customClass', e.target.value)}
                      placeholder="e.g. Nursery, Class I, Class V"
                      aria-invalid={Boolean(errors.customClass)}
                      aria-describedby={errors.customClass ? 'customClass-error' : undefined}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${
                        errors.customClass
                          ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                          : 'border-neutral-300 bg-white focus:border-forest-900'
                      }`}
                    />
                    {errors.customClass && (
                      <p
                        id="customClass-error"
                        className="mt-1.5 flex items-start gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.customClass}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-neutral-800 mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share student age, preferred academic session, or any questions for the school office."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${
                      errors.message
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                        : 'border-neutral-300 bg-white focus:border-forest-900'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 flex items-start gap-1 text-xs text-red-700"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-forest-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
                  >
                    <MessageSquare className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>Submit Enquiry via WhatsApp</span>
                  </button>
                </div>
              </form>

              {/* Confirmation & Direct WhatsApp Fallback Card */}
              {submittedPayload && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-forest-800/25 bg-forest-50 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest-800"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif text-base font-semibold text-forest-950">
                        Enquiry Prepared for WhatsApp
                      </h4>
                      <p className="mt-1 text-xs text-neutral-600">
                        If WhatsApp did not open automatically, click the button below to send your pre-filled admission enquiry directly.
                      </p>

                      <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-neutral-200 bg-white p-3 font-sans text-xs leading-relaxed text-neutral-700">
                        {submittedPayload.formattedMessage}
                      </pre>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={submittedPayload.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-forest-900 px-4 py-2 text-xs font-semibold text-white hover:bg-forest-800 transition-colors"
                        >
                          <span>Open WhatsApp Chat</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-neutral-50 transition-colors"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copied ? 'Copied' : 'Copy Enquiry Text'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
