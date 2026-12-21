import { DownloadIcon, FileTextIcon } from "lucide-react";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { documents } from "@/config/documents";
import type { Messages } from "@/i18n/get-messages";

export function Documents({ t }: { t: Messages }) {
  return (
    <section
      id="documents"
      tabIndex={-1}
      aria-labelledby="documents-title"
      className="bg-surface py-20 outline-none lg:py-28"
    >
      <div className="container-page grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="documents-title" className="h-section">
            {t.documents.title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg text-muted-foreground">
            {t.documents.lead}
          </p>
          <p className="mt-3 max-w-[44ch] text-muted-foreground">
            {t.documents.note}
          </p>
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "mt-8 w-full sm:w-auto",
            )}
          >
            {t.cta.requestDocuments}
          </a>
        </div>

        <ul className="border-t border-navy-900/25 lg:col-span-7">
          {documents.map((document) => {
            const item = t.documents.items[document.id];
            return (
              <li
                key={document.id}
                className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border py-5 sm:flex-nowrap"
              >
                <FileTextIcon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-7 shrink-0 text-navy-700"
                />
                <div className="min-w-0 flex-1 basis-[calc(100%-3.25rem)] sm:basis-0">
                  <h3 className="font-heading text-xl leading-tight font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                    {item.text}
                  </p>
                </div>
                {document.file ? (
                  <a
                    href={document.file}
                    download
                    className="ml-[3.25rem] inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-cyan-ink underline decoration-1 hover:text-navy-900 sm:ml-0"
                  >
                    <DownloadIcon aria-hidden="true" className="size-5" />
                    {t.documents.download}
                    <span className="sr-only"> — {item.title}</span>
                  </a>
                ) : (
                  <span className="ml-[3.25rem] shrink-0 text-[0.9375rem] text-muted-foreground sm:ml-0">
                    {t.documents.onRequest}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
