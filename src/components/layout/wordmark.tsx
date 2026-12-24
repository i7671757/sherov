import Image from "next/image";
import { cn } from "cn";

import { siteConfig } from "@/config/site";

/**
 * The shield from the Sherov logo next to the business name set as a wordmark.
 * The name follows `siteConfig.name`; the full logo lives in the footer.
 * `label` is the translated "{brand} — home" sentence: the part after the name
 * is read out by screen readers, so the link says where it goes.
 */
export function Wordmark({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const [first, ...rest] = siteConfig.name.split(" ");
  const spokenSuffix = label.replace("{brand}", "");

  return (
    <a
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 rounded-md font-heading text-xl leading-none font-extrabold tracking-[0.07em] uppercase sm:text-[1.375rem]",
        className,
      )}
    >
      <Image
        src="/images/sherov-mark.png"
        alt=""
        width={443}
        height={512}
        sizes="40px"
        loading="eager"
        className="h-10 w-auto shrink-0 sm:h-11"
      />
      <span>
        {first}
        {rest.length > 0 && (
          <>
            {" "}
            <span className="font-medium text-ice">{rest.join(" ")}</span>
          </>
        )}
        <span className="sr-only">{spokenSuffix}</span>
      </span>
    </a>
  );
}
