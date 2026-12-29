import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}

/** Header pelat editorial terbuka di atas kanvas mineral tanpa bingkai kartu ganda. */
export function PageHeader({ eyebrow, title, lead, aside, children }: PageHeaderProps) {
  return (
    <header className="border-b border-line pb-7">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-medium text-primary">{eyebrow}</p>
          )}
          <h1 className="editorial-title mt-1.5 text-3xl font-medium text-ink sm:text-4xl lg:text-[42px]">
            {title}
          </h1>
          {lead && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
              {lead}
            </p>
          )}
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
      {children}
    </header>
  );
}
