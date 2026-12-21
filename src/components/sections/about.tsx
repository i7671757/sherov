import { siteConfig } from "@/config/site";
import type { Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";

/** "Why work with us": six verified capabilities, set as a ruled list. */
export function About({ t }: { t: Messages }) {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="bg-surface py-20 outline-none lg:py-28"
    >
      <div className="container-page grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 id="about-title" className="h-section">
              {t.about.title}
            </h2>
            <p className="mt-5 max-w-[44ch] text-lg text-muted-foreground">
              {fmt(t.about.lead, { brand: siteConfig.name })}
            </p>
          </div>
        </div>

        <dl className="border-t border-navy-900/25 lg:col-span-7">
          {t.about.items.map((item) => (
            <div
              key={item.title}
              className="grid gap-x-8 gap-y-1 border-b border-border py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <dt className="font-heading text-2xl leading-tight font-bold">
                {item.title}
              </dt>
              <dd className="text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
