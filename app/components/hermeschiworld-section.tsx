"use client";

import { Reveal } from "./reveal";
import { useLocale } from "@/lib/use-locale";

const hermesWorldUrl = "https://hermeschiworld.ir";
const playUrl = "https://hermeschiworld.ir/play/web/";

export function HermesChiWorldSection() {
  const { t } = useLocale();

  return (
    <section id="hermeschiworld" className="py-20 md:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <div className="mb-5 flex justify-center">
          <img
            src="/hermeschiworld-crest.png?v=4"
            alt={t('hermeschiworld.title')}
            className="h-20 w-auto md:h-24"
          />
        </div>
        <p className="micro-label">{t('hermeschiworld.badge')}</p>
        <h2 className="editorial-display mt-4 text-4xl text-[var(--foreground)] md:text-5xl">
          {t('hermeschiworld.builtWith')}
        </h2>
        <p className="mt-5 text-base text-[var(--muted-strong)] md:text-lg">
          {t('hermeschiworld.desc')}
        </p>
      </Reveal>

      <Reveal delay={120}>
        <article className="frame mt-14 overflow-hidden">
          <div className="grid gap-px bg-[var(--border)] lg:grid-cols-[0.85fr_1.15fr]">
            <div className="bg-[var(--background)] p-6 md:p-8">
              <p className="micro-label text-[var(--brand)]">{t('hermeschiworld.title')}</p>
              <h3 className="editorial-display mt-4 max-w-xl text-3xl text-[var(--foreground)] md:text-4xl">
                {t('hermeschiworld.subtitle')}
              </h3>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted-strong)] md:text-base">
                {t('hermeschiworld.desc')}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={hermesWorldUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium tracking-tight"
                >
                  {t('hermeschiworld.visit')}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium tracking-tight"
                >
                  {t('hermeschiworld.play')}
                </a>
              </div>
            </div>

            <div className="bg-[var(--panel)] p-4 md:p-6">
              <div className="frame overflow-hidden">
                <video
                  src="/hermeschiworld-demo.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                <span className="micro-label">{t('hermeschiworld.title')}</span>
                <span className="rounded-full border border-[var(--brand-line)] bg-[var(--brand-soft)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                  Live
                </span>
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

