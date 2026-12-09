import { useState, type FormEvent } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { MagneticButton } from '@/components/ui/MagneticButton';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_VALUES: FormValues = { name: '', email: '', message: '' };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please tell me your name.';
  else if (name.length > 100) errors.name = 'Please keep your name under 100 characters.';

  if (!email) errors.email = 'Please add an email address so I can reply.';
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = 'That email address does not look quite right.';

  if (message.length < 10) errors.message = 'Please share a little more detail (at least 10 characters).';
  else if (message.length > 2000) errors.message = 'Please keep your message under 2000 characters.';

  return errors;
}

const FIELD_CLASS =
  'focus-ring w-full rounded-2xl border bg-midnight px-5 py-4 text-ivory placeholder:text-muted transition-colors duration-300';

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const borderFor = (field: keyof FormValues) => (errors[field] ? 'border-error' : 'border-line hover:border-mist focus:border-mist');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitState('submitting');
    const { error } = await supabase.from('contact_messages').insert({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });

    if (error) {
      setSubmitState('error');
      return;
    }

    const { data: emailData, error: emailError } = await supabase.functions.invoke('send-contact-email', {
      body: {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      },
    });
    if (emailError || !emailData?.ok) console.error('Contact notification email failed', emailError);

    setValues(EMPTY_VALUES);
    setSubmitState('success');
  };

  if (submitState === 'success') {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-6 rounded-3xl border border-line bg-deep p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-clover text-clover">
          <CircleCheck size={26} strokeWidth={1.4} />
        </span>
        <h3 className="text-3xl">Thank you, your message has arrived.</h3>
        <p className="leading-[1.5] text-muted">
          I read every note personally. Expect a reply at the address you shared.
        </p>
        <button
          type="button"
          onClick={() => setSubmitState('idle')}
          className="focus-ring text-sm font-medium text-mist underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = submitState === 'submitting';

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-3xl border border-line bg-deep p-8 sm:p-10"
      aria-label="Contact form"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-muted">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`${FIELD_CLASS} ${borderFor('name')}`}
            placeholder="Your name"
          />
          {errors.name ? <span id="name-error" className="text-xs text-error">{errors.name}</span> : null}
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`${FIELD_CLASS} ${borderFor('email')}`}
            placeholder="you@example.com"
          />
          {errors.email ? <span id="email-error" className="text-xs text-error">{errors.email}</span> : null}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-muted">
        Message
        <textarea
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => updateField('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${FIELD_CLASS} ${borderFor('message')} resize-y`}
          placeholder="Tell me about your idea, project, or question."
        />
        {errors.message ? <span id="message-error" className="text-xs text-error">{errors.message}</span> : null}
      </label>

      {submitState === 'error' ? (
        <p role="alert" className="flex items-start gap-3 rounded-2xl border border-error px-5 py-4 text-sm text-ivory">
          <CircleAlert size={18} className="mt-0.5 shrink-0 text-error" />
          Your message could not be sent right now. Please try again, or reach me directly by email.
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-muted">Your details are only used to reply to you.</p>
        <MagneticButton type="submit" variant="solid" disabled={submitting}>
          {submitting ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
          {submitting ? 'Sending' : 'Send message'}
        </MagneticButton>
      </div>
    </form>
  );
}
