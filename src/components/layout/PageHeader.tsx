import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}

/** Header halaman modern berbentuk kartu putih bersih dengan aksen pil biru klinis. */
export function PageHeader({ eyebrow, title, lead, aside, children }: PageHeaderProps) {
  return (
    <header className="card-lg p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          {eyebrow && (
            <span className="tag">{eyebrow}</span>
          )}
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {title}
          </h1>
          {lead && <p className="mt-2 text-sm leading-relaxed text-muted">{lead}</p>}
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
      {children}
    </header>
  );
}
