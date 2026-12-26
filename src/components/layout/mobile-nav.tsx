"use client";

import { useRef, useState } from "react";
import { cn } from "cn";
import { MenuIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type Props = {
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  labels: { open: string; close: string; title: string; nav: string };
  className?: string;
};

/**
 * Jumps to a section after the menu closes. The dialog keeps the page
 * scroll-locked for a moment after closing, and a scroll made during that
 * moment is ignored, so the jump is repeated each frame until the section is
 * actually in place (or two seconds pass).
 */
function jumpToSection(section: HTMLElement) {
  const deadline = performance.now() + 2000;
  let framesInPlace = 0;

  // The closing dialog can drop focus to the page body shortly after the
  // jump, so focus is placed now and checked once more a moment later.
  function placeFocus() {
    section.focus({ preventScroll: true });
    window.setTimeout(() => {
      if (document.activeElement === document.body) {
        section.focus({ preventScroll: true });
      }
    }, 400);
  }

  function step() {
    const root = document.documentElement;
    const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const distance = section.getBoundingClientRect().top - offset;
    const atPageEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;

    if (Math.abs(distance) <= 2 || (atPageEnd && distance > 0)) {
      framesInPlace += 1;
      if (framesInPlace >= 3) return placeFocus();
    } else {
      framesInPlace = 0;
      section.scrollIntoView({ behavior: "instant", block: "start" });
    }

    if (performance.now() < deadline) requestAnimationFrame(step);
    else placeFocus();
  }

  requestAnimationFrame(step);
}

export function MobileNav({ links, cta, labels, className }: Props) {
  const [open, setOpen] = useState(false);
  // The page cannot scroll while the menu is open, so the jump to a section
  // happens once the menu has finished closing.
  const pendingTarget = useRef<string | null>(null);
  // Set while a section link is being followed, so the dialog does not send
  // focus back to the menu button in that case.
  const focusTarget = useRef<string | null>(null);

  function goTo(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const url = new URL(href, window.location.href);
    // A link to another page (a home-page section, seen from a product page)
    // is followed as a normal link.
    if (url.pathname !== window.location.pathname || !url.hash) return;
    event.preventDefault();
    pendingTarget.current = url.hash;
    focusTarget.current = url.hash;
    setOpen(false);
  }

  function toggle(isOpen: boolean) {
    if (isOpen) focusTarget.current = null;
    setOpen(isOpen);
  }

  // Closing the menu with Escape or the close button returns focus to the
  // menu button as usual; following a link moves it to the chosen section.
  function focusAfterClose() {
    // false: leave focus alone, the jump below places it on the section.
    return focusTarget.current === null;
  }

  function afterToggle(isOpen: boolean) {
    const target = pendingTarget.current;
    if (isOpen || !target) return;
    pendingTarget.current = null;
    const section = document.querySelector<HTMLElement>(target);
    if (!section) return;
    window.history.pushState(null, "", target);
    jumpToSection(section);
  }

  return (
    <Sheet open={open} onOpenChange={toggle} onOpenChangeComplete={afterToggle}>
      <SheetTrigger
        className={cn(
          buttonVariants({ variant: "ghost-on-navy", size: "icon" }),
          className,
        )}
      >
        <MenuIcon aria-hidden="true" className="size-6" />
        <span className="sr-only">{labels.open}</span>
      </SheetTrigger>
      <SheetContent closeLabel={labels.close} finalFocus={focusAfterClose}>
        <div className="flex h-16 items-center border-b border-line-navy px-5">
          <SheetTitle>{labels.title}</SheetTitle>
        </div>
        <nav aria-label={labels.nav} className="px-5 py-4">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-line-navy">
                <a
                  href={link.href}
                  onClick={(event) => goTo(event, link.href)}
                  className="flex min-h-14 items-center font-heading text-2xl font-semibold transition-colors duration-150 hover:text-ice"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto p-5">
          <a
            href={cta.href}
            onClick={(event) => goTo(event, cta.href)}
            className={cn(buttonVariants({ variant: "brand" }), "w-full")}
          >
            {cta.label}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
