import { useEffect, useState } from 'react';
import { CircleCheck, CircleAlert, KeyRound, LoaderCircle, LogOut, MoonStar, Save, ShieldX, UploadCloud } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSiteContent } from '@/context/SiteContentContext';
import { type SiteContent } from '@/content/siteContent';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Field, Panel, SectionCard, AddButton } from '@/admin/fields';
import { normalizeSiteContent } from '@/content/siteContent';

type Status = 'idle' | 'saving' | 'saved' | 'error';

interface SessionState {
  userId: string;
}

async function signInAsAdmin(email: string, password: string): Promise<string | null> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return 'That email and password combination did not work.';

  const { data: membership, error: membershipError } = await supabase
    .from('admin_users')
    .select('id')
    .maybeSingle();

  if (membershipError || !membership) {
    await supabase.auth.signOut();
    return 'This account does not have admin access.';
  }

  return null;
}

function AdminSignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const failureMessage = await signInAsAdmin(email.trim(), password);
    if (failureMessage) {
      setError(failureMessage);
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <form
        onSubmit={submit}
        className="flex w-full max-w-md flex-col gap-6 rounded-3xl border border-line bg-deep p-8 sm:p-10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold">
          <MoonStar size={20} strokeWidth={1.5} />
        </span>
        <div>
          <h1 className="text-3xl">Admin sign in</h1>
          <p className="mt-2 text-sm text-muted">Private area for managing website content.</p>
        </div>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="focus-ring w-full rounded-2xl border border-line bg-midnight px-5 py-4 text-ivory placeholder:text-muted"
            placeholder="you@example.com"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="focus-ring w-full rounded-2xl border border-line bg-midnight px-5 py-4 text-ivory placeholder:text-muted"
            placeholder="Your password"
          />
        </label>
        {error ? (
          <p role="alert" className="flex items-center gap-3 rounded-2xl border border-error px-5 py-4 text-sm text-ivory">
            {error.includes('admin access') ? (
              <ShieldX size={18} className="shrink-0 text-error" />
            ) : (
              <CircleAlert size={18} className="shrink-0 text-error" />
            )}
            {error}
          </p>
        ) : null}
        <MagneticButton type="submit" variant="solid" disabled={busy}>
          {busy ? <LoaderCircle size={16} className="animate-spin" /> : null}
          Sign in
        </MagneticButton>
        <a href="#/" className="focus-ring text-center text-sm text-muted underline-offset-4 hover:underline">
          Back to website
        </a>
      </form>
    </div>
  );
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function PasswordPanel({ onSignOut }: { onSignOut: () => void }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  const changePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    if (newPassword.length < 8) {
      setMessage({ kind: 'error', text: 'The new password must be at least 8 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ kind: 'error', text: 'The new passwords do not match.' });
      return;
    }
    setBusy(true);
    setMessage(null);

    const { data: { user } } = await supabase.auth.getUser();
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user?.email ?? '',
      password: currentPassword,
    });
    if (verifyError) {
      setMessage({ kind: 'error', text: 'Your current password is incorrect.' });
      setBusy(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
    if (updateError) {
      setMessage({ kind: 'error', text: 'The password could not be changed. Please try again.' });
      setBusy(false);
      return;
    }

    setMessage({ kind: 'ok', text: 'Password changed. Other devices have been signed out.' });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setBusy(false);
  };

  return (
    <SectionCard title="Password">
      <form onSubmit={changePassword} className="flex flex-col gap-5">
        <Field
          label="Current password"
          type="password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={setCurrentPassword}
        />
        <Field
          label="New password (at least 8 characters)"
          type="password"
          autoComplete="new-password"
          value={newPassword}
          onChange={setNewPassword}
        />
        <Field
          label="Repeat new password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={setConfirmPassword}
        />
        {message ? (
          message.kind === 'ok' ? (
            <p className="flex items-center gap-2 text-sm text-clover">
              <CircleCheck size={16} strokeWidth={1.5} /> {message.text}
            </p>
          ) : (
            <p role="alert" className="flex items-center gap-2 text-sm text-error">
              <CircleAlert size={16} strokeWidth={1.5} /> {message.text}
            </p>
          )
        ) : null}
        <button
          type="submit"
          disabled={busy}
          className="focus-ring flex w-fit items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ivory transition-colors duration-300 hover:border-mist hover:text-mist disabled:opacity-50"
        >
          {busy ? <LoaderCircle size={15} className="animate-spin" /> : <KeyRound size={15} strokeWidth={1.5} />}
          Change password
        </button>
      </form>
    </SectionCard>
  );
}

function AdminEditor({ onSignOut }: { onSignOut: () => void }) {
  const { content, refresh } = useSiteContent();
  const [draft, setDraft] = useState<SiteContent>(() => deepClone(content));
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const update = (mutate: (next: SiteContent) => void) => {
    setDraft((current) => {
      const next = deepClone(current);
      mutate(next);
      return next;
    });
    setStatus('idle');
  };

  const loadDraft = async () => {
    const { data, error } = await supabase
      .from('content_drafts')
      .select('content')
      .eq('slug', 'portfolio')
      .maybeSingle();
    if (!error && data?.content) {
      setDraft(normalizeSiteContent(data.content));
    }
  };

  useEffect(() => {
    void loadDraft();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveDraft = async () => {
    setStatus('saving');
    setErrorMessage('');
    const { error } = await supabase
      .from('content_drafts')
      .upsert({ slug: 'portfolio', content: draft, updated_at: new Date().toISOString() });
    if (error) {
      setStatus('error');
      setErrorMessage('The draft could not be saved. Please try again.');
      return;
    }
    setStatus('saved');
  };

  const publish = async () => {
    setStatus('saving');
    setErrorMessage('');
    const { error } = await supabase
      .from('site_content')
      .upsert({
        slug: 'portfolio',
        published_content: draft,
        published_at: new Date().toISOString(),
      });
    if (error) {
      setStatus('error');
      setErrorMessage('Publishing failed. Please try again.');
      return;
    }
    await refresh();
    setStatus('saved');
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-32">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">Admin</p>
          <h1 className="mt-3 text-4xl">Website content</h1>
          <p className="mt-2 text-sm text-muted">
            Edits stay private until you publish. Publishing updates the live website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            void supabase.auth.signOut({ scope: 'global' });
            onSignOut();
          }}
          className="focus-ring flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ivory transition-colors duration-300 hover:border-mist hover:text-mist"
        >
          <LogOut size={15} strokeWidth={1.5} />
          Sign out
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-4">
        <MagneticButton variant="ghost" onClick={saveDraft} disabled={status === 'saving'}>
          {status === 'saving' ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
          Save draft
        </MagneticButton>
        <MagneticButton variant="solid" onClick={publish} disabled={status === 'saving'}>
          <UploadCloud size={16} />
          Publish changes
        </MagneticButton>
        {status === 'saved' ? (
          <span className="flex items-center gap-2 text-sm text-clover">
            <CircleCheck size={16} strokeWidth={1.5} /> Saved and live
          </span>
        ) : null}
        {status === 'error' ? (
          <span role="alert" className="flex items-center gap-2 text-sm text-error">
            <CircleAlert size={16} strokeWidth={1.5} /> {errorMessage}
          </span>
        ) : null}
      </div>

      <SectionCard title="Hero (top of page)">
        <Field label="Small label" value={draft.hero.label} onChange={(v) => update((n) => { n.hero.label = v; })} />
        <Field label="Main headline" value={draft.hero.heading} onChange={(v) => update((n) => { n.hero.heading = v; })} textarea />
        <Field label="Description" value={draft.hero.description} onChange={(v) => update((n) => { n.hero.description = v; })} textarea />
        <Field label="Tagline" value={draft.hero.tagline} onChange={(v) => update((n) => { n.hero.tagline = v; })} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="First button text" value={draft.hero.primaryCta} onChange={(v) => update((n) => { n.hero.primaryCta = v; })} />
          <Field label="Second button text" value={draft.hero.secondaryCta} onChange={(v) => update((n) => { n.hero.secondaryCta = v; })} />
        </div>
      </SectionCard>

      <SectionCard title="About">
        <Field label="Small label" value={draft.about.label} onChange={(v) => update((n) => { n.about.label = v; })} />
        <Field label="Heading" value={draft.about.heading} onChange={(v) => update((n) => { n.about.heading = v; })} textarea />
        {draft.about.paragraphs.map((paragraph, index) => (
          <Field
            key={index}
            label={`Paragraph ${index + 1}`}
            value={paragraph}
            textarea
            onChange={(v) => update((n) => { n.about.paragraphs[index] = v; })}
          />
        ))}
        <AddButton
          label="Add paragraph"
          onClick={() => update((n) => { n.about.paragraphs.push('New paragraph'); })}
        />
      </SectionCard>

      <SectionCard title="Services">
        {draft.services.services.map((service, index) => (
          <Panel
            key={service.id}
            title={service.title || `Service ${index + 1}`}
            onRemove={() => update((n) => { n.services.services.splice(index, 1); })}
          >
            <Field label="Title" value={service.title} onChange={(v) => update((n) => { n.services.services[index].title = v; })} />
            <Field label="Description" value={service.description} textarea onChange={(v) => update((n) => { n.services.services[index].description = v; })} />
          </Panel>
        ))}
        <AddButton
          label="Add service"
          onClick={() => update((n) => {
            n.services.services.push({ id: `service-${Date.now()}`, title: 'New service', description: '', icon: 'Sparkles' });
          })}
        />
      </SectionCard>

      <SectionCard title="Ad concepts">
        {draft.ads.concepts.map((concept, index) => (
          <Panel key={concept.id} title={concept.label || `Ad ${index + 1}`}>
            <Field label="Label" value={concept.label} onChange={(v) => update((n) => { n.ads.concepts[index].label = v; })} />
            <Field label="Description" value={concept.description} textarea onChange={(v) => update((n) => { n.ads.concepts[index].description = v; })} />
            <Field
              label="Video URL (mp4 link)"
              value={concept.mediaUrl}
              placeholder="https://..."
              onChange={(v) => update((n) => {
                n.ads.concepts[index].mediaUrl = v;
                n.ads.concepts[index].mediaType = v ? 'video' : 'empty';
              })}
            />
          </Panel>
        ))}
      </SectionCard>

      <SectionCard title="Skills">
        {draft.skills.groups.map((group, index) => (
          <Panel
            key={group.id}
            title={group.title || `Group ${index + 1}`}
            onRemove={() => update((n) => { n.skills.groups.splice(index, 1); })}
          >
            <Field label="Group title" value={group.title} onChange={(v) => update((n) => { n.skills.groups[index].title = v; })} />
            <Field
              label="Items (separate with commas)"
              value={group.items.join(', ')}
              textarea
              onChange={(v) => update((n) => {
                n.skills.groups[index].items = v.split(',').map((item) => item.trim()).filter(Boolean);
              })}
            />
          </Panel>
        ))}
        <AddButton
          label="Add skill group"
          onClick={() => update((n) => {
            n.skills.groups.push({ id: `group-${Date.now()}`, title: 'New group', items: [] });
          })}
        />
      </SectionCard>

      <SectionCard title="Common questions">
        {draft.faq.items.map((item, index) => (
          <Panel
            key={item.id}
            title={item.question || `Question ${index + 1}`}
            onRemove={() => update((n) => { n.faq.items.splice(index, 1); })}
          >
            <Field label="Question" value={item.question} onChange={(v) => update((n) => { n.faq.items[index].question = v; })} />
            <Field label="Answer" value={item.answer} textarea onChange={(v) => update((n) => { n.faq.items[index].answer = v; })} />
          </Panel>
        ))}
        <AddButton
          label="Add question"
          onClick={() => update((n) => {
            n.faq.items.push({ id: `faq-${Date.now()}`, question: 'New question', answer: '' });
          })}
        />
      </SectionCard>

      <PasswordPanel onSignOut={onSignOut} />
    </div>
  );
}

export function AdminApp() {
  const [session, setSession] = useState<SessionState | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, newSession) => {
      if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        (async () => {
          if (!newSession) {
            setSession(null);
            setChecking(false);
            return;
          }

          const { data: membership } = await supabase
            .from('admin_users')
            .select('id')
            .maybeSingle();

          setSession(membership ? { userId: newSession.user.id } : null);
          setChecking(false);
        })();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">
        <LoaderCircle size={22} className="animate-spin" />
      </div>
    );
  }

  if (!session) return <AdminSignIn />;

  return <AdminEditor key={session.userId} onSignOut={() => supabase.auth.signOut()} />;
}
