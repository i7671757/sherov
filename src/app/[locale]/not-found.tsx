import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { defaultLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";

/** Shown inside the site layout for any unknown path. */
export default async function NotFound() {
  // The language of an unknown path cannot be read here, so the default is used.
  const t = await getMessages(defaultLocale);

  return (
    <section className="container-page py-28 lg:py-40">
      <h1 className="h-section">{t.notFound.title}</h1>
      <p className="mt-4 max-w-[48ch] text-lg text-muted-foreground">
        {t.notFound.text}
      </p>
      <Link href={`/${defaultLocale}`} className={`${buttonVariants()} mt-8`}>
        {t.notFound.home}
      </Link>
    </section>
  );
}
