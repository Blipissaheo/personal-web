import type { ReactNode } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const INPUT_CLASS =
  'focus-ring w-full rounded-2xl border border-line bg-midnight px-4 py-3 text-sm text-ivory placeholder:text-muted transition-colors duration-300 hover:border-mist';

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  type?: 'text' | 'password';
  autoComplete?: string;
}

export function Field({ label, value, onChange, textarea, rows = 3, placeholder, type = 'text', autoComplete }: FieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-muted">
      {label}
      {textarea ? (
        <textarea
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={`${INPUT_CLASS} resize-y leading-[1.5]`}
        />
      ) : (
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT_CLASS}
        />
      )}
    </label>
  );
}

interface PanelProps {
  title: string;
  children: ReactNode;
  onRemove?: () => void;
}

export function Panel({ title, children, onRemove }: PanelProps) {
  return (
    <div className="rounded-3xl border border-line bg-deep p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h3 className="text-sm font-medium uppercase tracking-[0.24em] text-lavender">{title}</h3>
        {onRemove ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${title}`}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-error hover:text-error"
          >
            <Trash2 size={15} strokeWidth={1.5} />
          </button>
        ) : null}
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </div>
  );
}

interface SectionCardProps {
  title: string;
  children: ReactNode;
}

export function SectionCard({ title, children }: SectionCardProps) {
  return (
    <section className="rounded-3xl border border-line bg-layer/40 p-6 sm:p-10">
      <h2 className="font-display text-3xl text-ivory">{title}</h2>
      <div className="mt-8 flex flex-col gap-6">{children}</div>
    </section>
  );
}

interface AddButtonProps {
  label: string;
  onClick: () => void;
}

export function AddButton({ label, onClick }: AddButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="focus-ring flex items-center justify-center gap-2 rounded-full border border-dashed border-line px-6 py-3 text-sm text-muted transition-colors duration-300 hover:border-mist hover:text-ivory"
    >
      <Plus size={15} strokeWidth={1.5} />
      {label}
    </button>
  );
}
