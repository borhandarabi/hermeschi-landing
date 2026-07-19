"use client";

import { Reveal } from "./reveal";
import { TerminalCommand } from "./terminal-command";
import { useLocale } from "@/lib/use-locale";

export function SetupSection() {
  const { t } = useLocale();

  return (
    <section id="setup" className="py-20 md:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="micro-label">{t('setup.title')}</p>
        <h2 className="editorial-display mt-4 text-4xl text-[var(--foreground)] md:text-5xl">
          {t('setup.subtitle')}
        </h2>
      </Reveal>

      <Reveal delay={100}>
        <div className="mx-auto mt-14 max-w-3xl frame overflow-hidden">
          <div className="border-b border-[var(--border-subtle)] px-6 py-5">
            <div className="flex flex-col gap-1">
              <p className="micro-label">{t('setup.step1')}</p>
              <p className="text-base font-semibold text-[var(--foreground)]">
                {t('setup.step1Desc')}
              </p>
            </div>
          </div>

          <div className="px-6 py-5">
            <div className="mt-4">
              <TerminalCommand
                lines={[
                  { text: "curl -fsSL https://hermeschi.ir/install.sh | bash" },
                ]}
              />
            </div>
          </div>

          <div className="border-y border-[var(--border-subtle)] px-6 py-5">
            <div className="flex flex-col gap-1">
              <p className="micro-label">{t('setup.step2')}</p>
              <p className="text-base font-semibold text-[var(--foreground)]">
                {t('setup.step2Desc')}
              </p>
            </div>
          </div>

          <div className="px-6 py-5">
            <div className="mt-4">
              <TerminalCommand
                lines={[
                  { text: "hermes gateway run", comment: "# terminal 1 · :8642" },
                  { text: "cd ~/hermeschi && pnpm dev", comment: "# terminal 2 · :3000" },
                ]}
                copyText={"hermes gateway run\ncd ~/hermeschi && pnpm dev"}
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
