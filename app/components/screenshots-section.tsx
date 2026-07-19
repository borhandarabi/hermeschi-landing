"use client";

import Image from "next/image";
import { Reveal } from "./reveal";
import { useLocale } from "@/lib/use-locale";

export function ScreenshotsSection() {
  const { t } = useLocale();

  const screenshots = [
    { title: t('features.chat.title'), caption: t('features.chat.desc'), src: "/screenshots/chat.png" },
    { title: t('features.swarm.title'), caption: t('features.swarm.desc'), src: "/screenshots/conductor.png" },
    { title: t('features.dashboard.title'), caption: t('features.dashboard.desc'), src: "/screenshots/dashboard.png" },
    { title: t('features.memory.title'), caption: t('features.memory.desc'), src: "/screenshots/memory.png" },
    { title: t('features.terminal.title'), caption: t('features.terminal.desc'), src: "/screenshots/terminal.png" },
    { title: t('settings.title'), caption: t('settings.title'), src: "/screenshots/settings.png" },
  ];

  return (
    <section id="screenshots" className="py-20 md:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="micro-label">{t('screenshots.title')}</p>
        <h2 className="editorial-display mt-4 text-4xl text-[var(--foreground)] md:text-5xl">
          {t('screenshots.subtitle')}
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-px bg-[var(--border)] md:grid-cols-2">
        {screenshots.map((shot, index) => (
          <Reveal key={shot.title} delay={index * 70}>
            <figure className="bg-[var(--background)]">
              <div className="border-b border-[var(--border-subtle)] px-6 py-4">
                <p className="micro-label">{`Screen ${String(index + 1).padStart(2, "0")}`}</p>
                <p className="mt-1 text-base font-semibold tracking-tight text-[var(--foreground)]">
                  {shot.title}
                </p>
                <p className="mt-1 text-sm text-[var(--muted-strong)]">
                  {shot.caption}
                </p>
              </div>
              <div className="p-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border)] bg-[var(--panel)]">
                  <Image
                    src={shot.src}
                    alt={`${shot.title} screenshot`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
