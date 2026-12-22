"use client";

import { useEffect, useId, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRightIcon, CircleAlertIcon, CircleCheckIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Field } from "@/components/forms/inquiry-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt, formatNumber } from "@/lib/format";
import {
  buildInquiryText,
  getInquiryChannel,
  inquiryPrefillEvent,
  sendInquiry,
  type InquiryPrefill,
  type InquiryResult,
} from "@/lib/inquiry";
import {
  parseQuantity,
  quickInquirySchema,
  type InquiryErrorKey,
  type QuickInquiryValues,
} from "@/lib/validations/inquiry";
import type { ProductId } from "@/types";

type Props = {
  locale: Locale;
  labels: Messages["quick"];
  formLabels: Messages["contact"]["form"];
  messageLabels: Messages["inquiryMessage"];
  productNames: Record<ProductId, string>;
  /** One line of confirmed terms: origins, cartons, delivery area. */
  facts: string;
  unit: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "success"; result: Extract<InquiryResult, { ok: true }> }
  | { kind: "error" };

const emptyValues: QuickInquiryValues = {
  product: "",
  quantityKg: "",
  phone: "",
  website: "",
};

/**
 * The short price request under the hero: product, quantity, phone.
 * It sends through the same channel as the full form in the contact section.
 * While no channel is configured it hands its values to that form instead, so
 * nothing the visitor typed is lost.
 */
export function QuickInquiry({
  locale,
  labels,
  formLabels,
  messageLabels,
  productNames,
  facts,
  unit,
}: Props) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuickInquiryValues>({
    resolver: zodResolver(quickInquirySchema),
    mode: "onTouched",
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: QuickInquiryValues) {
    if (getInquiryChannel() === "none") {
      const detail: InquiryPrefill = {
        product: values.product,
        quantityKg: values.quantityKg,
        phone: values.phone,
      };
      window.dispatchEvent(new CustomEvent(inquiryPrefillEvent, { detail }));
      const contact = document.getElementById("contact");
      contact?.scrollIntoView();
      contact?.focus({ preventScroll: true });
      return;
    }

    const productName =
      values.product === "both"
        ? Object.values(productNames).join(" + ")
        : productNames[values.product as ProductId];
    const quantityKg = parseQuantity(values.quantityKg);
    const text = buildInquiryText(
      { ...messageLabels, greeting: fmt(messageLabels.greeting, { brand: siteConfig.name }) },
      {
        productName,
        quantity: `${formatNumber(quantityKg, locale)} ${unit}`,
        company: "",
        name: "",
        phone: values.phone,
        telegram: "",
        message: "",
      },
    );

    const result = await sendInquiry(text, { ...values, quantityKg, locale });
    setStatus(result.ok ? { kind: "success", result } : { kind: "error" });
  }

  function errorText(key: string | undefined): string | undefined {
    return key ? formLabels.errors[key as InquiryErrorKey] : undefined;
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="enter-uncover rounded-lg bg-surface px-5 py-5 text-foreground shadow-sheet sm:px-8 sm:py-7"
    >
      <h2 id={`${id}-title`} className="text-xl font-bold sm:text-2xl">
        {labels.title}
      </h2>

      {status.kind === "success" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="mt-4 flex flex-col gap-x-8 gap-y-4 outline-none lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex gap-3">
            <CircleCheckIcon
              aria-hidden="true"
              strokeWidth={1.5}
              className="mt-0.5 size-7 shrink-0 text-success"
            />
            <div>
              <p className="font-heading text-lg font-bold">{formLabels.success.title}</p>
              <p className="mt-0.5 max-w-[52ch] text-muted-foreground">
                {formLabels.success[status.result.channel]}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {status.result.url && (
              <a
                href={status.result.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants()}
              >
                {formLabels.success.openAgain}
              </a>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                reset(emptyValues);
                setStatus({ kind: "idle" });
              }}
            >
              {formLabels.success.newInquiry}
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4">
          {status.kind === "error" && (
            <div
              ref={statusRef}
              tabIndex={-1}
              role="alert"
              className="mb-4 flex gap-3 rounded-md border border-destructive/40 bg-destructive/5 p-4 outline-none"
            >
              <CircleAlertIcon
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-destructive"
              />
              <div>
                <p className="font-semibold">{formLabels.error.title}</p>
                <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                  {formLabels.error.network}
                </p>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,1.1fr)_auto] lg:items-start lg:gap-x-5">
            <Field
              id={`${id}-product`}
              label={labels.product}
              error={errorText(errors.product?.message)}
              className="sm:col-span-2 lg:col-span-1"
            >
              {(props) => (
                <NativeSelect {...props} {...register("product")}>
                  <NativeSelectOption value="" disabled>
                    {formLabels.productPlaceholder}
                  </NativeSelectOption>
                  {(Object.keys(productNames) as ProductId[]).map((product) => (
                    <NativeSelectOption key={product} value={product}>
                      {productNames[product]}
                    </NativeSelectOption>
                  ))}
                  <NativeSelectOption value="both">{formLabels.both}</NativeSelectOption>
                </NativeSelect>
              )}
            </Field>

            <Field
              id={`${id}-quantity`}
              label={labels.quantity}
              error={errorText(errors.quantityKg?.message)}
            >
              {(props) => (
                <Input
                  {...props}
                  inputMode="decimal"
                  autoComplete="off"
                  {...register("quantityKg")}
                />
              )}
            </Field>

            <Field
              id={`${id}-phone`}
              label={labels.phone}
              error={errorText(errors.phone?.message)}
            >
              {(props) => (
                <Input
                  {...props}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+998 90 123 45 67"
                  {...register("phone")}
                />
              )}
            </Field>

            {/* The top margin is the label's height, so the button sits on the field line. */}
            <Button
              type="submit"
              variant="brand"
              disabled={isSubmitting}
              className="w-full sm:col-span-2 lg:col-span-1 lg:mt-[1.664rem]"
            >
              {isSubmitting ? formLabels.submitting : labels.submit}
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          </div>

          {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
            <label htmlFor={`${id}-website`}>Website</label>
            <input
              id={`${id}-website`}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <p className="mt-4 text-[0.9375rem] text-muted-foreground">{facts}</p>
        </form>
      )}
    </section>
  );
}
